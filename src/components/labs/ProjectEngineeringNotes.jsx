import { useState } from "react";
import {
  CheckCircle2,
  Cpu,
  GitBranch,
  Info,
  Layers,
  Wrench,
} from "lucide-react";
import "./ProjectLabs.css";

const ENGINEERING_NOTES_BY_ID = {
  "ecommerce-website": {
    problemContext:
      "Modern online storefronts require clear catalog organization, responsive navigation across screen sizes, intuitive category filtering, detailed product views, and dependable cart state management.",
    architectureSummary:
      "Full-stack web application structured with a React.js interactive frontend communicating with a Node.js and Express server layer backed by MongoDB for structured product and storefront data.",
    components: {
      software: [
        "React.js — component-driven storefront UI, product details view, filtering, and cart state",
        "Node.js & Express — backend routing and server-side application logic",
        "MongoDB — document-oriented storage for catalog and storefront entities",
      ],
      hardware: [],
    },
    workflowSteps: [
      "Product browsing across structured catalog views and categories.",
      "Category filtering to narrow displayed products efficiently.",
      "Inspecting individual items in a dedicated product details view.",
      "Managing selected items through responsive shopping cart interactions.",
    ],
    technicalDecisions: [
      {
        title: "Component-Based Frontend (React.js)",
        detail:
          "Enables modular product cards, reactive category filters, and instant cart updates without full-page reloads.",
      },
      {
        title: "JavaScript Full-Stack Alignment (Node.js + Express + MongoDB)",
        detail:
          "Keeps frontend and backend development consistent in JavaScript while supporting flexible catalog document structures.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Maintaining responsive usability across viewports",
        solution:
          "Implemented responsive layouts and tested core browsing, filtering, and shopping cart interactions across screen sizes.",
      },
      {
        challenge: "Coordinating catalog discovery with live cart updates",
        solution:
          "Structured interactive UI flows so product selection, detail inspection, and cart state stay synchronized.",
      },
    ],
    outcomes:
      "Delivered a responsive full-stack e-commerce web application supporting product browsing, categories, filtering, product details, and shopping cart functionality.",
    documentationScopeNote:
      "Production deployment URLs, traffic metrics, and external payment gateway credentials are not documented for this portfolio entry.",
  },
  "elderly-fall-detection": {
    problemContext:
      "Elderly fall monitoring often struggles with privacy concerns from cameras and poor daily compliance with wearable devices. A contactless sensing approach preserves privacy while monitoring real-time activity.",
    architectureSummary:
      "Edge-to-ML pipeline pairing the HLK-LD2450 mmWave radar sensor with an ESP32-S3 microcontroller for contactless spatial and motion data capture, a Python Scikit-learn Random Forest pipeline for activity classification and fall detection, and local Green/Red LED plus buzzer alerting on the ESP32-S3.",
    components: {
      hardware: [
        "HLK-LD2450 mmWave Radar Sensor — contactless spatial and motion detection",
        "ESP32-S3 — microcontroller for radar acquisition and alert actuation",
        "Green LED — normal activity status indicator",
        "Red LED & Buzzer — immediate alert notification upon fall detection",
      ],
      software: [
        "Python — data processing, sample preparation, and ML pipeline",
        "Scikit-learn (Random Forest Classifier) — activity classification and fall detection",
        "Radar Feature Set — X, Y, speed, resolution, distance, and angle",
      ],
    },
    workflowSteps: [
      "HLK-LD2450 mmWave radar monitors elderly activities and captures spatial and motion data.",
      "ESP32-S3 collects and forwards radar-based spatial and motion activity samples.",
      "Python pipeline processes X, Y, speed, resolution, distance, and angle features for Random Forest classification.",
      "ESP32-S3 updates Green/Red LEDs and activates the buzzer alert immediately upon fall detection.",
    ],
    technicalDecisions: [
      {
        title: "Contactless mmWave Radar Instead of Cameras or Wearables",
        detail:
          "HLK-LD2450 captures motion and spatial features without recording video or requiring elderly residents to wear sensors.",
      },
      {
        title: "Tabular Feature Classification with Random Forest",
        detail:
          "Structured radar features (X, Y, speed, resolution, distance, angle) map cleanly to an interpretable Random Forest classifier in Scikit-learn.",
      },
      {
        title: "Immediate Local Alerting on ESP32-S3",
        detail:
          "Integrating LEDs and a buzzer directly with ESP32-S3 ensures instant on-site visual and audible notification when a fall is detected.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Interpreting raw radar spatial and motion data",
        solution:
          "Processed radar readings into consistent spatial/motion activity samples (X, Y, speed, resolution, distance, angle) for classification.",
      },
      {
        challenge: "Distinguishing everyday movements from potential falls",
        solution:
          "Collected activity samples across movement behaviors and built a dedicated Python ML classification pipeline.",
      },
    ],
    outcomes:
      "Designed and developed a contactless fall detection system combining ESP32-S3, HLK-LD2450 mmWave radar, Python machine learning classification, and immediate buzzer alerting.",
    documentationScopeNote:
      "Dataset sample counts, offline accuracy scores, latency benchmarks, and pin-level schematics are not documented and are therefore not claimed.",
  },
  "smart-helmet": {
    problemContext:
      "Two-wheeler riders face elevated safety risks where delayed crash awareness slows emergency response. Smart mobility prototypes need compact, affordable hardware-software integration to improve real-time safety monitoring.",
    architectureSummary:
      "End-to-end system architecture integrating helmet prototype hardware and software components with crash detection logic and IoT connectivity backed by Node.js and MongoDB.",
    components: {
      hardware: [
        "Compact helmet prototype hardware layer integrated with the software monitoring system (specific sensor part numbers are not documented in the portfolio record)",
      ],
      software: [
        "Crash detection logic — evaluates rider safety conditions",
        "IoT connectivity layer — supports real-time monitoring and faster emergency response",
        "Node.js — backend runtime for connected monitoring logic",
        "MongoDB — database layer for connected system records",
      ],
    },
    workflowSteps: [
      "Integrated hardware and software layers operate within the compact helmet prototype.",
      "Real-time monitoring tracks rider safety state through IoT connectivity.",
      "Crash detection logic identifies potential crash conditions.",
      "Connected Node.js and MongoDB architecture supports monitoring and faster emergency response.",
    ],
    technicalDecisions: [
      {
        title: "End-to-End Hardware & Software Synergy",
        detail:
          "Designed the architecture holistically so physical prototype components, crash detection logic, and IoT connectivity work as one compact unit.",
      },
      {
        title: "Node.js and MongoDB Connected Layer",
        detail:
          "Selected Node.js and MongoDB to support real-time IoT event handling and structured monitoring records.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Keeping the prototype compact and affordable while supporting IoT monitoring",
        solution:
          "Focused system architecture on streamlined hardware-software integration tailored for smart cities and healthcare use cases.",
      },
      {
        challenge: "Connecting crash detection logic reliably to real-time monitoring",
        solution:
          "Integrated crash detection logic directly with the IoT connectivity path as Innovation Lead.",
      },
    ],
    outcomes:
      "Enhanced rider safety with faster emergency response support, real-time monitoring, and a compact, affordable prototype tailored for smart cities and healthcare.",
    documentationScopeNote:
      "Specific physical sensor model numbers, GPS/GSM hardware, and field-test response times are not documented in the portfolio and are intentionally not fabricated.",
  },
  "smart-auto-irrigation": {
    problemContext:
      "Manual plant watering is repetitive and frequently leads to over-watering or under-watering. Automated irrigation driven by real soil moisture readings reduces water waste and minimizes manual effort.",
    architectureSummary:
      "Embedded IoT automation architecture pairing soil moisture sensors with a NodeMCU ESP8266 microcontroller programmed in Embedded C++, connected to the Blynk App for monitoring and control.",
    components: {
      hardware: [
        "NodeMCU ESP8266 — Wi-Fi-enabled microcontroller running automation logic",
        "Soil Sensors — measure soil moisture data to drive watering decisions",
      ],
      software: [
        "Embedded C++ — firmware automation logic for threshold evaluation and control",
        "Blynk App — IoT mobile connectivity and monitoring interface",
      ],
    },
    workflowSteps: [
      "Soil sensors measure real-time soil moisture conditions.",
      "NodeMCU ESP8266 reads and processes soil data via Embedded C++ firmware.",
      "Automation logic evaluates soil moisture against irrigation requirements.",
      "Automated watering operates when needed and stops once soil hydration is restored, with Blynk App connectivity.",
    ],
    technicalDecisions: [
      {
        title: "Embedded C++ on NodeMCU ESP8266",
        detail:
          "Provides deterministic, lightweight threshold automation directly on an affordable Wi-Fi-capable microcontroller.",
      },
      {
        title: "Blynk App Integration",
        detail:
          "Offers accessible IoT visibility and remote monitoring without building a separate native mobile app from scratch.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Coordinating hardware soil readings with reliable software automation",
        solution:
          "Integrated hardware and software components systematically and conducted thorough testing and debugging as Team Leader.",
      },
      {
        challenge: "Avoiding unnecessary water usage",
        solution:
          "Driven watering automation directly from soil data rather than fixed schedules, reducing water waste and manual effort.",
      },
    ],
    outcomes:
      "Implemented an automated soil-data-based watering system that reduced water waste and minimized manual effort.",
    documentationScopeNote:
      "Measured percentage water savings, exact pump electrical ratings, and field duration logs are not documented and are not invented.",
  },
};

