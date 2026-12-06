import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Atom,
  Braces,
  Brain,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Flame,
  FolderGit2,
  Globe,
  Hexagon,
  Languages,
  Layers,
  MessageSquare,
  Palette,
  PenTool,
  Server,
  Table2,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import "./SkillConstellation.css";

const DISCIPLINES = [
  {
    id: "programming",
    label: "Programming Languages",
    shortLabel: "Languages & Code",
    summary:
      "Core programming, web markup, styling, and query languages applied across full-stack, AI, and embedded IoT projects.",
    icon: Code2,
    position: { x: 25, y: 21 },
    accent: "#d4b4e6",
    satellites: [
      { x: 10, y: 12 },
      { x: 24, y: 8 },
      { x: 39, y: 12 },
      { x: 9, y: 24 },
      { x: 12, y: 34 },
      { x: 37, y: 32 },
      { x: 28, y: 35 },
    ],
    skills: [
      {
        name: "Python",
        icon: Terminal,
        role: "Machine Learning & Scripting",
        description:
          "Used for radar-based spatial and motion data processing, machine learning pipelines, and general-purpose software development.",
      },
      {
        name: "C",
        icon: Cpu,
        role: "Systems & Core Programming",
        description:
          "Foundational structured programming language certified through NICT and applied to core computer science concepts.",
      },
      {
        name: "C++",
        icon: Code2,
        role: "Embedded & Object-Oriented",
        description:
          "Used in Embedded C++ to develop automation logic and hardware-software integration for the Smart Auto Irrigation project.",
      },
      {
        name: "JavaScript",
        icon: Braces,
        role: "Full-Stack Web Logic",
        description:
          "Used to build interactive client-side interfaces and backend server functionality across modern web applications.",
      },
      {
        name: "HTML",
        icon: FileCode2,
        role: "Web Structure & Markup",
        description:
          "Used to structure responsive web pages, product catalogs, and accessible application interfaces.",
      },
      {
        name: "CSS",
        icon: Palette,
        role: "Responsive Styling",
        description:
          "Used to craft responsive layouts, cohesive visual themes, and polished cross-device web experiences.",
      },
      {
        name: "SQL",
        icon: Table2,
        role: "Relational Querying",
        description:
          "Used for querying, managing, and structuring relational database schemas and application data.",
      },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    shortLabel: "Frameworks",
    summary:
      "Modern JavaScript full-stack frameworks and runtime libraries used to build responsive interfaces and scalable APIs.",
    icon: Layers,
    position: { x: 75, y: 21 },
    accent: "#e5b5c9",
    satellites: [
      { x: 63, y: 10 },
      { x: 89, y: 14 },
      { x: 88, y: 33 },
    ],
    skills: [
      {
        name: "React.js",
        icon: Atom,
        role: "Frontend Library",
        description:
          "Used to build modular, responsive user interfaces including the E-Commerce Website and this portfolio.",
      },
      {
        name: "Node.js",
        icon: Hexagon,
        role: "Backend Runtime",
        description:
          "Used to power server-side logic and IoT backend connectivity across the E-Commerce Website and Smart Helmet 2.0.",
      },
      {
        name: "Express",
        icon: Server,
        role: "Web Application Framework",
        description:
          "Used to structure RESTful routes, middleware, and backend services in full-stack Node.js applications.",
      },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    shortLabel: "Databases",
    summary:
      "Relational, NoSQL, and cloud-hosted database systems for storing structured application and IoT data.",
    icon: Database,
    position: { x: 18, y: 51 },
    accent: "#c9a6f0",
    satellites: [
      { x: 7, y: 43 },
      { x: 7, y: 60 },
      { x: 31, y: 61 },
    ],
    skills: [
      {
        name: "MySQL",
        icon: Table2,
        role: "Relational Database",
        description:
          "Relational database management system used with SQL for structured data storage and querying.",
      },
      {
        name: "MongoDB",
        icon: Database,
        role: "NoSQL Document Store",
        description:
          "Used as the database layer in full-stack and IoT projects including the E-Commerce Website and Smart Helmet 2.0.",
      },
      {
        name: "Firebase",
        icon: Flame,
        role: "Cloud Database & Platform",
        description:
          "Cloud-backed database and app development platform for real-time data synchronization and web services.",
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    shortLabel: "Tools",
    summary:
      "Everyday development, version control, and visual design tools supporting clean workflows from concept to delivery.",
    icon: Wrench,
    position: { x: 82, y: 51 },
    accent: "#dfb9e8",
    satellites: [
      { x: 93, y: 42 },
      { x: 93, y: 60 },
      { x: 70, y: 62 },
    ],
    skills: [
      {
        name: "Visual Studio Code",
        icon: Code2,
        role: "Code Editor",
        description:
          "Primary development environment for writing, testing, and debugging full-stack, Python, and embedded code.",
      },
      {
        name: "GitHub",
        icon: FolderGit2,
        role: "Version Control & Collaboration",
        description:
          "Used for repository hosting, source tracking, and collaborative software project workflows.",
      },
      {
        name: "Canva",
        icon: PenTool,
        role: "Visual & Presentation Design",
        description:
          "Used for creating clean visual assets, design concepts, and project presentations.",
      },
    ],
  },
  {
    id: "soft-skills",
    label: "Soft Skills",
    shortLabel: "Soft Skills",
    summary:
      "Problem-solving, clear communication, and team leadership strengths practiced through collaborative engineering builds.",
    icon: Users,
    position: { x: 25, y: 80 },
    accent: "#e2b8dc",
    satellites: [
      { x: 10, y: 74 },
      { x: 13, y: 90 },
      { x: 38, y: 90 },
    ],
    skills: [
      {
        name: "Analytical Thinking",
        icon: Brain,
        role: "Problem Solving",
        description:
          "Approaching technical challenges systematically—from designing system architectures to debugging hardware and software pipelines.",
      },
      {
        name: "Communication",
        icon: MessageSquare,
        role: "Clarity & Alignment",
        description:
          "Clearly conveying technical concepts, project architectures, and design ideas across multidisciplinary teams.",
      },
      {
        name: "Team Collaboration",
        icon: Users,
        role: "Leadership & Teamwork",
        description:
          "Practiced as Team Leader and Innovation Lead while coordinating hardware, software, and testing efforts with teammates.",
      },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    shortLabel: "Spoken",
    summary:
      "Spoken languages enabling clear communication and collaboration across diverse teams and environments.",
    icon: Languages,
    position: { x: 75, y: 80 },
    accent: "#d8bdf0",
    satellites: [
      { x: 63, y: 91 },
      { x: 88, y: 90 },
      { x: 90, y: 74 },
    ],
    skills: [
      {
        name: "English",
        icon: Globe,
        role: "Spoken & Written",
        description:
          "Used for technical documentation, academic work, and professional communication.",
      },
      {
        name: "Hindi",
        icon: Languages,
        role: "Spoken & Written",
        description:
          "Fluent communication across collaborative and everyday environments.",
      },
      {
        name: "Kannada",
        icon: Languages,
        role: "Spoken & Written",
        description:
          "Local language fluency supporting communication across Bengaluru and Karnataka.",
      },
    ],
  },
];

const TOTAL_SKILL_COUNT = DISCIPLINES.reduce(
  (sum, item) => sum + item.skills.length,
  0
);

const BACKGROUND_STARS = [
  { x: 8, y: 12, r: 1.1, delay: "0s" },
  { x: 19, y: 48, r: 1.3, delay: "1.2s" },
  { x: 44, y: 18, r: 1.0, delay: "0.6s" },
  { x: 56, y: 11, r: 1.4, delay: "2.1s" },
  { x: 92, y: 25, r: 1.1, delay: "1.5s" },
  { x: 83, y: 49, r: 1.2, delay: "0.4s" },
  { x: 48, y: 84, r: 1.3, delay: "1.8s" },
  { x: 14, y: 92, r: 1.0, delay: "2.4s" },
  { x: 93, y: 78, r: 1.2, delay: "0.9s" },
  { x: 52, y: 34, r: 0.9, delay: "1.1s" },
  { x: 35, y: 56, r: 1.0, delay: "2.7s" },
  { x: 66, y: 47, r: 1.1, delay: "0.3s" },
];

const CONSTELLATION_EDGES = [
  ["programming", "frameworks"],
  ["frameworks", "tools"],
  ["tools", "languages"],
  ["languages", "soft-skills"],
  ["soft-skills", "databases"],
  ["databases", "programming"],
];

export default function SkillConstellation() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState(null);
  const [hoveredSkillName, setHoveredSkillName] = useState(null);

  const selectedDiscipline =
    DISCIPLINES.find((item) => item.id === selectedId) || null;

  const activeSpotlightSkill = selectedDiscipline
    ? selectedDiscipline.skills.find((s) => s.name === hoveredSkillName) ||
      selectedDiscipline.skills[0]
    : null;
  const SpotlightIcon = activeSpotlightSkill?.icon || null;

  const handleSelectDiscipline = (disciplineId) => {
    setSelectedId((current) => (current === disciplineId ? null : disciplineId));
    setHoveredSkillName(null);
  };

  const handleSelectFromTab = (disciplineId) => {
    setSelectedId(disciplineId);
    setHoveredSkillName(null);
  };

  return (
    <motion.div
      className="constellation-shell"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* LEFT STAGE: INTERACTIVE CONSTELLATION MAP */}
      <div className="constellation-stage" aria-label="Interactive skill constellation map">
        <div className="constellation-stage-top">
          <span className="constellation-kicker">
            {selectedDiscipline
              ? `CONSTELLATION / ${selectedDiscipline.label.toUpperCase()}`
              : "CONSTELLATION / ALL DISCIPLINES"}
          </span>
          {selectedDiscipline && (
            <button
              type="button"
              className="constellation-reset-btn"
              onClick={() => {
                setSelectedId(null);
                setHoveredSkillName(null);
              }}
            >
              View Full Map
            </button>
          )}
        </div>

        <div className="constellation-canvas">
          <svg
            className="constellation-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="constellationBeam" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#e5b5c9" stopOpacity="0.7" />
              </linearGradient>
              <radialGradient id="coreNebula" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#8b5ca8" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#24162f" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Soft nebula glow behind core */}
            <circle cx="50" cy="50" r="44" fill="url(#coreNebula)" />

            {/* Concentric orbital rings */}
            <circle
              cx="50"
              cy="50"
              r="18"
              fill="none"
              stroke="rgba(212, 180, 230, 0.14)"
              strokeWidth="0.25"
              strokeDasharray="1.2 1.8"
            />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="rgba(212, 180, 230, 0.12)"
              strokeWidth="0.25"
            />
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="rgba(229, 181, 201, 0.09)"
              strokeWidth="0.2"
              strokeDasharray="0.8 2.2"
            />

            {/* Subtle background starlight */}
            {BACKGROUND_STARS.map((star, idx) => (
              <circle
                key={idx}
                cx={star.x}
                cy={star.y}
                r={star.r * 0.42}
                className="constellation-bg-star"
                style={{ animationDelay: star.delay }}
              />
            ))}

            {/* Outer constellation links between disciplines */}
            {CONSTELLATION_EDGES.map(([fromId, toId]) => {
              const from = DISCIPLINES.find((d) => d.id === fromId);
              const to = DISCIPLINES.find((d) => d.id === toId);
              if (!from || !to) return null;

              const isLinked =
                !selectedId || selectedId === fromId || selectedId === toId;

              return (
                <line
                  key={`${fromId}-${toId}`}
                  x1={from.position.x}
                  y1={from.position.y}
                  x2={to.position.x}
                  y2={to.position.y}
                  className={`constellation-outer-edge ${
                    isLinked ? "is-lit" : "is-dim"
                  }`}
                />
              );
            })}

            {/* Core-to-discipline constellation rays */}
            {DISCIPLINES.map((discipline) => {
              const isActive = selectedId === discipline.id;
              const isMuted = selectedId !== null && !isActive;

              return (
                <g key={discipline.id}>
                  <line
                    x1="50"
                    y1="50"
                    x2={discipline.position.x}
                    y2={discipline.position.y}
                    className={`constellation-core-ray ${
                      isActive ? "is-active" : isMuted ? "is-dim" : ""
                    }`}
                  />

                  {/* Satellite skill tethers */}
                  {discipline.skills.map((skill, idx) => {
                    const sat = discipline.satellites[idx];
                    if (!sat) return null;
                    const isHoveredSat =
                      isActive && hoveredSkillName === skill.name;

                    return (
                      <line
                        key={skill.name}
                        x1={discipline.position.x}
                        y1={discipline.position.y}
                        x2={sat.x}
                        y2={sat.y}
                        className={`constellation-sat-ray ${
                          isHoveredSat
                            ? "is-focused"
                            : isActive
                            ? "is-active"
                            : isMuted
                            ? "is-dim"
                            : ""
                        }`}
                      />
                    );
                  })}
                </g>
              );
            })}
          </svg>

          {/* Central Universe Core Node */}
          <button
            type="button"
            className={`constellation-core ${selectedId === null ? "is-active" : ""}`}
            onClick={() => {
              setSelectedId(null);
              setHoveredSkillName(null);
            }}
            aria-pressed={selectedId === null}
            title="View full skill constellation overview"
          >
            <span className="constellation-core-star" aria-hidden="true">
              ✦
            </span>
            <span className="constellation-core-label">Universe</span>
          </button>

          {/* Interactive Satellite Technology Stars */}
          {DISCIPLINES.map((discipline) => {
            const isDisciplineActive = selectedId === discipline.id;
            const isDisciplineMuted = selectedId !== null && !isDisciplineActive;

            return discipline.skills.map((skill, idx) => {
              const sat = discipline.satellites[idx];
              if (!sat) return null;

              const isFocused =
                isDisciplineActive && hoveredSkillName === skill.name;

              return (
                <button
                  key={`${discipline.id}-${skill.name}`}
                  type="button"
                  className={`constellation-sat-node ${
                    isDisciplineActive ? "is-revealed" : ""
                  } ${isFocused ? "is-focused" : ""} ${
                    isDisciplineMuted ? "is-dim" : ""
                  }`}
                  style={{
                    left: `${sat.x}%`,
                    top: `${sat.y}%`,
                    animationDelay: `${idx * 0.45}s`,
                  }}
                  onClick={() => {
                    setSelectedId(discipline.id);
                    setHoveredSkillName(skill.name);
                  }}
                  onMouseEnter={() => {
                    if (isDisciplineActive) {
                      setHoveredSkillName(skill.name);
                    }
                  }}
                  onFocus={() => {
                    if (isDisciplineActive) {
                      setHoveredSkillName(skill.name);
                    }
                  }}
                  aria-label={`${skill.name} in ${discipline.label}`}
                >
                  <span className="constellation-sat-dot" />
                  <span className="constellation-sat-tooltip">{skill.name}</span>
                </button>
              );
            });
          })}

          {/* 4 Main Discipline Constellation Nodes */}
          {DISCIPLINES.map((discipline, idx) => {
            const DisciplineIcon = discipline.icon;
            const isActive = selectedId === discipline.id;
            const isMuted = selectedId !== null && !isActive;

            return (
              <button
                key={discipline.id}
                type="button"
                className={`constellation-node ${isActive ? "is-active" : ""} ${
                  isMuted ? "is-dim" : ""
                }`}
                style={{
                  left: `${discipline.position.x}%`,
                  top: `${discipline.position.y}%`,
                  animationDelay: `${idx * 0.6}s`,
                }}
                onClick={() => handleSelectDiscipline(discipline.id)}
                aria-pressed={isActive}
              >
                <span className="constellation-node-ring" aria-hidden="true" />
                <span className="constellation-node-icon">
                  <DisciplineIcon size={20} strokeWidth={1.6} />
                </span>
                <span className="constellation-node-text">
                  <strong>{discipline.shortLabel}</strong>
                  <span>{discipline.skills.length} skills</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="constellation-hint">
          Select any star node to inspect a discipline, or hover a technology to see how Sneha uses it.
        </p>
      </div>

      {/* RIGHT PANEL: HOLOGRAPHIC DISCIPLINE & SKILL INSPECTOR */}
      <div className="constellation-inspector">
        <div
          className="constellation-tabs"
          role="tablist"
          aria-label="Skill disciplines"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === null}
            className={`constellation-tab ${selectedId === null ? "is-active" : ""}`}
            onClick={() => handleSelectFromTab(null)}
          >
            Overview
          </button>

          {DISCIPLINES.map((discipline) => (
            <button
              key={discipline.id}
              type="button"
              role="tab"
              aria-selected={selectedId === discipline.id}
              className={`constellation-tab ${
                selectedId === discipline.id ? "is-active" : ""
              }`}
              onClick={() => handleSelectFromTab(discipline.id)}
            >
              {discipline.shortLabel}
            </button>
          ))}
        </div>

        <div className="constellation-panel-body">
          <AnimatePresence mode="wait">
            {selectedDiscipline ? (
              <motion.div
                key={selectedDiscipline.id}
                className="constellation-detail-view"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="constellation-detail-header">
                  <span className="constellation-detail-meta">
                    Selected Discipline · {selectedDiscipline.skills.length} Technologies
                  </span>
                  <h3>{selectedDiscipline.label}</h3>
                  <p>{selectedDiscipline.summary}</p>
                </div>

                <div className="constellation-skill-grid">
                  {selectedDiscipline.skills.map((skill, index) => {
                    const SkillIcon = skill.icon;
                    const isHighlighted =
                      activeSpotlightSkill?.name === skill.name;

                    return (
                      <motion.button
                        key={skill.name}
                        type="button"
                        className={`constellation-skill-card ${
                          isHighlighted ? "is-active" : ""
                        }`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: shouldReduceMotion ? 0 : index * 0.045,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onMouseEnter={() => setHoveredSkillName(skill.name)}
                        onFocus={() => setHoveredSkillName(skill.name)}
                        onClick={() => setHoveredSkillName(skill.name)}
                        aria-pressed={isHighlighted}
                      >
                        <span className="constellation-skill-icon">
                          <SkillIcon size={17} strokeWidth={1.7} />
                        </span>
                        <span className="constellation-skill-copy">
                          <strong>{skill.name}</strong>
                          <span>{skill.role}</span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Technology Spotlight Card */}
                {activeSpotlightSkill && (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpotlightSkill.name}
                      className="constellation-spotlight"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="constellation-spotlight-head">
                        <span className="constellation-spotlight-icon">
                          {SpotlightIcon && <SpotlightIcon size={18} strokeWidth={1.7} />}
                        </span>
                        <div>
                          <h4>{activeSpotlightSkill.name}</h4>
                          <span className="constellation-spotlight-role">
                            {selectedDiscipline.label} · {activeSpotlightSkill.role}
                          </span>
                        </div>
                      </div>
                      <p>{activeSpotlightSkill.description}</p>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="universe-overview"
                className="constellation-overview-view"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="constellation-detail-header">
                  <span className="constellation-detail-meta">
                    {DISCIPLINES.length} Categories · {TOTAL_SKILL_COUNT} Skills
                  </span>
                  <h3>Explore My Tech Universe</h3>
                  <p>
                    From programming languages, web frameworks, and databases to tools, soft skills, and spoken languages—select a constellation to explore.
                  </p>
                </div>

                <div className="constellation-overview-list">
                  {DISCIPLINES.map((discipline) => {
                    const DisciplineIcon = discipline.icon;
                    return (
                      <button
                        key={discipline.id}
                        type="button"
                        className="constellation-overview-row"
                        onClick={() => handleSelectFromTab(discipline.id)}
                      >
                        <span className="constellation-overview-icon">
                          <DisciplineIcon size={18} strokeWidth={1.6} />
                        </span>
                        <span className="constellation-overview-text">
                          <strong>{discipline.label}</strong>
                          <span>
                            {discipline.skills.map((s) => s.name).join(" · ")}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
