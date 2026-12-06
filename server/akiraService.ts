import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { AKIRA_SYSTEM_INSTRUCTION } from "./knowledge.js";

const MODEL_NAME = "gemini-4-hydrogen";
const MAX_RETRIES = 2;

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export class AkiraServiceError extends Error {
  status: number;
  userMessage: string;

  constructor(status: number, userMessage: string, technicalMessage?: string) {
    super(technicalMessage || userMessage);
    this.name = "AkiraServiceError";
    this.status = status;
    this.userMessage = userMessage;
  }
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = "";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new AkiraServiceError(
      503,
      "Akira's AI service is not configured yet. Please check that GEMINI_API_KEY is set in the server environment.",
      "Missing GEMINI_API_KEY environment variable"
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

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const err = error as { status?: number; code?: number; statusCode?: number };
  return err.status ?? err.statusCode ?? (typeof err.code === "number" ? err.code : undefined);
}

function isRetryableError(error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status === 429 || (status !== undefined && status >= 500)) {
    return true;
  }
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  return (
    message.includes("timeout") ||
    message.includes("econnreset") ||
    message.includes("fetch failed") ||
    message.includes("unavailable")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateAkiraReply(
  message: string,
  history: ChatTurn[] = []
): Promise<string> {
  const ai = getGeminiClient();

  const contents = [
    ...history.map((turn) => ({
      role: turn.role === "assistant" ? "model" : "user",
      parts: [{ text: turn.content }],
    })),
    {
      role: "user",
      parts: [{ text: message }],
    },
  ];

  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction: AKIRA_SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        throw new AkiraServiceError(
          502,
          "Akira couldn't generate a response right now. Please try asking again."
        );
      }

      return reply;
    } catch (error) {
      if (error instanceof AkiraServiceError) {
        throw error;
      }

      lastError = error;

      if (attempt < MAX_RETRIES && isRetryableError(error)) {
        await sleep(500 * Math.pow(2, attempt));
        continue;
      }

      break;
    }
  }

  const status = getErrorStatus(lastError);
  const rawMessage = lastError instanceof Error ? lastError.message : "Unknown Gemini error";

  if (status === 400 || status === 403) {
    throw new AkiraServiceError(
      status,
      "Akira's AI API key appears invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.",
      rawMessage
    );
  }

  if (status === 429) {
    throw new AkiraServiceError(
      429,
      "Akira is receiving too many requests right now. Please wait a moment and try again.",
      rawMessage
    );
  }

  throw new AkiraServiceError(
    502,
    "Akira is temporarily unable to reach her AI service. Please try again in a moment.",
    rawMessage
  );
}
