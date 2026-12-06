import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  ExternalLink,
  Shield,
  ShoppingBag,
  Sprout,
  X,
} from "lucide-react";
import "./ProjectsShowcase.css";

const PROJECTS = [
  {
    number: "01",
    title: "E-Commerce Website",
    role: "Full-Stack Developer",
    duration: "September 2026 – Present",
    category: "Full-Stack Web Development",
    description:
      "Designed and developed a responsive e-commerce website featuring product browsing, categories, filtering, product details and shopping cart functionality. Implemented interactive features and responsive layouts while developing and testing the application.",
    overview:
      "A responsive full-stack e-commerce web application built with React.js, Node.js, Express, and MongoDB to support structured product discovery, detailed product views, and a complete shopping cart flow.",
    features: [
      "Product browsing and categories",
      "Product filtering",
      "Product details view",
      "Shopping cart functionality",
      "Interactive features and responsive layouts",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB"],
    contribution:
      "Designed and developed the full-stack e-commerce application, implemented interactive features and responsive layouts, and tested the application across core shopping workflows.",
    icon: ShoppingBag,
    visualLabel: "FULL-STACK WEB",
    visualValue: "E-Commerce Store",
    visualDetail: "Full-Stack Developer · Sep 2026 – Present",
    accent: "lavender",
    layout: "editorial-a",
    artwork: "storefront",
    githubUrl: null,
  },
  {
    number: "02",
    title: "AI-Enabled Contactless Elderly Fall Detection System",
    role: "IoT & Machine Learning Developer",
    duration: "August 2026 – Present",
    category: "AI / IoT / Machine Learning",
    description:
      "Designed and developed a contactless fall detection system using ESP32-S3 and HLK-LD2450 mmWave radar to monitor elderly activities and detect potential falls in real time. Processed radar-based spatial and motion data, collected activity samples and developed a machine learning pipeline for activity classification and fall detection. Integrated a buzzer alert system with the ESP32-S3 to provide immediate notification upon fall detection.",
    overview:
      "A contactless elderly monitoring and real-time fall detection system built with ESP32-S3 and the HLK-LD2450 mmWave radar sensor, combining spatial motion sensing with a machine learning pipeline and immediate buzzer alerting.",
    workflow: [
      "HLK-LD2450 mmWave radar monitors elderly activities and captures spatial and motion data.",
      "Radar-based spatial and motion readings are processed and collected as activity samples.",
      "A Python machine learning pipeline classifies activities and detects potential falls in real time.",
      "A buzzer alert system integrated with the ESP32-S3 delivers immediate notification upon fall detection.",
    ],
    features: [
      "Contactless elderly activity monitoring",
      "Real-time fall detection",
      "Radar-based spatial and motion data processing",
      "Machine learning pipeline for activity classification and fall detection",
      "ESP32-S3 buzzer alert system for immediate notification",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "ESP32-S3",
      "HLK-LD2450 mmWave Radar Sensor",
    ],
    contribution:
      "Designed and developed the contactless fall detection system, processed radar-based spatial and motion data, collected activity samples, developed the machine learning pipeline, and integrated the ESP32-S3 buzzer alert system.",
    icon: Activity,
    visualLabel: "LIVE MONITORING",
    visualValue: "Fall Detection",
    visualDetail: "IoT & ML Developer · Aug 2026 – Present",
    accent: "sage",
    layout: "editorial-b",
    artwork: "radar",
    githubUrl: null,
  },
  {
    number: "03",
    title: "Smart Helmet 2.0 – Human-Tech Synergy",
    role: "Innovation Lead",
    duration: "November 2025 – December 2025",
    category: "IoT / Smart Mobility",
    description:
      "Designed system architecture and integrated hardware and software, developing crash detection logic and ensuring IoT connectivity. Enhanced rider safety with faster emergency response, real-time monitoring and a compact, affordable prototype for smart cities and healthcare.",
    overview:
      "A human-tech synergy rider-safety prototype that integrates hardware and software with crash detection logic and IoT connectivity to enable faster emergency response and real-time monitoring.",
    architecture:
      "Designed the end-to-end system architecture integrating hardware and software components, crash detection logic, and IoT connectivity backed by Node.js and MongoDB.",
    features: [
      "Crash detection logic",
      "Hardware and software integration",
      "IoT connectivity and real-time monitoring",
      "Faster emergency response support",
      "Compact, affordable prototype for smart cities and healthcare",
    ],
    tech: ["Node.js", "MongoDB"],
    contribution:
      "Served as Innovation Lead — designed the system architecture, integrated hardware and software, developed crash detection logic, and ensured IoT connectivity.",
    results:
      "Enhanced rider safety with faster emergency response, real-time monitoring, and a compact, affordable prototype tailored for smart cities and healthcare.",
    icon: Shield,
    visualLabel: "SMART MOBILITY",
    visualValue: "Smart Helmet 2.0",
    visualDetail: "Innovation Lead · Nov 2025 – Dec 2025",
    accent: "peach",
    layout: "editorial-c",
    artwork: "network",
    githubUrl: null,
  },
  {
    number: "04",
    title: "Smart Auto Irrigation for Plants",
    role: "Team Leader",
    duration: "July 2025 – October 2025",
    category: "IoT / Embedded Systems",
    description:
      "Developed automation logic in Embedded C++, integrating hardware and software components, and conducted thorough testing and debugging. Implemented an automated watering system based on soil data, achieving reduced water waste and minimized manual effort.",
    overview:
      "An automated plant watering system built with NodeMCU ESP8266, soil sensors, Embedded C++, and the Blynk App that uses soil data to automate irrigation efficiently.",
    architecture:
      "Integrated soil sensors and NodeMCU ESP8266 hardware with Embedded C++ automation logic and Blynk App connectivity, validated through thorough testing and debugging.",
    features: [
      "Automated watering driven by soil data",
      "Embedded C++ automation logic",
      "NodeMCU ESP8266 and soil sensor integration",
      "Blynk App connectivity",
    ],
    tech: ["Embedded C++", "NodeMCU ESP8266", "Soil Sensors", "Blynk App"],
    contribution:
      "Served as Team Leader — developed automation logic in Embedded C++, integrated hardware and software components, and conducted thorough testing and debugging.",
    results:
      "Implemented an automated soil-data-based watering system that reduced water waste and minimized manual effort.",
    icon: Sprout,
    visualLabel: "EMBEDDED IOT",
    visualValue: "Auto Irrigation",
    visualDetail: "Team Leader · Jul 2025 – Oct 2025",
    accent: "gold",
    layout: "editorial-d",
    artwork: "editorial",
    githubUrl: null,
  },
];

function GitHubIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectArtwork({ type }) {
  if (type === "radar") {
    return (
      <svg
        className="ed-stage-svg"
        viewBox="0 0 420 280"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="radarPulse" cx="68%" cy="46%" r="52%">
            <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#9f6fc6" stopOpacity="0.09" />
            <stop offset="100%" stopColor="#24162f" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="280" fill="url(#radarPulse)" />
        <circle cx="286" cy="132" r="34" stroke="rgba(212,180,230,0.34)" strokeWidth="1" />
        <circle cx="286" cy="132" r="68" stroke="rgba(212,180,230,0.22)" strokeWidth="1" strokeDasharray="3 5" />
        <circle cx="286" cy="132" r="106" stroke="rgba(229,181,201,0.18)" strokeWidth="1" />
        <circle cx="286" cy="132" r="146" stroke="rgba(212,180,230,0.1)" strokeWidth="1" strokeDasharray="2 7" />
        <line x1="140" y1="132" x2="412" y2="132" stroke="rgba(212,180,230,0.12)" strokeWidth="0.8" />
        <line x1="286" y1="10" x2="286" y2="268" stroke="rgba(212,180,230,0.12)" strokeWidth="0.8" />
        <path
          d="M286 132 L364 62 A106 106 0 0 1 392 132 Z"
          fill="rgba(212,180,230,0.1)"
        />
        <circle cx="286" cy="132" r="4" fill="#e5b5c9" />
        <circle cx="332" cy="96" r="3" fill="#d4b4e6" />
        <circle cx="238" cy="176" r="2.5" fill="#e5b5c9" opacity="0.7" />
      </svg>
    );
  }

  if (type === "editorial") {
    return (
      <svg
        className="ed-stage-svg"
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nlpWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.06" />
            <stop offset="48%" stopColor="#d4b4e6" stopOpacity="0.45" />
            <stop offset="85%" stopColor="#e5b5c9" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#e5b5c9" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <line x1="36" y1="62" x2="384" y2="62" stroke="rgba(212,180,230,0.1)" strokeWidth="1" />
        <line x1="36" y1="104" x2="340" y2="104" stroke="rgba(212,180,230,0.08)" strokeWidth="1" />
        <line x1="36" y1="146" x2="372" y2="146" stroke="rgba(212,180,230,0.08)" strokeWidth="1" />
        <line x1="36" y1="188" x2="290" y2="188" stroke="rgba(212,180,230,0.07)" strokeWidth="1" />
        <path
          d="M24 196 C 96 154, 148 86, 224 114 C 292 140, 336 68, 398 52"
          stroke="url(#nlpWave)"
          strokeWidth="1.6"
        />
        <path
          d="M24 218 C 110 176, 174 128, 250 144 C 312 158, 354 110, 404 92"
          stroke="rgba(229,181,201,0.22)"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="224" cy="114" r="3.5" fill="#e5b5c9" />
        <circle cx="334" cy="78" r="2.8" fill="#d4b4e6" />
        <circle cx="136" cy="128" r="2.2" fill="#d4b4e6" opacity="0.7" />
      </svg>
    );
  }

  if (type === "storefront") {
    return (
      <svg
        className="ed-stage-svg"
        viewBox="0 0 380 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M210 244 L210 104 A68 68 0 0 1 346 104 L346 244"
          stroke="rgba(229,181,201,0.28)"
          strokeWidth="1.1"
        />
        <path
          d="M228 244 L228 106 A50 50 0 0 1 328 106 L328 244"
          stroke="rgba(212,180,230,0.16)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <rect
          x="36"
          y="42"
          width="118"
          height="148"
          rx="14"
          stroke="rgba(212,180,230,0.16)"
          strokeWidth="1"
        />
        <circle cx="278" cy="96" r="22" stroke="rgba(229,181,201,0.22)" strokeWidth="1" />
        <circle cx="278" cy="96" r="3" fill="#e5b5c9" />
        <circle cx="154" cy="64" r="2.4" fill="#d4b4e6" opacity="0.8" />
      </svg>
    );
  }

  return (
    <svg
      className="ed-stage-svg"
      viewBox="0 0 420 280"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M52 210 Q 142 152, 208 134 T 366 72"
        stroke="rgba(212,180,230,0.34)"
        strokeWidth="1.2"
      />
      <path
        d="M84 96 Q 198 118, 256 176 T 378 196"
        stroke="rgba(229,181,201,0.24)"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <line x1="208" y1="134" x2="256" y2="176" stroke="rgba(212,180,230,0.2)" strokeWidth="0.9" />
      <circle cx="84" cy="96" r="3" fill="#d4b4e6" />
      <circle cx="208" cy="134" r="4.5" fill="#e5b5c9" />
      <circle cx="208" cy="134" r="14" stroke="rgba(229,181,201,0.32)" strokeWidth="0.9" />
      <circle cx="256" cy="176" r="3.2" fill="#d4b4e6" />
      <circle cx="366" cy="72" r="3.8" fill="#f2dcfb" />
      <circle cx="366" cy="72" r="11" stroke="rgba(212,180,230,0.28)" strokeWidth="0.9" />
    </svg>
  );
}

function GitHubSourceAction({ githubUrl, title, stopPropagation = false }) {
  if (!githubUrl) return null;

  const handleClick = (event) => {
    if (stopPropagation) {
      event.stopPropagation();
    }
  };

  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noreferrer"
      className="ed-source-btn"
      onClick={handleClick}
      aria-label={`View source code for ${title} on GitHub`}
    >
      <GitHubIcon size={15} />
      <span>View Source</span>
      <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

function EditorialProjectPlate({ project, index, onSelect }) {
  const shouldReduceMotion = useReducedMotion();
  const articleRef = useRef(null);
  const ProjectIcon = project.icon;

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const node = articleRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width;
    const ry = (event.clientY - rect.top) / rect.height;

    node.style.setProperty("--glow-x", `${(rx * 100).toFixed(1)}%`);
    node.style.setProperty("--glow-y", `${(ry * 100).toFixed(1)}%`);
    node.style.setProperty("--px", `${((rx - 0.5) * 2).toFixed(3)}`);
    node.style.setProperty("--py", `${((ry - 0.5) * 2).toFixed(3)}`);
  };

  const handlePointerLeave = () => {
    const node = articleRef.current;
    if (!node) return;
    node.style.setProperty("--px", "0");
    node.style.setProperty("--py", "0");
  };

  const handleSelect = (event) => {
    event.stopPropagation();
    onSelect(project);
  };

  return (
    <motion.article
      ref={articleRef}
      className={`ed-plate ed-plate--${project.layout} ed-accent--${project.accent} project-card`}
      onClick={() => onSelect(project)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 34 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.72,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="ed-plate-glow" aria-hidden="true" />
      <div className="ed-plate-rim" aria-hidden="true" />

      {/* Prominent Visual Preview Stage */}
      <button
        type="button"
        className="ed-stage"
        onClick={handleSelect}
        aria-label={`View full details for ${project.title}`}
      >
        <div className="ed-stage-artwork">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="ed-stage-image"
              loading="lazy"
            />
          ) : (
            <ProjectArtwork type={project.artwork} />
          )}
        </div>

        <div className="ed-stage-scrim" aria-hidden="true" />

        <div className="ed-stage-header">
          <span className="ed-stage-kicker">{project.visualLabel}</span>
          <span className="ed-stage-index">{project.number}</span>
        </div>

        <div className="ed-stage-focal">
          <span className="ed-stage-icon" aria-hidden="true">
            <ProjectIcon size={22} strokeWidth={1.45} />
          </span>
          <div className="ed-stage-caption">
            <p className="ed-stage-headline">{project.visualValue}</p>
            <span className="ed-stage-detail">{project.visualDetail}</span>
          </div>
        </div>
      </button>

      {/* Editorial Narrative & Metadata Body */}
      <div className="ed-body">
        <div className="ed-meta-row">
          <span className="ed-meta-num">{project.number}</span>
          <span className="ed-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="ed-meta-cat">{project.role}</span>
          <span className="ed-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="ed-meta-cat">{project.duration}</span>
        </div>

        <h3 className="ed-title">
          <button
            type="button"
            className="ed-title-trigger"
            onClick={handleSelect}
          >
            {project.title}
          </button>
        </h3>

        <p className="ed-description">{project.description}</p>

        {/* Compact Typographic Tech Stack */}
        <ul className="ed-tech-list" aria-label="Technologies used">
          {project.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="ed-actions">
          <button
            type="button"
            className="ed-details-btn"
            onClick={handleSelect}
            aria-label={`View full project details for ${project.title}`}
          >
            <span>View Details</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>

          <GitHubSourceAction
            githubUrl={project.githubUrl}
            title={project.title}
            stopPropagation
          />
        </div>
      </div>
    </motion.article>
  );
}

function buildModalSections(project) {
  const sections = [];

  if (project.overview) {
    sections.push({
      key: "overview",
      label: "OVERVIEW",
      content: <p>{project.overview}</p>,
    });
  }

  if (project.problem) {
    sections.push({
      key: "problem",
      label: "PROBLEM STATEMENT",
      content: <p>{project.problem}</p>,
    });
  }

  if (Array.isArray(project.objectives) && project.objectives.length > 0) {
    sections.push({
      key: "objectives",
      label: "OBJECTIVES",
      content: (
        <div className="case-study-steps">
          {project.objectives.map((item, idx) => (
            <div className="case-study-step" key={idx}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      ),
    });
  } else if (typeof project.objectives === "string" && project.objectives) {
    sections.push({
      key: "objectives",
      label: "OBJECTIVES",
      content: <p>{project.objectives}</p>,
    });
  }

  if (Array.isArray(project.workflow) && project.workflow.length > 0) {
    sections.push({
      key: "workflow",
      label: "HOW IT WORKS",
      content: (
        <div className="case-study-steps">
          {project.workflow.map((step, idx) => (
            <div className="case-study-step" key={idx}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      ),
    });
  }

  if (project.architecture) {
    sections.push({
      key: "architecture",
      label: "ARCHITECTURE & IMPLEMENTATION",
      content: Array.isArray(project.architecture) ? (
        <div className="case-study-steps">
          {project.architecture.map((item, idx) => (
            <div className="case-study-step" key={idx}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>{project.architecture}</p>
      ),
    });
  }

  if (Array.isArray(project.features) && project.features.length > 0) {
    sections.push({
      key: "features",
      label: "KEY FEATURES",
      content: (
        <div className="case-study-features">
          {project.features.map((feature) => (
            <span key={feature}>{feature}</span>
          ))}
        </div>
      ),
    });
  }

  if (Array.isArray(project.tech) && project.tech.length > 0) {
    sections.push({
      key: "tech",
      label: "TECHNOLOGIES USED",
      content: (
        <div className="modal-tech">
          {project.tech.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      ),
    });
  }

  if (Array.isArray(project.tools) && project.tools.length > 0) {
    sections.push({
      key: "tools",
      label: "DEVELOPMENT TOOLS",
      content: (
        <div className="case-study-tools">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      ),
    });
  }

  if (project.contribution) {
    sections.push({
      key: "contribution",
      label: "MY CONTRIBUTION",
      content: Array.isArray(project.contribution) ? (
        <div className="case-study-steps">
          {project.contribution.map((item, idx) => (
            <div className="case-study-step" key={idx}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>{project.contribution}</p>
      ),
    });
  }

  if (project.results) {
    sections.push({
      key: "results",
      label: "RESULTS & OUTCOMES",
      content: Array.isArray(project.results) ? (
        <div className="case-study-steps">
          {project.results.map((item, idx) => (
            <div className="case-study-step" key={idx}>
              <span>{String(idx + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>{project.results}</p>
      ),
    });
  }

  if (project.githubUrl) {
    sections.push({
      key: "source",
      label: "SOURCE CODE",
      content: (
        <div className="modal-actions">
          <GitHubSourceAction
            githubUrl={project.githubUrl}
            title={project.title}
          />
        </div>
      ),
    });
  }

  return sections;
}

export default function ProjectsShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const modalSections = selectedProject
    ? buildModalSections(selectedProject)
    : [];

  return (
    <>
      <div className="ed-showcase">
        {PROJECTS.map((project, index) => (
          <EditorialProjectPlate
            key={project.number}
            project={project}
            index={index}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* PROJECT DETAILS MODAL (Portaled to document.body above all sections) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                className="project-overlay ed-project-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
                onClick={() => setSelectedProject(null)}
              >
                <motion.div
                  key={selectedProject.number}
                  className="project-modal project-case-study"
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedProject.title} project details`}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { y: 28, opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { y: 24, opacity: 0 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                  >
                    <X size={18} />
                  </button>

                  <span className="section-number">
                    PROJECT / {selectedProject.number}
                  </span>

                  <h2>{selectedProject.title}</h2>

                  <p className="ed-modal-category">
                    {[
                      selectedProject.role,
                      selectedProject.duration,
                      selectedProject.category,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>

                  <p className="case-study-description">
                    {selectedProject.description}
                  </p>

                  {modalSections.map((section, idx) => (
                    <div className="case-study-section" key={section.key}>
                      <span className="case-study-label">
                        {String(idx + 1).padStart(2, "0")} — {section.label}
                      </span>
                      {section.content}
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
