import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { AKIRA_SYSTEM_INSTRUCTION } from "./knowledge.js";

export const AKIRA_MODEL_NAME = "gemini-4-hydrogen";

const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_BASE_DELAY_MS = 750;
const DEFAULT_MAX_JITTER_MS = 400;
const DEFAULT_MAX_RETRY_DELAY_MS = 8_000;
const DEFAULT_TOTAL_TIMEOUT_MS = 25_000;
const DEFAULT_STREAM_TOTAL_TIMEOUT_MS = 60_000;
const DEFAULT_STREAM_CHUNK_TIMEOUT_MS = 20_000;
const MIN_RETRY_ATTEMPT_BUDGET_MS = 2_500;

export type AkiraErrorCode =
  | "NOT_CONFIGURED"
  | "SERVICE_UNAVAILABLE"
  | "TIMEOUT"
  | "QUOTA_EXHAUSTED"
  | "AUTH_ERROR"
  | "INVALID_REQUEST"
  | "UPSTREAM_ERROR";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface GeminiContentClient {
  models: {
    generateContent: (
      params: Parameters<GoogleGenAI["models"]["generateContent"]>[0]
    ) => Promise<{ text?: string }>;
    generateContentStream?: (
      params: Parameters<GoogleGenAI["models"]["generateContentStream"]>[0]
    ) => Promise<AsyncIterable<{ text?: string }>>;
  };
}

export interface AkiraRequestOptions {
  client?: GeminiContentClient;
  maxRetries?: number;
  baseDelayMs?: number;
  totalTimeoutMs?: number;
  chunkTimeoutMs?: number;
  minRetryBudgetMs?: number;
  signal?: AbortSignal;
  now?: () => number;
  sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
  random?: () => number;
  logger?: Pick<Console, "warn" | "error">;
}

export class AkiraServiceError extends Error {
  status: number;
  code: AkiraErrorCode;
  userMessage: string;
  retryAfterSeconds?: number;
  partial?: boolean;

  constructor(
    status: number,
    userMessage: string,
    technicalMessage?: string,
    options?: {
      code?: AkiraErrorCode;
      retryAfterSeconds?: number;
      partial?: boolean;
    }
  ) {
    super(sanitizeForLog(technicalMessage || userMessage));
    this.name = "AkiraServiceError";
    this.status = status;
    this.code = options?.code ?? "UPSTREAM_ERROR";
    this.userMessage = userMessage;
    this.retryAfterSeconds = options?.retryAfterSeconds;
    this.partial = options?.partial;
  }
}

class AttemptTimeoutError extends Error {
  constructor(timeoutMs: number) {
    super(`Gemini request exceeded overall timeout of ${timeoutMs}ms`);
    this.name = "AttemptTimeoutError";
  }
}

class RequestAbortedError extends Error {
  constructor() {
    super("Gemini request was aborted");
    this.name = "RequestAbortedError";
  }
}

interface ParsedGeminiError {
  httpStatus?: number;
  apiStatus?: string;
  retryAfterMs?: number;
  message: string;
  isTimeout: boolean;
  isTransientNetwork: boolean;
}

