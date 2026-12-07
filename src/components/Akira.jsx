
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import AkiraMarkdown from "./AkiraMarkdown";
import "./Akira.css";

// Local development URL.
// In production, the deployed portfolio will use its own /api endpoint.
const API_URL = import.meta.env.VITE_API_URL || "";

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";

  return "Hey night owl";
};

const WELCOME_GREETINGS = [
  () =>
    `${getGreeting()}! ✨ I'm Akira, Sneha's AI portfolio companion! Ready to explore her projects, skills, or journey together? What are we diving into today? 💜`,
  () =>
    `Hiii! 💜 Akira reporting for duty! Ask me anything about Sneha's projects, tech stack, certifications, or education — let's explore! ✨`,
  () =>
    `Heyyy! 🌸 I'm Akira, your guide to Sneha's portfolio! Curious about her AI, IoT, or full-stack builds? What's on your mind? ♡`,
];

function createWelcomeMessage(index = 0) {
  const greetingBuilder = WELCOME_GREETINGS[index % WELCOME_GREETINGS.length];
  return {
    id: `welcome-${index}`,
    role: "assistant",
    content: greetingBuilder(),
  };
}

const STREAM_IDLE_TIMEOUT_MS = 55000;

const suggestions = [
  "Who is Sneha?",
  "Tell me about her projects",
  "What are her technical skills?",
  "Tell me about her education",
];

function parseSseBlock(block) {
  let eventName = "message";
  const dataLines = [];

  for (const rawLine of block.split("\n")) {
    if (!rawLine || rawLine.startsWith(":")) continue;

    const colonIndex = rawLine.indexOf(":");
    const field = colonIndex === -1 ? rawLine : rawLine.slice(0, colonIndex);
    let value = colonIndex === -1 ? "" : rawLine.slice(colonIndex + 1);
    if (value.startsWith(" ")) {
      value = value.slice(1);
    }

    if (field === "event") {
      eventName = value;
    } else if (field === "data") {
      dataLines.push(value);
    }
  }

  return {
    event: eventName,
    data: dataLines.join("\n"),
  };
}

