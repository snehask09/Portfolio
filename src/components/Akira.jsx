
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

const welcomeMessage = {
  role: "assistant",
  content: `${getGreeting()} ✨ I'm Akira, Sneha's personal portfolio assistant. Ask me anything about her education, projects, skills or career interests! ♡`,
};

const suggestions = [
  "Who is Sneha?",
  "Tell me about her projects",
  "What are her technical skills?",
  "Tell me about her education",
];

export default function Akira() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [isGreetingProminent, setIsGreetingProminent] = useState(true);
  const [isCompanionActive, setIsCompanionActive] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  const endRef = useRef(null);
  const isSendingRef = useRef(false);
  const abortControllerRef = useRef(null);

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
    behavior: "smooth",
    block: "nearest",
  });
}, [messages, loading, isOpen]);

  function openChat() {
    setIsOpen(true);
    setIsCompanionActive(false);
    setIsScrolling(false);
  }

  // Send message to Akira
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

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: message,
      },
    ]);

    setInput("");
    setLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let didTimeout = false;

    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, 30000);

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          message,
          history,
        }),
      });

      const rawText = await response.text();
      let data = {};

      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch {
          data = {};
        }
      }

      if (!response.ok || typeof data.reply !== "string") {
        throw new Error(
          data.error || "Unable to connect to Akira."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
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

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: fallbackMessage,
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      isSendingRef.current = false;
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearChat() {
    if (isSendingRef.current || loading) return;

    setMessages([welcomeMessage]);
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
    {loading ? "Thinking..." : "Online"}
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
                key={index}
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

            {/* Typing indicator */}
            {loading && (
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