interface ClassifiedError {
  retryable: boolean;
  httpStatus: number;
  code: AkiraErrorCode;
  userMessage: string;
  retryAfterSeconds?: number;
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = "";

export function sanitizeForLog(input: string): string {
  if (!input) return "";

  let sanitized = input;
  const configuredKey = process.env.GEMINI_API_KEY?.trim();
  if (configuredKey && configuredKey.length >= 6) {
    sanitized = sanitized.split(configuredKey).join("[REDACTED_KEY]");
  }

  sanitized = sanitized
    .replace(/AIza[0-9A-Za-z_-]{10,}/g, "[REDACTED_KEY]")
    .replace(/([?&](?:key|api_key|apikey|token)=)[^&\s"'`]+/gi, "$1[REDACTED]")
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, "$1[REDACTED]")
    .replace(/(x-goog-api-key["':\s=]+)[^\s"',}]+/gi, "$1[REDACTED]");

  return sanitized.length > 600 ? `${sanitized.slice(0, 600)}…` : sanitized;
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new AkiraServiceError(
      503,
      "Akira's AI service is not configured yet. Please check that GEMINI_API_KEY is set in the server environment.",
      "Missing GEMINI_API_KEY environment variable",
      { code: "NOT_CONFIGURED" }
    );
  }

  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    cachedKey = apiKey;
  }

  return cachedClient;
}

function readHeaderValue(headers: unknown, headerName: string): string | undefined {
  if (!headers || typeof headers !== "object") return undefined;

  if ("get" in headers && typeof (headers as { get?: unknown }).get === "function") {
    const value = (headers as { get: (name: string) => string | null }).get(headerName);
    return value ?? undefined;
  }

  const target = headerName.toLowerCase();
  for (const [key, value] of Object.entries(headers as Record<string, unknown>)) {
    if (key.toLowerCase() === target) {
      if (typeof value === "string") return value;
      if (Array.isArray(value) && typeof value[0] === "string") return value[0];
      if (typeof value === "number") return String(value);
    }
  }

  return undefined;
}

function parseRetryAfterHeader(raw: string | undefined, nowMs: number): number | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;

  // Numeric seconds (e.g. "2", "1.5") or protobuf duration ("2s", "1.5s")
  const secondsMatch = /^(\d+(?:\.\d+)?)\s*s?$/i.exec(trimmed);
  if (secondsMatch) {
    const seconds = Number(secondsMatch[1]);
    if (Number.isFinite(seconds) && seconds >= 0) {
      return Math.round(seconds * 1000);
    }
  }

  // HTTP-date format (e.g. "Wed, 21 Oct 2026 07:28:00 GMT")
  const parsedDate = Date.parse(trimmed);
  if (!Number.isNaN(parsedDate)) {
    return Math.max(0, parsedDate - nowMs);
  }

  return undefined;
}

function extractRetryDelayFromDetails(details: unknown, nowMs: number): number | undefined {
  if (!Array.isArray(details)) return undefined;

  for (const entry of details) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    if (typeof record.retryDelay === "string") {
      const parsed = parseRetryAfterHeader(record.retryDelay, nowMs);
      if (parsed !== undefined) return parsed;
    }
    if (typeof record.retryAfter === "string" || typeof record.retryAfter === "number") {
      const parsed = parseRetryAfterHeader(String(record.retryAfter), nowMs);
      if (parsed !== undefined) return parsed;
    }
  }

  return undefined;
}

function tryParseEmbeddedJson(text: string): Record<string, unknown> | undefined {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end <= start) return undefined;

  try {
    const parsed = JSON.parse(text.slice(start, end + 1));
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, unknown>)
      : undefined;
  } catch {
    return undefined;
  }
}

