
import dotenv from "dotenv";
import express from "express";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import {
  AkiraServiceError,
  generateAkiraReply,
  sanitizeForLog,
  streamAkiraReply,
  type ChatTurn,
} from "./server/akiraService.ts";
import {
  ContactServiceError,
  isContactEmailConfigured,
  sendContactEmail,
  validateContactSubmission,
  type ContactSubmissionInput,
} from "./server/contactService.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
dotenv.config({ path: path.join(__dirname, "server", ".env") });

const app = express();
const isProduction = process.env.NODE_ENV === "production";

function resolvePort(): number {
  const portFlagIndex = process.argv.indexOf("--port");

  if (portFlagIndex !== -1 && process.argv[portFlagIndex + 1]) {
    const cliPort = Number(process.argv[portFlagIndex + 1]);

    if (Number.isFinite(cliPort) && cliPort > 0) {
      return cliPort;
    }
  }

  if (isProduction) {
    const envPort = Number(process.env.PORT);

    if (Number.isFinite(envPort) && envPort > 0) {
      return envPort;
    }
  }

  return 3000;
}

const PORT = resolvePort();

app.set("trust proxy", 1);
app.use(express.json({ limit: "64kb" }));

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 25,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many messages sent too quickly. Please wait a moment and try again.",
  },
});

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many contact requests from this network. Please wait a few minutes before trying again.",
  },
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    assistant: "Akira",
    mode: "gemini",
    configured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    contactEmailConfigured: isContactEmailConfigured(),
  });
});

app.post("/api/chat", chatLimiter, async (req, res) => {
  const requestAbortController = new AbortController();
  let streamStarted = false;

  const writeSseEvent = (event: string, payload: unknown) => {
    if (res.writableEnded || requestAbortController.signal.aborted) {
      return;
    }

    res.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
  };

  try {
    const body = req.body && typeof req.body === "object" ? req.body : {};

    const {
      message,
      history = [],
      stream = true,
    } = body as {
      message?: unknown;
      history?: unknown;
      stream?: unknown;
    };

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.trim().length > 1000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message under 1000 characters.",
      });
    }

    if (!Array.isArray(history)) {
      return res.status(400).json({
        error: "Invalid conversation history format.",
      });
    }

    const safeHistory: ChatTurn[] = history
      .filter(
        (item): item is ChatTurn =>
          Boolean(item) &&
          typeof item === "object" &&
          (item.role === "user" || item.role === "assistant") &&
          typeof item.content === "string" &&
          item.content.trim().length > 0
      )
      .slice(-12)
      .map((item) => ({
        role: item.role,
        content: item.content.trim().slice(0, 3500),
      }));

    res.on("close", () => {
      if (!res.writableEnded) {
        requestAbortController.abort();
      }
    });

    if (stream === false) {
      const reply = await generateAkiraReply(message.trim(), safeHistory, {
        signal: requestAbortController.signal,
      });

      return res.json({ reply });
    }

    await streamAkiraReply(
      message.trim(),
      safeHistory,
      (chunkText) => {
        if (res.writableEnded || requestAbortController.signal.aborted) {
          return;
        }

        if (!streamStarted) {
          streamStarted = true;
          res.status(200);
          res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
          res.setHeader("Cache-Control", "no-cache, no-transform");
          res.setHeader("Connection", "keep-alive");
          res.setHeader("X-Accel-Buffering", "no");
          res.flushHeaders?.();
        }

        writeSseEvent("chunk", { text: chunkText });
      },
      {
        signal: requestAbortController.signal,
        onReset: () => {
          if (streamStarted && !res.writableEnded) {
            writeSseEvent("reset", {});
          }
        },
      }
    );

    if (streamStarted && !res.writableEnded) {
      writeSseEvent("done", {});
      res.end();
    }

    return;
  } catch (error) {
    if (error instanceof AkiraServiceError && error.status === 499) {
      if (streamStarted && !res.writableEnded) {
        res.end();
      }

      return;
    }

    if (streamStarted || res.headersSent) {
      const userMessage =
        error instanceof AkiraServiceError
          ? error.userMessage
          : "The connection was interrupted before Akira finished responding. Please try asking again.";

      const code =
        error instanceof AkiraServiceError ? error.code : "UPSTREAM_ERROR";

      console.error(
        `Akira stream error (${error instanceof AkiraServiceError ? `${error.status} ${error.code}` : "500"}):`,
        sanitizeForLog(error instanceof Error ? error.message : String(error))
      );

      if (!res.writableEnded) {
        writeSseEvent("error", {
          error: userMessage,
          code,
          partial: true,
        });

        res.end();
      }

      return;
    }

    if (error instanceof AkiraServiceError) {
      if (error.retryAfterSeconds) {
        res.setHeader("Retry-After", String(error.retryAfterSeconds));
      }

      console.error(
        `Akira service error (${error.status} ${error.code}):`,
        sanitizeForLog(error.message)
      );

      return res.status(error.status).json({
        error: error.userMessage,
        code: error.code,
      });
    }

    console.error(
      "Akira unexpected error:",
      sanitizeForLog(error instanceof Error ? error.message : String(error))
    );

    return res.status(500).json({
      error: "Akira is temporarily unavailable. Please try again in a moment.",
      code: "UPSTREAM_ERROR",
    });
  }
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const body =
      req.body && typeof req.body === "object"
        ? (req.body as ContactSubmissionInput)
        : {};

    const validated = validateContactSubmission(body);
    const result = await sendContactEmail(validated);

    return res.status(200).json({
      ok: true,
      id: result.id,
      message: "Your message has been delivered to Sneha.",
    });
  } catch (error) {
    if (error instanceof ContactServiceError) {
      console.error(`Contact service error (${error.status}):`, error.message);

      return res.status(error.status).json({
        error: error.userMessage,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      });
    }

    console.error(
      "Contact unexpected error:",
      error instanceof Error ? error.message : String(error)
    );

    return res.status(500).json({
      error:
        "Something went wrong while sending your message. Please try again shortly.",
    });
  }
});

// Return JSON 404 for unknown /api routes
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found." });
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: false,
      },
      appType: "spa",
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");

    app.use(express.static(distDir));

    app.get("/{*splat}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio & Akira server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