export default function Akira() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isWaitingForFirstChunk, setIsWaitingForFirstChunk] = useState(false);
  const [messages, setMessages] = useState(() => [createWelcomeMessage(0)]);
  const [isGreetingProminent, setIsGreetingProminent] = useState(true);
  const [isCompanionActive, setIsCompanionActive] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const endRef = useRef(null);
  const isSendingRef = useRef(false);
  const abortControllerRef = useRef(null);
  const messageIdCounterRef = useRef(0);
  const welcomeIndexRef = useRef(0);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Soften the initial greeting bubble after visitors have settled in
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsGreetingProminent(false);
    }, 5500);

    return () => window.clearTimeout(timer);
  }, []);

  // Keep the companion calm and unobtrusive while the visitor is actively scrolling
  useEffect(() => {
    if (isOpen) return undefined;

    let scrollTimeoutId = 0;

    const handleScroll = () => {
      setIsScrolling(true);
      if (scrollTimeoutId) {
        window.clearTimeout(scrollTimeoutId);
      }
      scrollTimeoutId = window.setTimeout(() => {
        setIsScrolling(false);
      }, 420);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeoutId) {
        window.clearTimeout(scrollTimeoutId);
      }
    };
  }, [isOpen]);

  // Scroll to the newest message only when chat content changes
  useEffect(() => {
    if (!isOpen) return;

    endRef.current?.scrollIntoView({
      behavior: loading && !isWaitingForFirstChunk ? "auto" : "smooth",
      block: "nearest",
    });
  }, [messages, loading, isWaitingForFirstChunk, isOpen]);

  function openChat() {
    setIsOpen(true);
    setIsCompanionActive(false);
    setIsScrolling(false);
  }

  function nextMessageId(prefix) {
    messageIdCounterRef.current += 1;
    return `${prefix}-${messageIdCounterRef.current}`;
  }

  // Send message to Akira with real-time streaming
  async function sendMessage(text = input) {
    const message = text.trim();

    if (!message || isSendingRef.current || loading) return;

    isSendingRef.current = true;

    const history = messages
      .slice(1)
      .slice(-12)
      .map((item) => ({
        role: item.role,
        content: item.content,
      }));

    const userMessageId = nextMessageId("user");
    const assistantMessageId = nextMessageId("assistant");

    setMessages((previous) => [
      ...previous,
      {
        id: userMessageId,
        role: "user",
        content: message,
      },
    ]);

    setInput("");
    setLoading(true);
    setIsWaitingForFirstChunk(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let didTimeout = false;
    let idleTimeoutId = 0;

    const resetIdleTimeout = () => {
      if (idleTimeoutId) {
        window.clearTimeout(idleTimeoutId);
      }
      idleTimeoutId = window.setTimeout(() => {
        didTimeout = true;
        controller.abort();
      }, STREAM_IDLE_TIMEOUT_MS);
    };

    resetIdleTimeout();

    let hasReceivedChunk = false;
    let streamCompleted = false;

    const appendAssistantChunk = (chunkText) => {
      if (typeof chunkText !== "string" || !chunkText) return;

      if (!hasReceivedChunk) {
        hasReceivedChunk = true;
        setIsWaitingForFirstChunk(false);
        setMessages((previous) => [
          ...previous,
          {
            id: assistantMessageId,
            role: "assistant",
            content: chunkText,
          },
        ]);
        return;
      }

      setMessages((previous) =>
        previous.map((item) =>
          item.id === assistantMessageId
            ? { ...item, content: item.content + chunkText }
            : item
        )
      );
    };

    const handleStreamEvent = (rawBlock) => {
      const { event, data } = parseSseBlock(rawBlock);
      if (!data && event !== "done") return;

      let payload = {};
      if (data) {
        try {
          payload = JSON.parse(data);
        } catch {
          payload = {};
        }
      }

      if (event === "reset") {
  hasReceivedChunk = false;
  setIsWaitingForFirstChunk(true);

  setMessages((previous) =>
    previous.filter((item) => item.id !== assistantMessageId)
  );
} else if (event === "chunk" && typeof payload.text === "string") {
  appendAssistantChunk(payload.text);
} else if (event === "done") {
  streamCompleted = true;
} else if (event === "error") {
        const streamError = new Error(
          payload.error ||
            "The connection was interrupted before Akira finished responding. Please try asking again."
        );
        streamError.isPartialStreamError = Boolean(payload.partial || hasReceivedChunk);
        throw streamError;
      }
    };

    let reader = null;

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream, application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          message,
          history,
        }),
      });

      const contentType = response.headers.get("content-type") || "";

      if (!response.ok) {
        const rawText = await response.text();
        let data = {};
        if (rawText) {
          try {
            data = JSON.parse(rawText);
          } catch {
            data = {};
          }
        }
        throw new Error(data.error || "Unable to connect to Akira.");
      }

      if (contentType.includes("text/event-stream") && response.body) {
        reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          resetIdleTimeout();
          buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");

          let boundaryIndex = buffer.indexOf("\n\n");
          while (boundaryIndex !== -1) {
            const eventBlock = buffer.slice(0, boundaryIndex);
            buffer = buffer.slice(boundaryIndex + 2);
            if (eventBlock.trim()) {
              handleStreamEvent(eventBlock);
            }
            boundaryIndex = buffer.indexOf("\n\n");
          }
        }

        // Flush any remaining UTF-8 bytes and trailing SSE event
        buffer += decoder.decode().replace(/\r\n/g, "\n");
        if (buffer.trim()) {
          handleStreamEvent(buffer);
        }

        if (!hasReceivedChunk) {
          throw new Error(
            "Akira couldn't generate a response right now. Please try asking again."
          );
        }

        if (!streamCompleted) {
          const interruptedError = new Error(
            "The connection was interrupted before Akira finished responding. Please try asking again."
          );
          interruptedError.isPartialStreamError = true;
          throw interruptedError;
        }
      } else {
        // Fallback for non-streaming JSON responses
        const rawText = await response.text();
        let data = {};
        if (rawText) {
          try {
            data = JSON.parse(rawText);
          } catch {
            data = {};
          }
        }

        if (typeof data.reply !== "string" || !data.reply.trim()) {
          throw new Error(data.error || "Unable to connect to Akira.");
        }

        appendAssistantChunk(data.reply);
        streamCompleted = true;
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError" && !didTimeout) {
        return;
      }

      console.error("Akira error:", error);

      const fallbackMessage = didTimeout
        ? "Akira took a little too long to respond due to temporary service delays. Please try sending your message again."
        : error instanceof Error &&
            error.message &&
            error.message !== "Failed to fetch"
          ? error.message
          : "Oops! I couldn't connect right now. Please try again in a moment. 💜";

      if (hasReceivedChunk) {
        setMessages((previous) =>
          previous.map((item) =>
            item.id === assistantMessageId
              ? {
                  ...item,
                  content: `${item.content}\n\n*${fallbackMessage}*`,
                }
              : item
          )
        );
      } else {
        setMessages((previous) => [
          ...previous,
          {
            id: assistantMessageId,
            role: "assistant",
            content: fallbackMessage,
          },
        ]);
      }
    } finally {
      if (idleTimeoutId) {
        window.clearTimeout(idleTimeoutId);
      }
      if (reader) {
        reader.cancel().catch(() => {});
        try {
          reader.releaseLock();
        } catch {
          // Reader already released
        }
      }
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      isSendingRef.current = false;
      setIsWaitingForFirstChunk(false);
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearChat() {
    if (isSendingRef.current || loading) return;

    welcomeIndexRef.current += 1;
    setMessages([createWelcomeMessage(welcomeIndexRef.current)]);
    setInput("");
  }

  const widget = (
    <div className="akira-widget">

      {!isOpen && (
        <div
          className={`akira-companion ${
            isGreetingProminent || isCompanionActive
              ? "is-greeting-visible"
              : "is-greeting-subtle"
          } ${isScrolling && !isCompanionActive ? "is-scrolling" : ""}`}
          onMouseEnter={() => setIsCompanionActive(true)}
          onMouseLeave={() => setIsCompanionActive(false)}
          onFocus={() => setIsCompanionActive(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsCompanionActive(false);
            }
          }}
        >
          <button
            type="button"
            className="akira-greeting-bubble"
            onClick={openChat}
            aria-label="Open Akira chat — Hi, let's talk"
          >
            <span className="akira-greeting-text">
              Hi, let&apos;s talk{" "}
              <span className="akira-greeting-heart" aria-hidden="true">
                ♡
              </span>
            </span>
          </button>

          <button
            type="button"
            className="akira-companion-trigger"
            onClick={openChat}
            aria-label="Open Akira assistant"
          >
            <span className="akira-companion-aura" aria-hidden="true" />
            <span className="akira-companion-star" aria-hidden="true">
              ✦
            </span>
            <img
              src="/images/akira-avatar.png"
              alt="Akira floating anime companion"
              className="akira-companion-img"
              draggable="false"
            />
          </button>
        </div>
      )}

      {isOpen && (
        <div className="akira-window">

          {/* Header */}
          <div className="akira-header">
            <div
  className={`akira-avatar ${
    loading ? "akira-avatar-thinking" : "akira-avatar-idle"
  }`}
>
  <img src="/images/akira-avatar.png" alt="Akira" />
</div>

            <div className="akira-header-info">
  <h3>Akira</h3>
  <span>
    ✦ Sneha's Personal Assistant
  </span>

  <div className={`akira-status ${loading ? "thinking" : "online"}`}>
    <span className="akira-status-dot"></span>
    {isWaitingForFirstChunk
      ? "Thinking..."
      : loading
        ? "Responding..."
        : "Online"}
  </div>
</div>

            <button
              className="akira-reset"
              onClick={clearChat}
              disabled={loading}
              aria-label="New conversation"
              title="New conversation"
              type="button"
            >
              ↻
            </button>

            <button
              className="akira-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              type="button"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="akira-messages">

            <div className="akira-welcome-label">
              A LITTLE ABOUT SNEHA ♡
            </div>

            {messages.map((item, index) => (
              <div
                key={item.id || index}
                className={`akira-message ${
                  item.role === "user"
                    ? "akira-user-message"
                    : "akira-bot-message"
                }`}
              >
                {item.role === "assistant" ? (
                  <AkiraMarkdown content={item.content} />
                ) : (
                  item.content
                )}
              </div>
            ))}

            {/* Suggested questions */}
            {messages.length === 1 && (
              <div className="akira-suggestions">
                <p>Try asking me:</p>

                {suggestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(question)}
                  >
                    {question} ↗
                  </button>
                ))}
              </div>
            )}

            {/* Thinking indicator — shown immediately, removed as soon as the first chunk arrives */}
            {isWaitingForFirstChunk && (
              <div className="akira-typing">
                <span />
                <span />
                <span />
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            className="akira-input-area"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask Akira anything..."
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              maxLength={1000}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          {/* Footer */}
          <div className="akira-footer">
            POWERED BY AKIRA · MADE WITH ♡
          </div>

        </div>
      )}
    </div>
  );

  if (typeof document === "undefined") {
    return widget;
  }

  return createPortal(widget, document.body);
}