function parseGeminiError(error: unknown, nowMs: number): ParsedGeminiError {
  if (error instanceof AttemptTimeoutError) {
    return {
      httpStatus: 504,
      apiStatus: "DEADLINE_EXCEEDED",
      message: error.message,
      isTimeout: true,
      isTransientNetwork: false,
    };
  }

  const rawMessage = error instanceof Error ? error.message : String(error ?? "Unknown error");
  const errObj =
    typeof error === "object" && error !== null
      ? (error as Record<string, unknown>)
      : {};
  const nestedError =
    errObj.error && typeof errObj.error === "object"
      ? (errObj.error as Record<string, unknown>)
      : undefined;
  const embeddedJson = tryParseEmbeddedJson(rawMessage);
  const embeddedError =
    embeddedJson?.error && typeof embeddedJson.error === "object"
      ? (embeddedJson.error as Record<string, unknown>)
      : embeddedJson;

  let httpStatus: number | undefined;
  for (const candidate of [
    errObj.status,
    errObj.statusCode,
    errObj.code,
    nestedError?.code,
    embeddedError?.code,
    (errObj.response as Record<string, unknown> | undefined)?.status,
  ]) {
    if (typeof candidate === "number" && candidate >= 100 && candidate <= 599) {
      httpStatus = candidate;
      break;
    }
  }

  let apiStatus: string | undefined;
  for (const candidate of [
    nestedError?.status,
    embeddedError?.status,
    typeof errObj.status === "string" ? errObj.status : undefined,
    typeof errObj.code === "string" ? errObj.code : undefined,
  ]) {
    if (typeof candidate === "string" && candidate.trim()) {
      apiStatus = candidate.trim().toUpperCase();
      break;
    }
  }

  const messageLower = rawMessage.toLowerCase();

  // Fallback status detection from error text when SDK wraps status in message
  if (!apiStatus) {
    for (const knownStatus of [
      "API_KEY_INVALID",
      "UNAVAILABLE",
      "RESOURCE_EXHAUSTED",
      "PERMISSION_DENIED",
      "UNAUTHENTICATED",
      "INVALID_ARGUMENT",
      "DEADLINE_EXCEEDED",
      "NOT_FOUND",
    ]) {
      if (rawMessage.toUpperCase().includes(knownStatus)) {
        apiStatus = knownStatus;
        break;
      }
    }
  }

  if (httpStatus === undefined) {
    const codeMatch = /\b(400|401|403|404|429|500|502|503|504)\b/.exec(rawMessage);
    if (codeMatch) {
      httpStatus = Number(codeMatch[1]);
    }
  }

  const responseHeaders =
    errObj.headers ??
    (errObj.response as Record<string, unknown> | undefined)?.headers;
  const retryAfterRaw =
    readHeaderValue(responseHeaders, "retry-after") ??
    (typeof errObj.retryAfter === "string" || typeof errObj.retryAfter === "number"
      ? String(errObj.retryAfter)
      : undefined);

  const retryAfterMs =
    parseRetryAfterHeader(retryAfterRaw, nowMs) ??
    extractRetryDelayFromDetails(errObj.details, nowMs) ??
    extractRetryDelayFromDetails(nestedError?.details, nowMs) ??
    extractRetryDelayFromDetails(embeddedError?.details, nowMs);

  const isTimeout =
    apiStatus === "DEADLINE_EXCEEDED" ||
    httpStatus === 504 ||
    messageLower.includes("etimedout") ||
    messageLower.includes("timeout") ||
    messageLower.includes("timed out");

  const isTransientNetwork =
    messageLower.includes("fetch failed") ||
    messageLower.includes("econnreset") ||
    messageLower.includes("econnrefused") ||
    messageLower.includes("socket hang up") ||
    messageLower.includes("network error") ||
    messageLower.includes("und_err_socket") ||
    messageLower.includes("und_err_connect_timeout");

  return {
    httpStatus,
    apiStatus,
    retryAfterMs,
    message: sanitizeForLog(rawMessage),
    isTimeout,
    isTransientNetwork,
  };
}