const NOTE_SECTIONS = [
  { id: "architecture", label: "Architecture & Stack", icon: Layers },
  { id: "workflow", label: "Workflow & Components", icon: Cpu },
  { id: "decisions", label: "Decisions & Outcomes", icon: GitBranch },
];

export default function ProjectEngineeringNotes({ project }) {
  const [activeNoteTab, setActiveNoteTab] = useState("architecture");
  const meta =
    ENGINEERING_NOTES_BY_ID[project.id] ||
    ENGINEERING_NOTES_BY_ID["ecommerce-website"];

  return (
    <div className="plab-root">
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">
            ENGINEERING NOTES · {project.role.toUpperCase()} · {project.duration}
          </span>
          <h4 className="plab-title">Technical Architecture &amp; Documentation</h4>
          <p className="plab-subtitle">
            Structured engineering breakdown grounded strictly in documented
            project records — preserving original descriptions without
            fabricated metrics or specifications.
          </p>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        className="englab-tabs"
        role="tablist"
        aria-label="Engineering Notes sections"
      >
        {NOTE_SECTIONS.map((section) => {
          const Icon = section.icon;
          const isActive = activeNoteTab === section.id;
          return (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`englab-tab-btn ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveNoteTab(section.id)}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>

      {/* Section 1: Architecture & Stack */}
      {activeNoteTab === "architecture" && (
        <div className="englab-grid" role="tabpanel">
          <div className="englab-card">
            <span className="englab-card-label">01 — PROJECT OVERVIEW</span>
            <p className="englab-body-text">
              {project.overview || project.description}
            </p>
          </div>

          <div className="englab-card">
            <span className="englab-card-label">02 — PROBLEM CONTEXT</span>
            <p className="englab-body-text">{meta.problemContext}</p>
          </div>

          <div className="englab-card is-wide">
            <span className="englab-card-label">03 — SYSTEM ARCHITECTURE</span>
            <p className="englab-body-text">
              {project.architecture || meta.architectureSummary}
            </p>
          </div>

          <div className="englab-card is-wide">
            <span className="englab-card-label">04 — TECHNOLOGY STACK</span>
            <ul className="englab-stack-list" aria-label="Documented technologies">
              {project.tech.map((techItem) => (
                <li key={techItem}>{techItem}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Section 2: Workflow & Components */}
      {activeNoteTab === "workflow" && (
        <div className="englab-grid" role="tabpanel">
          <div className="englab-card is-wide">
            <span className="englab-card-label">01 — DOCUMENTED WORKFLOW</span>
            <ol className="englab-steps">
              {(Array.isArray(project.workflow) && project.workflow.length > 0
                ? project.workflow
                : meta.workflowSteps
              ).map((step, idx) => (
                <li key={idx}>
                  <span className="englab-step-num">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="englab-step-text">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {meta.components.hardware.length > 0 && (
            <div className="englab-card">
              <span className="englab-card-label">
                02 — HARDWARE COMPONENTS
              </span>
              <ul className="englab-bullet-list">
                {meta.components.hardware.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div
            className={`englab-card ${
              meta.components.hardware.length === 0 ? "is-wide" : ""
            }`}
          >
            <span className="englab-card-label">
              {meta.components.hardware.length > 0
                ? "03 — SOFTWARE COMPONENTS"
                : "02 — SOFTWARE COMPONENTS"}
            </span>
            <ul className="englab-bullet-list">
              {meta.components.software.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="englab-card is-wide">
            <span className="englab-card-label">
              IMPLEMENTATION &amp; MY CONTRIBUTION
            </span>
            <p className="englab-body-text">{project.contribution}</p>
          </div>
        </div>
      )}

      {/* Section 3: Decisions, Challenges & Outcomes */}
      {activeNoteTab === "decisions" && (
        <div className="englab-grid" role="tabpanel">
          <div className="englab-card">
            <span className="englab-card-label">
              <Wrench size={12} aria-hidden="true" /> KEY TECHNICAL DECISIONS
            </span>
            <div className="englab-item-stack">
              {meta.technicalDecisions.map((item) => (
                <div key={item.title} className="englab-sub-block">
                  <h5>{item.title}</h5>
                  <p className="englab-body-text">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="englab-card">
            <span className="englab-card-label">
              CHALLENGES &amp; SOLUTIONS
            </span>
            <div className="englab-item-stack">
              {meta.challengesAndSolutions.map((item) => (
                <div key={item.challenge} className="englab-sub-block">
                  <h5>{item.challenge}</h5>
                  <p className="englab-body-text">{item.solution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="englab-card is-wide">
            <span className="englab-card-label">
              <CheckCircle2 size={12} aria-hidden="true" /> RESULTS &amp;
              DOCUMENTED OUTCOMES
            </span>
            <p className="englab-body-text">
              {project.results || meta.outcomes}
            </p>
          </div>
        </div>
      )}

      <div className="plab-sim-notice" role="note">
        <Info size={15} aria-hidden="true" />
        <span>
          <strong>Documentation transparency:</strong>{" "}
          {meta.documentationScopeNote}
        </span>
      </div>
    </div>
  );
}
