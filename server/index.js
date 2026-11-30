
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";

import { akiraKnowledge } from "./knowledge.js";

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, ".env"),
});

const app = express();
const PORT = process.env.PORT || 5000;

// Allow local development and the deployed portfolio
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
  process.env.PORTFOLIO_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools and requests without an Origin header
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
  })
);

app.use(express.json({ limit: "20kb" }));

// Rate limit chat requests
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 15,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// Extract a section from the knowledge base
function getKnowledgeSection(sectionName) {
  const lines = akiraKnowledge.split("\n");
  const start = lines.findIndex(
    (line) => line.trim().toUpperCase() === sectionName
  );

  if (start === -1) return "";

  const content = [];

  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i].trim();

    if (
      line &&
      /^[A-Z][A-Z\s]+$/.test(line) &&
      line.length < 35
    ) {
      break;
    }

    if (line) content.push(line);
  }

  return content.join("\n");
}

// Match questions to relevant knowledge
const topics = [
  {
    section: "IDENTITY",
    patterns: [
      /\b(who is sneha|about sneha|introduce sneha|tell me about her|who is she)\b/i,
      /\b(name|location|where is she from)\b/i,
    ],
  },
  {
    section: "EDUCATION",
    patterns: [
      /\b(education|college|university|school|degree|study|studies|semester|graduat|academic)\b/i,
      /\b(which college|where did she study)\b/i,
    ],
  },
  {
    section: "TECHNICAL SKILLS",
    patterns: [
      /\b(skill|skills|technolog|programming|language|framework|tools|technical|tech stack)\b/i,
      /\b(react|python|javascript|java|node|flask|pytorch|machine learning)\b/i,
    ],
  },
  {
    section: "PROJECTS",
    patterns: [
      /\b(project|projects|portfolio work|built|developed|created|application|website)\b/i,
      /\b(fall detection|news writer|job portal|e-commerce)\b/i,
    ],
  },
  {
    section: "PROFESSIONAL DEVELOPMENT",
    patterns: [
      /\b(internship|intern|training|professional|experience|work experience)\b/i,
    ],
  },
  {
    section: "CAREER INTERESTS",
    patterns: [
      /\b(career|interests|interested|future|aspiration|job role|looking for)\b/i,
    ],
  },
  {
    section: "CONTACT",
    patterns: [
      /\b(contact|email|phone|linkedin|github|reach|connect|hire|message)\b/i,
    ],
  },
];

function findTopic(message) {
  let bestMatch = null;
  let highestScore = 0;

  for (const topic of topics) {
    let score = 0;

    for (const pattern of topic.patterns) {
      if (pattern.test(message)) {
        score += 1;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = topic;
    }
  }

  return bestMatch;
}

function createReply(message, history = []) {
  const question = message.trim().toLowerCase();

  // Greeting
  if (/^(hi|hello|hey|hii|hiii|good morning|good evening)[!. ]*$/i.test(question)) {
    return "Hey there! 👋 I'm Akira, Sneha's personal portfolio assistant. I can tell you about her education, technical skills, projects and career interests. What would you like to know?";
  }

  // Thanks
  if (/\b(thank you|thanks|thx)\b/i.test(question)) {
    return "You're very welcome! 😊 Feel free to ask me anything else about Sneha.";
  }

  // Identity and purpose
  if (/\b(what can you do|what do you do|who are you|your name)\b/i.test(question)) {
    return "I'm Akira! 💜 I'm Sneha's personal portfolio assistant. I can help you explore her background, education, skills, projects and professional interests.";
  }

  // Find the best matching knowledge section
  let topic = findTopic(question);

  // Handle simple follow-up questions using recent conversation context
  if (
    !topic &&
    /\b(tell me more|more details|explain more|elaborate|what else|continue)\b/i.test(question)
  ) {
    const previousUserMessage = [...history]
      .reverse()
      .find((item) => item.role === "user");

    if (previousUserMessage) {
      topic = findTopic(previousUserMessage.content);
    }
  }

  if (topic) {
    const section = getKnowledgeSection(topic.section);

    if (section) {
      const introductions = {
        "IDENTITY": "Here's a little introduction to Sneha! 🌸",
        "EDUCATION": "Here's Sneha's educational background: 🎓",
        "TECHNICAL SKILLS": "Here are Sneha's documented technical skills: 💻",
        "PROJECTS": "Here are Sneha's projects: 🚀",
        "PROFESSIONAL DEVELOPMENT": "Here's Sneha's professional development background: ✨",
        "CAREER INTERESTS": "Here are Sneha's career interests: 🎯",
        "CONTACT": "You can connect with Sneha through the Contact section of this portfolio. 💌",
      };

      return `${introductions[topic.section] || "Here's what I found:"}\n\n${section}`;
    }
  }

  // Unknown question fallback
  return "Hmm, I don't have enough information to answer that accurately. 😊 I'm best at answering questions about Sneha's education, skills, projects, professional development and career interests. Try asking me about one of those!";
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    assistant: "Akira",
    mode: "knowledge-first",
  });
});

// Chat endpoint
app.post("/api/chat", chatLimiter, (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 1000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message under 1000 characters.",
      });
    }

    if (!Array.isArray(history) || history.length > 10) {
      return res.status(400).json({
        error: "Invalid conversation history.",
      });
    }

    const safeHistory = history
      .filter(
        (item) =>
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 1000),
      }));

    const reply = createReply(message, safeHistory);

    return res.json({ reply });
  } catch (error) {
    console.error("Akira error:", error.message);

    return res.status(500).json({
      error: "Akira is temporarily unavailable. Please try again.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Akira is running at http://localhost:${PORT}`);
});