function classifyGeminiError(parsed: ParsedGeminiError): ClassifiedError {
  const msgLower = parsed.message.toLowerCase();
  const retryAfterSeconds =
    parsed.retryAfterMs !== undefined && parsed.retryAfterMs > 0
      ? Math.max(1, Math.ceil(parsed.retryAfterMs / 1000))
      : undefined;

  // 1. Non-retryable: Invalid API key / Authentication / Permission errors
  if (
    parsed.apiStatus === "API_KEY_INVALID" ||
    parsed.apiStatus === "UNAUTHENTICATED" ||
    parsed.httpStatus === 401 ||
    msgLower.includes("api key not valid") ||
    msgLower.includes("api_key_invalid") ||
    msgLower.includes("invalid api key")
  ) {
    return {
      retryable: false,
      httpStatus: 401,
      code: "AUTH_ERROR",
      userMessage:
        "Akira's AI service authentication failed. Please verify the server GEMINI_API_KEY configuration.",
    };
  }

  if (parsed.apiStatus === "PERMISSION_DENIED" || parsed.httpStatus === 403) {
    return {
      retryable: false,
      httpStatus: 403,
      code: "AUTH_ERROR",
      userMessage:
        "Akira's AI service does not have permission to access this model. Please check the server API key permissions.",
    };
  }

  // 2. Non-retryable: Quota exhaustion / Rate limit (429 / RESOURCE_EXHAUSTED)
  if (
    parsed.httpStatus === 429 ||
    parsed.apiStatus === "RESOURCE_EXHAUSTED" ||
    msgLower.includes("quota") ||
    msgLower.includes("resource_exhausted")
  ) {
    return {
      retryable: false,
      httpStatus: 429,
      code: "QUOTA_EXHAUSTED",
      userMessage:
        "Akira has temporarily reached her AI usage limit. Please try again later.",
      retryAfterSeconds,
    };
  }

  // 3. Non-retryable: Invalid request / Not found
  if (parsed.httpStatus === 400 || parsed.apiStatus === "INVALID_ARGUMENT") {
    return {
      retryable: false,
      httpStatus: 400,
      code: "INVALID_REQUEST",
      userMessage:
        "Akira couldn't process that message. Please rephrase it and try again.",
    };
  }

  if (parsed.httpStatus === 404 || parsed.apiStatus === "NOT_FOUND") {
    return {
      retryable: false,
      httpStatus: 502,
      code: "UPSTREAM_ERROR",
      userMessage:
        "Akira's AI model configuration could not be reached. Please try again later.",
    };
  }

  // 4. Retryable: Temporary 503 / UNAVAILABLE / high demand
  if (
    parsed.httpStatus === 503 ||
    parsed.apiStatus === "UNAVAILABLE" ||
    msgLower.includes("high demand") ||
    msgLower.includes("temporarily unavailable") ||
    msgLower.includes("overloaded")
  ) {
    return {
      retryable: true,
      httpStatus: 503,
      code: "SERVICE_UNAVAILABLE",
      userMessage:
        "Akira's AI service is experiencing temporary high demand right now. Please try again in a few moments.",
      retryAfterSeconds,
    };
  }

  // 5. Retryable: Timeout / 504 / DEADLINE_EXCEEDED
  if (parsed.isTimeout || parsed.httpStatus === 504) {
    return {
      retryable: true,
      httpStatus: 504,
      code: "TIMEOUT",
      userMessage:
        "Akira took a little too long to respond due to temporary service delays. Please try sending your message again.",
    };
  }

  // 6. Retryable: Transient 502 or network failures
  if (parsed.httpStatus === 502 || parsed.isTransientNetwork) {
    return {
      retryable: true,
      httpStatus: 503,
      code: "SERVICE_UNAVAILABLE",
      userMessage:
        "Akira is temporarily unable to reach her AI service. Please try again in a moment.",
      retryAfterSeconds,
    };
  }

  // 7. Non-retryable fallback for unexpected errors (including 500 internal errors unless explicitly transient)
  return {
    retryable: false,
    httpStatus: 502,
    code: "UPSTREAM_ERROR",
    userMessage:
      "Akira encountered an unexpected AI service error. Please try again in a moment.",
  };
}

function defaultSleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  if (signal?.aborted) {
    return Promise.reject(new RequestAbortedError());
  }

  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      clearTimeout(timer);
      reject(new RequestAbortedError());
    };

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function computeRetryDelayMs(params: {
  attempt: number;
  baseDelayMs: number;
  retryAfterMs?: number;
  random: () => number;
}): number {
  const exponentialDelay = params.baseDelayMs * Math.pow(2, params.attempt);
  const jitterCap = Math.min(DEFAULT_MAX_JITTER_MS, Math.round(exponentialDelay * 0.5));
  const jitter = Math.floor(params.random() * (jitterCap + 1));
  const backoffDelay = Math.min(DEFAULT_MAX_RETRY_DELAY_MS, exponentialDelay + jitter);

  if (params.retryAfterMs !== undefined && params.retryAfterMs > 0) {
    return Math.min(DEFAULT_MAX_RETRY_DELAY_MS, Math.max(params.retryAfterMs, backoffDelay));
  }

  return backoffDelay;
}

