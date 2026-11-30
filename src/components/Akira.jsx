
import { useEffect, useRef, useState } from "react";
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

  const endRef = useRef(null);

 // Scroll to the newest message only when chat content changes
useEffect(() => {
  if (!isOpen) return;

  endRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "nearest",
  });
}, [messages, loading]);

  // Send message to Akira
  async function sendMessage(text = input) {
    const message = text.trim();

    if (!message || loading) return;

    const history = messages
      .slice(1)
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

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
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
      console.error("Akira error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content:
            "Oops! I couldn't connect right now. Please try again in a moment. 💜",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearChat() {
    if (loading) return;

    setMessages([welcomeMessage]);
    setInput("");
  }

  return (
    <div className="akira-widget">

      {!isOpen && (
        <button
          className="akira-launcher"
          onClick={() => setIsOpen(true)}
          aria-label="Open Akira assistant"
          type="button"
        >
          <span className="akira-sparkle">✦</span>
          <span>Ask Akira</span>
        </button>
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
                {item.content}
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
}
