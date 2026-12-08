import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  FlaskConical,
  Globe,
  Shield,
  ShoppingBag,
  Sprout,
  Workflow,
  X,
} from "lucide-react";
import { PROJECTS } from "../data/projects";
import EcommerceLab from "./labs/EcommerceLab";
import FallDetectionLab from "./labs/FallDetectionLab";
import SmartHelmetLab from "./labs/SmartHelmetLab";
import SmartIrrigationLab from "./labs/SmartIrrigationLab";
import ProjectWorkflowSim from "./labs/ProjectWorkflowSim";
import ProjectEngineeringNotes from "./labs/ProjectEngineeringNotes";
import "./ProjectsShowcase.css";

const PROJECT_ICONS = {
  "shopping-bag": ShoppingBag,
  activity: Activity,
  shield: Shield,
  sprout: Sprout,
};

const PROJECT_LABS = {
  "ecommerce-website": EcommerceLab,
  "elderly-fall-detection": FallDetectionLab,
  "smart-helmet": SmartHelmetLab,
  "smart-auto-irrigation": SmartIrrigationLab,
};

const MODAL_TABS = [
  { id: "details", label: "Overview", icon: FileText },
  { id: "lab", label: "Interactive Lab", icon: FlaskConical },
  { id: "workflow", label: "Workflow", icon: Workflow },
  { id: "notes", label: "Engineering Notes", icon: BookOpen },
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

function ProjectExternalLinks({ project, stopPropagation = false }) {
  const handleClick = (event) => {
    if (stopPropagation) {
      event.stopPropagation();
    }
  };

  const hasAnyLink = Boolean(
    project.githubUrl || project.liveUrl || project.docsUrl
  );
  if (!hasAnyLink) return null;

  return (
    <>
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="ed-source-btn"
          onClick={handleClick}
          aria-label={`View source code for ${project.title} on GitHub`}
        >
          <GitHubIcon size={15} />
          <span>View Source</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="ed-source-btn"
          onClick={handleClick}
          aria-label={`Open live demo for ${project.title}`}
        >
          <Globe size={15} aria-hidden="true" />
          <span>Live Demo</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}

      {project.docsUrl && (
        <a
          href={project.docsUrl}
          target="_blank"
          rel="noreferrer"
          className="ed-source-btn"
          onClick={handleClick}
          aria-label={`Read documentation for ${project.title}`}
        >
          <FileText size={15} aria-hidden="true" />
          <span>Documentation</span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}
    </>
  );
}

function FeaturedProjectSlide({
  project,
  hasLab,
  onSelect,
  onOpenLab,
  onOpenWorkflow,
  shouldSuppressClick,
}) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);
  const ProjectIcon = PROJECT_ICONS[project.iconKey] || Activity;

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const node = cardRef.current;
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
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty("--px", "0");
    node.style.setProperty("--py", "0");
  };

  const handleOpenDetails = (event) => {
    if (event) event.stopPropagation();
    if (shouldSuppressClick()) return;
    onSelect(project);
  };

  const handleOpenLab = (event) => {
    if (event) event.stopPropagation();
    if (shouldSuppressClick()) return;
    if (onOpenLab) onOpenLab(project);
  };

  const handleOpenWorkflow = (event) => {
    if (event) event.stopPropagation();
    if (shouldSuppressClick()) return;
    if (onOpenWorkflow) onOpenWorkflow(project);
  };

  const highlightFeatures = Array.isArray(project.features)
    ? project.features.slice(0, 3)
    : [];

  return (
    <article
      ref={cardRef}
      className={`hproj-card ed-plate ed-accent--${project.accent}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="ed-plate-glow" aria-hidden="true" />
      <div className="ed-plate-rim" aria-hidden="true" />

      {/* Left: Cinematic Visual Preview Panel */}
      <button
        type="button"
        className="hproj-preview ed-stage"
        onClick={handleOpenDetails}
        aria-label={`Inspect case study for ${project.title}`}
      >
        <div className="ed-stage-artwork">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="ed-stage-image"
              referrerPolicy="no-referrer"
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

        <div className="hproj-preview-bottom">
          <div className="ed-stage-focal">
            <span className="ed-stage-icon" aria-hidden="true">
              <ProjectIcon size={22} strokeWidth={1.5} />
            </span>
            <div className="ed-stage-caption">
              <p className="ed-stage-headline">{project.visualValue}</p>
              <span className="ed-stage-detail">{project.visualDetail}</span>
            </div>
          </div>

          <span className="hproj-preview-cue" aria-hidden="true">
            <span>Inspect Project</span>
            <ArrowUpRight size={14} />
          </span>
        </div>
      </button>

      {/* Right: Project Introduction, Highlights & Actions */}
      <div className="hproj-body">
        <div className="ed-meta-row">
          <span className="ed-meta-num">{project.number}</span>
          <span className="ed-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="ed-meta-cat">{project.category}</span>
          <span className="ed-meta-sep" aria-hidden="true">
            ·
          </span>
          <span className="ed-meta-cat">{project.duration}</span>
        </div>

        <h3 className="hproj-title">
          <button
            type="button"
            className="ed-title-trigger"
            onClick={handleOpenDetails}
          >
            {project.title}
          </button>
        </h3>

        <p className="hproj-role-line">{project.role}</p>

        <p className="hproj-description">{project.description}</p>

        {highlightFeatures.length > 0 && (
          <ul className="hproj-highlights" aria-label="Key project highlights">
            {highlightFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <ul className="ed-tech-list hproj-tech-list" aria-label="Technologies used">
          {project.tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="ed-actions hproj-actions">
          <button
            type="button"
            className="ed-details-btn"
            onClick={handleOpenDetails}
            aria-label={`View full project details for ${project.title}`}
          >
            <span>View Details</span>
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </button>

          {hasLab && (
            <button
              type="button"
              className="ed-lab-btn"
              onClick={handleOpenLab}
              aria-label={`Open interactive lab for ${project.title}`}
            >
              <FlaskConical size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>Interactive Lab</span>
            </button>
          )}

          <button
            type="button"
            className="ed-workflow-btn"
            onClick={handleOpenWorkflow}
            aria-label={`Open workflow simulation for ${project.title}`}
          >
            <Workflow size={14} strokeWidth={1.85} aria-hidden="true" />
            <span>Workflow</span>
          </button>

          <ProjectExternalLinks project={project} stopPropagation />
        </div>
      </div>
    </article>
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

  if (project.githubUrl || project.liveUrl || project.docsUrl) {
    sections.push({
      key: "source",
      label: "PROJECT LINKS",
      content: (
        <div className="modal-actions">
          <ProjectExternalLinks project={project} />
        </div>
      ),
    });
  }

  return sections;
}

const SLIDE_VARIANTS = {
  enter: ({ direction, reduced }) => ({
    opacity: reduced ? 1 : 0,
    x: reduced ? 0 : direction > 0 ? 52 : -52,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: ({ direction, reduced }) => ({
    opacity: reduced ? 1 : 0,
    x: reduced ? 0 : direction > 0 ? -52 : 52,
  }),
};

export default function ProjectsShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [slideState, setSlideState] = useState({ index: 0, direction: 1 });
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState("details");
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const showcaseRef = useRef(null);
  const stageViewportRef = useRef(null);
  const isSectionVisibleRef = useRef(false);
  const wheelLockUntilRef = useRef(0);
  const suppressClickUntilRef = useRef(0);

  const touchStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    axis: null,
  });

  const mouseDragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  const totalProjects = PROJECTS.length;
  const activeIndex = slideState.index;
  const activeProject = PROJECTS[activeIndex];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === totalProjects - 1;

  const goToIndex = useCallback(
    (nextIndex) => {
      const clamped = Math.max(0, Math.min(totalProjects - 1, nextIndex));
      setSlideState((prev) => {
        if (clamped === prev.index) return prev;
        return {
          index: clamped,
          direction: clamped > prev.index ? 1 : -1,
        };
      });
    },
    [totalProjects]
  );

  const goNext = useCallback(() => {
    setSlideState((prev) => {
      if (prev.index >= totalProjects - 1) return prev;
      return { index: prev.index + 1, direction: 1 };
    });
  }, [totalProjects]);

  const goPrev = useCallback(() => {
    setSlideState((prev) => {
      if (prev.index <= 0) return prev;
      return { index: prev.index - 1, direction: -1 };
    });
  }, []);

  const shouldSuppressClick = useCallback(
    () => Date.now() < suppressClickUntilRef.current,
    []
  );

  const openProjectDetails = useCallback((project) => {
    setModalTab("details");
    setSelectedProject(project);
  }, []);

  const openProjectLab = useCallback((project) => {
    setModalTab(PROJECT_LABS[project.id] ? "lab" : "details");
    setSelectedProject(project);
  }, []);

  const openProjectWorkflow = useCallback((project) => {
    setModalTab("workflow");
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
    setModalTab("details");
  }, []);

  // Track whether the Projects showcase is currently active in the viewport
  useEffect(() => {
    const node = showcaseRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isSectionVisibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.42 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Keyboard ArrowLeft / ArrowRight when Projects is active or focused (never inside inputs or modals)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (selectedProject) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const activeEl = document.activeElement;
      const isEditable =
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          activeEl.isContentEditable);
      if (isEditable) return;

      const isFocusInsideShowcase = Boolean(
        showcaseRef.current &&
          activeEl &&
          showcaseRef.current.contains(activeEl)
      );

      if (!isFocusInsideShowcase && !isSectionVisibleRef.current) return;

      event.preventDefault();
      if (event.key === "ArrowRight") {
        goNext();
      } else {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, goNext, goPrev]);

  // Horizontal-only trackpad wheel gesture support (never intercepts vertical scrolling)
  useEffect(() => {
    const viewport = stageViewportRef.current;
    if (!viewport) return undefined;

    const handleWheel = (event) => {
      if (selectedProject) return;

      const absX = Math.abs(event.deltaX);
      const absY = Math.abs(event.deltaY);

      // Strictly horizontal intent only; leave all vertical scrolling native
      if (absX <= absY * 1.5 || absX < 18) {
        return;
      }

      const movingRight = event.deltaX > 0;
      const canMove = movingRight ? !isLast : !isFirst;

      if (!canMove) {
        return;
      }

      event.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntilRef.current) return;
      wheelLockUntilRef.current = now + 520;

      if (movingRight) {
        goNext();
      } else {
        goPrev();
      }
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", handleWheel);
  }, [selectedProject, isFirst, isLast, goNext, goPrev]);

  // Lock body scroll and support Escape key while the case-study modal is open
  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeProjectModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject, closeProjectModal]);

  // Mobile touch swipe (vertical scroll remains completely native)
  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    const touch = event.touches[0];
    touchStateRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      lastX: touch.clientX,
      axis: null,
    };
  };

  const handleTouchMove = (event) => {
    const state = touchStateRef.current;
    if (!state.active || event.touches.length !== 1) return;

    const touch = event.touches[0];
    const dx = touch.clientX - state.startX;
    const dy = touch.clientY - state.startY;
    state.lastX = touch.clientX;

    if (!state.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
      state.axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? "x" : "y";
    }

    if (state.axis !== "x") return;

    const atEdge = (isFirst && dx > 0) || (isLast && dx < 0);
    const damped = atEdge ? dx * 0.24 : Math.max(-110, Math.min(110, dx * 0.55));
    setIsDragging(true);
    setDragOffsetX(damped);
  };

  const handleTouchEnd = () => {
    const state = touchStateRef.current;
    if (!state.active) return;

    const dx = state.lastX - state.startX;
    const elapsed = Math.max(1, Date.now() - state.startTime);
    const velocity = Math.abs(dx) / elapsed;

    if (
      state.axis === "x" &&
      (Math.abs(dx) > 52 || (velocity > 0.35 && Math.abs(dx) > 26))
    ) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
      suppressClickUntilRef.current = Date.now() + 260;
    }

    touchStateRef.current.active = false;
    touchStateRef.current.axis = null;
    setIsDragging(false);
    setDragOffsetX(0);
  };

  // Desktop mouse drag support (does not interfere with button/link clicks)
  const handlePointerDown = (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if (event.target.closest("button, a, input, textarea, select")) return;

    mouseDragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      moved: false,
    };

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
  };

  const handlePointerMove = (event) => {
    const state = mouseDragRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startX;
    state.lastX = event.clientX;

    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true;
      setIsDragging(true);
    }

    if (state.moved) {
      const atEdge = (isFirst && dx > 0) || (isLast && dx < 0);
      const damped = atEdge ? dx * 0.22 : Math.max(-120, Math.min(120, dx * 0.55));
      setDragOffsetX(damped);
    }
  };

  const finishMouseDrag = (event) => {
    const state = mouseDragRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;

    const dx = state.lastX - state.startX;

    if (state.moved) {
      suppressClickUntilRef.current = Date.now() + 260;
      if (Math.abs(dx) > 64) {
        if (dx < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    mouseDragRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      lastX: 0,
      moved: false,
    };
    setIsDragging(false);
    setDragOffsetX(0);
  };

  const modalSections = selectedProject
    ? buildModalSections(selectedProject)
    : [];
  const ActiveLabComponent = selectedProject
    ? PROJECT_LABS[selectedProject.id] || null
    : null;
  const isWideModalView = modalTab !== "details";

  const handleModalTabKeyDown = (event, currentIndex) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const nextIdx =
      event.key === "ArrowRight"
        ? (currentIndex + 1) % MODAL_TABS.length
        : (currentIndex - 1 + MODAL_TABS.length) % MODAL_TABS.length;
    setModalTab(MODAL_TABS[nextIdx].id);
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalProjects).padStart(2, "0");

  return (
    <>
      <div
        ref={showcaseRef}
        className="hproj-showcase"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects showcase"
      >
        {/* Top Bar: Counter + Horizontal Swipe Guidance + Arrow Controls */}
        <div className="hproj-topbar">
          <div className="hproj-counter-group">
            <span className="hproj-counter" aria-live="polite" aria-atomic="true">
              <span className="hproj-counter-current">{formattedIndex}</span>
              <span className="hproj-counter-divider" aria-hidden="true">
                /
              </span>
              <span className="hproj-counter-total">{formattedTotal}</span>
            </span>
            <span className="hproj-counter-sep" aria-hidden="true">
              ·
            </span>
            <span className="hproj-counter-label">{activeProject.category}</span>
          </div>

          <div className="hproj-controls">
            <span className="hproj-gesture-hint" aria-hidden="true">
              <span>Swipe, drag, or use</span>
              <kbd>←</kbd>
              <kbd>→</kbd>
            </span>

            <div className="hproj-arrow-group">
              <button
                type="button"
                className="hproj-arrow-btn"
                onClick={goPrev}
                disabled={isFirst}
                aria-label="Previous project"
                title="Previous project"
              >
                <ChevronLeft size={19} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hproj-arrow-btn"
                onClick={goNext}
                disabled={isLast}
                aria-label="Next project"
                title="Next project"
              >
                <ChevronRight size={19} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Interactive Stage */}
        <div
          ref={stageViewportRef}
          className={`hproj-stage-viewport ${isDragging ? "is-dragging" : ""}`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishMouseDrag}
          onPointerCancel={finishMouseDrag}
        >
          {/* Floating Side Arrow Controls on Desktop for Immediate Horizontal Affordance */}
          <button
            type="button"
            className="hproj-side-arrow hproj-side-arrow--prev"
            onClick={goPrev}
            disabled={isFirst}
            aria-label="Previous project"
          >
            <ChevronLeft size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div
            className="hproj-drag-layer"
            style={{
              transform: dragOffsetX
                ? `translate3d(${dragOffsetX.toFixed(1)}px, 0, 0)`
                : undefined,
            }}
          >
            <AnimatePresence
              mode="wait"
              initial={false}
              custom={{
                direction: slideState.direction,
                reduced: Boolean(shouldReduceMotion),
              }}
            >
              <motion.div
                key={activeProject.id}
                className="hproj-slide-frame"
                custom={{
                  direction: slideState.direction,
                  reduced: Boolean(shouldReduceMotion),
                }}
                variants={SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: shouldReduceMotion ? 0.01 : 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <FeaturedProjectSlide
                  project={activeProject}
                  hasLab={Boolean(PROJECT_LABS[activeProject.id])}
                  onSelect={openProjectDetails}
                  onOpenLab={openProjectLab}
                  onOpenWorkflow={openProjectWorkflow}
                  shouldSuppressClick={shouldSuppressClick}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="hproj-side-arrow hproj-side-arrow--next"
            onClick={goNext}
            disabled={isLast}
            aria-label="Next project"
          >
            <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Progress Indicators & Direct Project Jump Tabs */}
        <div className="hproj-footer-bar">
          <div
            className="hproj-progress-rail"
            role="tablist"
            aria-label="Select project"
          >
            {PROJECTS.map((project, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Project ${project.number}: ${project.title}`}
                  className={`hproj-progress-item ${isActive ? "is-active" : ""}`}
                  onClick={() => goToIndex(index)}
                >
                  <span className="hproj-progress-track" aria-hidden="true">
                    <span className="hproj-progress-fill" />
                  </span>
                  <span className="hproj-progress-meta">
                    <span className="hproj-progress-num">{project.number}</span>
                    <span className="hproj-progress-name">
                      {project.shortTitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={`hproj-continue-row ${isLast ? "is-final-slide" : ""}`}>
            <span className="hproj-continue-note">
              {isLast
                ? "Final project reached — continue scrolling for credentials"
                : "Scroll vertically anytime to explore the rest of the portfolio"}
            </span>
            <a href="#certifications" className="hproj-continue-link">
              <span>Continue to Certifications</span>
              <ArrowDown size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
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
                onClick={closeProjectModal}
              >
                <motion.div
                  key={selectedProject.number}
                  className={`project-modal project-case-study ${isWideModalView ? "is-lab-view" : ""}`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${selectedProject.title} project explorer`}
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
                    onClick={closeProjectModal}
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

                  <div
                    className="hproj-modal-tabs"
                    role="tablist"
                    aria-label={`${selectedProject.title} sections`}
                  >
                    {MODAL_TABS.map((tab, idx) => {
                      const TabIcon = tab.icon;
                      const isActive = modalTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`hproj-modal-tab ${isActive ? "is-active" : ""}`}
                          onClick={() => setModalTab(tab.id)}
                          onKeyDown={(event) => handleModalTabKeyDown(event, idx)}
                        >
                          <TabIcon size={14} strokeWidth={1.8} aria-hidden="true" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {modalTab === "lab" && ActiveLabComponent ? (
                    <div className="hproj-modal-lab-panel" role="tabpanel">
                      <ActiveLabComponent
                        key={`${selectedProject.id}-lab`}
                        project={selectedProject}
                      />
                    </div>
                  ) : modalTab === "workflow" ? (
                    <div className="hproj-modal-lab-panel" role="tabpanel">
                      <ProjectWorkflowSim
                        key={`${selectedProject.id}-workflow`}
                        project={selectedProject}
                      />
                    </div>
                  ) : modalTab === "notes" ? (
                    <div className="hproj-modal-lab-panel" role="tabpanel">
                      <ProjectEngineeringNotes
                        key={`${selectedProject.id}-notes`}
                        project={selectedProject}
                      />
                    </div>
                  ) : (
                    <div role="tabpanel">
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
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