async function runAttemptWithTimeout<T>(
  run: (attemptSignal: AbortSignal) => Promise<T>,
  remainingMs: number,
  totalTimeoutMs: number,
  externalSignal?: AbortSignal
): Promise<T> {
  if (externalSignal?.aborted) {
    throw new RequestAbortedError();
  }

  if (remainingMs <= 0) {
    throw new AttemptTimeoutError(totalTimeoutMs);
  }

  const attemptController = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const onExternalAbort = () => {
    attemptController.abort();
  };
  externalSignal?.addEventListener("abort", onExternalAbort, { once: true });

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      attemptController.abort();
      reject(new AttemptTimeoutError(totalTimeoutMs));
    }, remainingMs);
  });

  try {
    return await Promise.race([run(attemptController.signal), timeoutPromise]);
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
}

function buildContents(message: string, history: ChatTurn[]) {
  return [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    })),
    {
      role: "user",
      parts: [{ text: message }],
    },
  ];
}

export async function generateAkiraReply(
  message: string,
  history: ChatTurn[] = [],
  options: AkiraRequestOptions = {}
): Promise<string> {
  const ai = options.client ?? getGeminiClient();
  const maxRetries = Math.max(0, Math.min(options.maxRetries ?? DEFAULT_MAX_RETRIES, 2));
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_BASE_DELAY_MS;
  const totalTimeoutMs = options.totalTimeoutMs ?? DEFAULT_TOTAL_TIMEOUT_MS;
  const minRetryBudgetMs = options.minRetryBudgetMs ?? MIN_RETRY_ATTEMPT_BUDGET_MS;
  const now = options.now ?? Date.now;
  const sleep = options.sleep ?? defaultSleep;
  const random = options.random ?? Math.random;
  const logger = options.logger ?? console;

  const startedAt = now();
  const deadline = startedAt + totalTimeoutMs;
  const maxAttempts = maxRetries + 1;
  const contents = buildContents(message, history);

  let lastParsed: ParsedGeminiError | undefined;
  let lastClassified: ClassifiedError | undefined;
  let attemptsMade = 0;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    attemptsMade = attempt + 1;
    const remainingMs = deadline - now();

    if (remainingMs <= 0) {
      lastParsed = {
        httpStatus: 504,
        apiStatus: "DEADLINE_EXCEEDED",
        message: `Overall timeout of ${totalTimeoutMs}ms exceeded before attempt ${attemptsMade}`,
        isTimeout: true,
        isTransientNetwork: false,
      };
      lastClassified = classifyGeminiError(lastParsed);
      break;
    }

    try {
      const response = await runAttemptWithTimeout(
        (attemptSignal) =>
          ai.models.generateContent({
            model: AKIRA_MODEL_NAME,
            contents,
            config: {
              systemInstruction: AKIRA_SYSTEM_INSTRUCTION,
              abortSignal: attemptSignal,
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          }),
        remainingMs,
        totalTimeoutMs,
        options.signal
      );

      const reply = response.text?.trim();
      if (!reply) {
        throw new AkiraServiceError(
          502,
          "Akira couldn't generate a response right now. Please try asking again.",
          `Gemini returned an empty response on attempt ${attemptsMade}/${maxAttempts}`,
          { code: "UPSTREAM_ERROR" }
        );
      }

      return reply;
    } catch (error) {
      if (error instanceof AkiraServiceError) {
        throw error;
      }

      if (error instanceof RequestAbortedError || options.signal?.aborted) {
        throw new AkiraServiceError(
          499,
          "The request was cancelled before Akira finished responding.",
          "Client aborted request",
          { code: "TIMEOUT" }
        );
      }

      const parsed = parseGeminiError(error, now());
      const classified = classifyGeminiError(parsed);
      lastParsed = parsed;
      lastClassified = classified;

      const elapsedMs = now() - startedAt;
      const canRetryMore = attempt < maxRetries && classified.retryable;

      if (canRetryMore) {
        const delayMs = computeRetryDelayMs({
          attempt,
          baseDelayMs,
          retryAfterMs: parsed.retryAfterMs,
          random,
        });
        const remainingAfterWait = deadline - now() - delayMs;

        if (remainingAfterWait >= minRetryBudgetMs) {
          logger.warn(
            `[Akira] Transient Gemini error on attempt ${attemptsMade}/${maxAttempts} ` +
              `(model=${AKIRA_MODEL_NAME}, http=${parsed.httpStatus ?? "unknown"}, ` +
              `status=${parsed.apiStatus ?? "unknown"}, elapsed=${elapsedMs}ms` +
              `${parsed.retryAfterMs !== undefined ? `, retryAfter=${parsed.retryAfterMs}ms` : ""}) ` +
              `— retrying in ${delayMs}ms: ${parsed.message}`
          );

          try {
            await sleep(delayMs, options.signal);
          } catch (sleepError) {
            if (sleepError instanceof RequestAbortedError || options.signal?.aborted) {
              throw new AkiraServiceError(
                499,
                "The request was cancelled before Akira finished responding.",
                "Client aborted request during retry backoff",
                { code: "TIMEOUT" }
              );
            }
            throw sleepError;
          }

          continue;
        }

        logger.warn(
          `[Akira] Stopping retries on attempt ${attemptsMade}/${maxAttempts} ` +
            `(model=${AKIRA_MODEL_NAME}, elapsed=${elapsedMs}ms, requiredDelay=${delayMs}ms, ` +
            `remaining=${Math.max(0, deadline - now())}ms): insufficient time left in ${totalTimeoutMs}ms budget`
        );
      }

      break;
    }
  }

  const elapsedMs = now() - startedAt;
  const finalClassified = lastClassified ?? {
    retryable: false,
    httpStatus: 502,
    code: "UPSTREAM_ERROR" as const,
    userMessage:
      "Akira is temporarily unable to reach her AI service. Please try again in a moment.",
  };

  const technicalSummary =
    `model=${AKIRA_MODEL_NAME} attempts=${attemptsMade}/${maxAttempts} ` +
    `elapsed=${elapsedMs}ms code=${finalClassified.code} ` +
    `upstreamHttp=${lastParsed?.httpStatus ?? "unknown"} ` +
    `upstreamStatus=${lastParsed?.apiStatus ?? "unknown"} ` +
    `detail=${lastParsed?.message ?? "Unknown Gemini error"}`;

  throw new AkiraServiceError(
    finalClassified.httpStatus,
    finalClassified.userMessage,
    technicalSummary,
    {
      code: finalClassified.code,
      retryAfterSeconds: finalClassified.retryAfterSeconds,
    }
  );
}

async function raceWithAbortAndTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number,
  timeoutLabelMs: number,
  attemptController: AbortController,
  externalSignal?: AbortSignal
): Promise<T> {
  if (externalSignal?.aborted) {
    attemptController.abort();
    throw new RequestAbortedError();
  }

  if (timeoutMs <= 0) {
    attemptController.abort();
    throw new AttemptTimeoutError(timeoutLabelMs);
  }

  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let onAbort: (() => void) | undefined;

  const guardPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      attemptController.abort();
      reject(new AttemptTimeoutError(timeoutLabelMs));
    }, timeoutMs);

    if (externalSignal) {
      onAbort = () => {
        attemptController.abort();
        reject(new RequestAbortedError());
      };
      externalSignal.addEventListener("abort", onAbort, { once: true });
    }
  });

  try {
    return await Promise.race([promise, guardPromise]);
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    if (externalSignal && onAbort) {
      externalSignal.removeEventListener("abort", onAbort);
    }
  }
}

export async function streamAkiraReply(
  message: string,
  history: ChatTurn[] = [],
  onChunk: (chunkText: string) => void | Promise<void>,
  options: AkiraRequestOptions = {}
): Promise<string> {
  const ai = options.client ?? getGeminiClient();
  if (typeof ai.models.generateContentStream !== "function") {
    throw new AkiraServiceError(
      502,
      "Akira's streaming service is currently unavailable. Please try again in a moment.",
      "Gemini client does not implement generateContentStream",
      { code: "UPSTREAM_ERROR" }
    );
  }

  const maxRetries = Math.max(0, Math.min(options.maxRetries ?? DEFAULT_MAX_RETRIES, 2));
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_BASE_DELAY_MS;
  const totalTimeoutMs = options.totalTimeoutMs ?? DEFAULT_STREAM_TOTAL_TIMEOUT_MS;
  const chunkTimeoutMs = options.chunkTimeoutMs ?? DEFAULT_STREAM_CHUNK_TIMEOUT_MS;
  const minRetryBudgetMs = options.minRetryBudgetMs ?? MIN_RETRY_ATTEMPT_BUDGET_MS;
  const now = options.now ?? Date.now;
  const sleep = options.sleep ?? defaultSleep;
  const random = options.random ?? Math.random;
  const logger = options.logger ?? console;

  const startedAt = now();
  const deadline = startedAt + totalTimeoutMs;
  const maxAttempts = maxRetries + 1;
  const contents = buildContents(message, history);

  let lastParsed: ParsedGeminiError | undefined;
  let lastClassified: ClassifiedError | undefined;
  let attemptsMade = 0;
  let hasEmittedChunk = false;

  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    attemptsMade = attempt + 1;
    const remainingMs = deadline - now();

    if (remainingMs <= 0) {
      lastParsed = {
        httpStatus: 504,
        apiStatus: "DEADLINE_EXCEEDED",
        message: `Overall streaming timeout of ${totalTimeoutMs}ms exceeded before attempt ${attemptsMade}`,
        isTimeout: true,
        isTransientNetwork: false,
      };
      lastClassified = classifyGeminiError(lastParsed);
      break;
    }

    const attemptController = new AbortController();
    const onExternalAbort = () => attemptController.abort();
    options.signal?.addEventListener("abort", onExternalAbort, { once: true });

    let iterator: AsyncIterator<{ text?: string }> | undefined;

    try {
      const openBudgetMs = Math.min(remainingMs, chunkTimeoutMs);
      const stream = await raceWithAbortAndTimeout(
        ai.models.generateContentStream({
          model: AKIRA_MODEL_NAME,
          contents,
          config: {
            systemInstruction: AKIRA_SYSTEM_INSTRUCTION,
            abortSignal: attemptController.signal,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.LOW,
            },
          },
        }),
        openBudgetMs,
        totalTimeoutMs,
        attemptController,
        options.signal
      );

      iterator = stream[Symbol.asyncIterator]();
      let fullText = "";

      while (true) {
        const remainingForChunkMs = Math.min(deadline - now(), chunkTimeoutMs);
        const step = await raceWithAbortAndTimeout(
          iterator.next(),
          remainingForChunkMs,
          totalTimeoutMs,
          attemptController,
          options.signal
        );

        if (step.done) {
          break;
        }

        const chunkText = step.value?.text;
        if (typeof chunkText === "string" && chunkText.length > 0) {
          hasEmittedChunk = true;
          fullText += chunkText;
          await onChunk(chunkText);
        }
      }

      if (!fullText.trim()) {
        throw new AkiraServiceError(
          502,
          "Akira couldn't generate a response right now. Please try asking again.",
          `Gemini stream completed without text on attempt ${attemptsMade}/${maxAttempts}`,
          { code: "UPSTREAM_ERROR", partial: hasEmittedChunk }
        );
      }

      return fullText;
    } catch (error) {
      // Ensure upstream async iterator is cleaned up when interrupted/aborted
      if (iterator && typeof iterator.return === "function") {
        iterator.return().catch(() => {});
      }

      if (error instanceof AkiraServiceError) {
        throw error;
      }

      if (error instanceof RequestAbortedError || options.signal?.aborted) {
        throw new AkiraServiceError(
          499,
          "The request was cancelled before Akira finished responding.",
          "Client aborted streaming request",
          { code: "TIMEOUT", partial: hasEmittedChunk }
        );
      }

      const parsed = parseGeminiError(error, now());
      const classified = classifyGeminiError(parsed);
      lastParsed = parsed;
      lastClassified = classified;

      const elapsedMs = now() - startedAt;

      // Never retry once any partial content has already been streamed to the visitor
      if (hasEmittedChunk) {
        logger.error(
          `[Akira] Stream interrupted after partial content on attempt ${attemptsMade}/${maxAttempts} ` +
            `(model=${AKIRA_MODEL_NAME}, http=${parsed.httpStatus ?? "unknown"}, ` +
            `status=${parsed.apiStatus ?? "unknown"}, elapsed=${elapsedMs}ms): ${parsed.message}`
        );
        break;
      }

      const canRetryMore = attempt < maxRetries && classified.retryable;

      if (canRetryMore) {
        const delayMs = computeRetryDelayMs({
          attempt,
          baseDelayMs,
          retryAfterMs: parsed.retryAfterMs,
          random,
        });
        const remainingAfterWait = deadline - now() - delayMs;

        if (remainingAfterWait >= minRetryBudgetMs) {
          logger.warn(
            `[Akira] Transient Gemini streaming error before first chunk on attempt ${attemptsMade}/${maxAttempts} ` +
              `(model=${AKIRA_MODEL_NAME}, http=${parsed.httpStatus ?? "unknown"}, ` +
              `status=${parsed.apiStatus ?? "unknown"}, elapsed=${elapsedMs}ms` +
              `${parsed.retryAfterMs !== undefined ? `, retryAfter=${parsed.retryAfterMs}ms` : ""}) ` +
              `— retrying in ${delayMs}ms: ${parsed.message}`
          );

          try {
            await sleep(delayMs, options.signal);
          } catch (sleepError) {
            if (sleepError instanceof RequestAbortedError || options.signal?.aborted) {
              throw new AkiraServiceError(
                499,
                "The request was cancelled before Akira finished responding.",
                "Client aborted streaming request during retry backoff",
                { code: "TIMEOUT", partial: false }
              );
            }
            throw sleepError;
          }

          continue;
        }

        logger.warn(
          `[Akira] Stopping streaming retries on attempt ${attemptsMade}/${maxAttempts} ` +
            `(model=${AKIRA_MODEL_NAME}, elapsed=${elapsedMs}ms, requiredDelay=${delayMs}ms, ` +
            `remaining=${Math.max(0, deadline - now())}ms): insufficient time left in ${totalTimeoutMs}ms budget`
        );
      }

      break;
    } finally {
      options.signal?.removeEventListener("abort", onExternalAbort);
    }
  }

  const elapsedMs = now() - startedAt;
  const finalClassified = lastClassified ?? {
    retryable: false,
    httpStatus: 502,
    code: "UPSTREAM_ERROR" as const,
    userMessage:
      "Akira is temporarily unable to reach her AI service. Please try again in a moment.",
  };

  const userMessage = hasEmittedChunk
    ? "The connection was interrupted before Akira finished responding. Please try asking again."
    : finalClassified.userMessage;

  const technicalSummary =
    `model=${AKIRA_MODEL_NAME} stream=true partial=${hasEmittedChunk} ` +
    `attempts=${attemptsMade}/${maxAttempts} elapsed=${elapsedMs}ms ` +
    `code=${finalClassified.code} upstreamHttp=${lastParsed?.httpStatus ?? "unknown"} ` +
    `upstreamStatus=${lastParsed?.apiStatus ?? "unknown"} ` +
    `detail=${lastParsed?.message ?? "Unknown Gemini error"}`;

  throw new AkiraServiceError(
    finalClassified.httpStatus,
    userMessage,
    technicalSummary,
    {
      code: finalClassified.code,
      retryAfterSeconds: finalClassified.retryAfterSeconds,
      partial: hasEmittedChunk,
    }
  );
}

