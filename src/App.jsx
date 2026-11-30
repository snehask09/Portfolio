import { useState } from "react";
import Akira from "./components/Akira";

import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Menu,
  X,
  ExternalLink,
  Sparkles,
  Activity,
  Newspaper,
  ShoppingBag,
  Briefcase
} from "lucide-react";

import "./App.css";

/* =========================================
   PORTFOLIO PROJECTS
========================================= */

const projects = [
  {
    number: "01",
    title: "AI Elderly Fall Detection",
    category: "AI / IoT / Machine Learning",
    description:
      "A contactless elderly monitoring system that uses mmWave radar technology and machine learning to identify potential fall events and support faster alerts.",
    overview:
      "This project explores an intelligent monitoring solution for elderly people, especially those who may be living alone. It uses radar-based movement tracking instead of depending on wearable devices or physical contact.",
    problem:
      "Accidental falls can cause serious injuries, particularly when an elderly person is alone and does not receive immediate assistance. The project aims to support continuous, contactless monitoring.",
    workflow: [
      "HLK-LD2450 mmWave radar captures human movement measurements.",
      "ESP32-S3 receives radar data through UART communication.",
      "Python processes the collected measurements and extracts features.",
      "A Random Forest model is used to classify movement patterns.",
      "The system can trigger visual or audible alerts based on its detection logic."
    ],
    features: [
      "Contactless movement monitoring",
      "mmWave radar-based tracking",
      "UART communication with ESP32-S3",
      "Machine learning-based classification",
      "LED and buzzer alert integration"
    ],
    tech: [
      "ESP32-S3",
      "HLK-LD2450",
      "Python",
      "Random Forest",
      "Arduino IDE"
    ],
    tools: [
      "VS Code",
      "Arduino IDE",
      "Python",
      "Wokwi",
      "GitHub"
    ],
    icon: Activity,
    visualLabel: "LIVE MONITORING",
    visualValue: "Fall Detection",
    visualDetail: "Radar sensor • Monitoring active",
    accent: "sage"
  },

  {
    number: "02",
    title: "Sports & Tech News Writer",
    category: "AI / NLP / Full Stack",
    description:
      "An AI-powered news paragraph generation application developed using the BBC News dataset and GPT-2 language model.",
    overview:
      "This project explores automatic news text generation using a language model. It uses the BBC News dataset to experiment with generating paragraphs across different news categories.",
    problem:
      "Writing news-style content requires organizing information into readable and relevant paragraphs. This project explores how language models can assist with automated text generation.",
    workflow: [
      "Load and inspect the BBC News dataset.",
      "Preprocess and tokenize article text using GPT-2 tokenization.",
      "Prepare training and validation data.",
      "Fine-tune the GPT-2 model using the prepared dataset.",
      "Generate news-style paragraphs through the application interface."
    ],
    features: [
      "AI-based text generation",
      "BBC News dataset integration",
      "News category-based content exploration",
      "GPT-2 language model",
      "Interactive Gradio interface"
    ],
    tech: [
      "Python",
      "GPT-2",
      "PyTorch",
      "Transformers",
      "Gradio"
    ],
    tools: [
      "VS Code",
      "Python",
      "Jupyter / Python environment",
      "GitHub"
    ],
    icon: Newspaper,
    visualLabel: "AI NEWS STUDIO",
    visualValue: "Your next story.",
    visualDetail: "Generate • Explore • Create",
    accent: "lavender"
  },

  {
    number: "03",
    title: "E-Commerce Website",
    category: "Web Development",
    description:
      "A web development project focused on creating an online shopping experience with product presentation and essential e-commerce functionality.",
    overview:
      "This project explores the development of an e-commerce website, focusing on presenting products through a structured and user-friendly web interface.",
    problem:
      "Online shopping platforms need clear product presentation and simple navigation to help users explore available products.",
    workflow: [
      "Plan the website structure and page layout.",
      "Develop the user interface using web technologies.",
      "Style the website for a consistent browsing experience.",
      "Implement the planned interactive functionality."
    ],
    features: [
      "Product presentation",
      "Structured website layout",
      "User-friendly navigation",
      "Interactive web interface"
    ],
    tech: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    tools: [
      "VS Code",
      "Web Browser",
      "Git",
      "GitHub"
    ],
    icon: ShoppingBag,
    visualLabel: "ONLINE STORE",
    visualValue: "Discover something new.",
    visualDetail: "Products • Collections • Shopping",
    accent: "peach"
  },

  {
    number: "04",
    title: "Open Source Job Portal",
    category: "Web Development",
    description:
      "A web development project exploring a platform that connects job seekers with available career opportunities.",
    overview:
      "This project focuses on the concept of an online job portal where users can explore job opportunities through a web-based platform.",
    problem:
      "Job seekers need an accessible way to discover opportunities and explore relevant career options in one place.",
    workflow: [
      "Plan the job portal structure and user experience.",
      "Design the main website interface.",
      "Develop the web pages and interactive elements.",
      "Organize job-related information for easier exploration."
    ],
    features: [
      "Job opportunity presentation",
      "Web-based interface",
      "Structured job listings concept",
      "Career opportunity exploration"
    ],
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Web Development"
    ],
    tools: [
      "VS Code",
      "Web Browser",
      "Git",
      "GitHub"
    ],
    icon: Briefcase,
    visualLabel: "CAREER CONNECT",
    visualValue: "Find your next step.",
    visualDetail: "Explore • Apply • Grow",
    accent: "gold"
  }
];

/* =========================================
   SKILLS
========================================= */

const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Figma"],
  Backend: ["Node.js", "Express", "Python"],
  "AI / ML": ["Machine Learning", "Random Forest", "PyTorch"],
  Tools: ["Git", "GitHub", "VS Code", "Arduino IDE"]
};

/* =========================================
   JOURNEY / EXPERIENCE
========================================= */

const experiences = [
  {
    year: "2026",
    title: "UI/UX Design Intern",
    description:
      "Working on user experiences, interface design and product design concepts."
  },
  {
    year: "2026",
    title: "Full Stack Development Training",
    description:
      "Exploring frontend and backend development through practical projects."
  },
  {
    year: "2025",
    title: "Development Projects",
    description:
      "Building web applications and exploring software development technologies."
  }
];

/* =========================================
   REUSABLE REVEAL ANIMATION
========================================= */

function Reveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 28 }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0 }
      }
      viewport={{
        once: true,
        amount: 0.18
      }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   MAIN APP
========================================= */

function App() {
  const [activeSkill, setActiveSkill] = useState("Frontend");
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Journey",
    "Contact"
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <main>

        {/* =====================================
            NAVIGATION
        ===================================== */}

        <nav className="navbar">

          <a
            href="#home"
            className="logo"
            onClick={closeMenu}
          >
            S<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div
            className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-connect">
            Let's Talk <ArrowUpRight size={15} />
          </a>

        </nav>

        {/* =====================================
            HOME / HERO
        ===================================== */}

        <section className="hero scene" id="home">

          <div className="hero-background" />
          <div className="hero-grain" />

          <div className="hero-content">

            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <span className="status-dot" />
              WELCOME TO MY WORLD
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              SNEHA
              <br />
              <span>S. KHATAWAKAR</span>
            </motion.h1>

            <motion.div
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              <span className="subtitle-line" />
              INFORMATION SCIENCE & ENGINEERING STUDENT
            </motion.div>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Creating meaningful digital experiences through
              code, creativity and curiosity.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="secondary-btn">
                Discover My Story
              </a>
            </motion.div>

          </div>

<div className="hero-portrait">
  <img
    src="/anime-scenes/home-portrait.png"
    alt="Sneha anime portrait"
  />
</div>

          <div className="hero-side-note">
            <span>PORTFOLIO / 2026</span>
            <span>DESIGN · DEVELOPMENT · CREATIVITY</span>
          </div>

          <a href="#about" className="scroll-indicator">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </a>

          <div className="hero-index">00 / 05</div>

        </section>

        {/* =====================================
            ABOUT
        ===================================== */}

        <section className="about-section scene" id="about">

          <Reveal className="section-heading">
            <span className="section-number">
              01 — INTRODUCTION
            </span>

            <h2>
              A little about <em>me.</em>
            </h2>
          </Reveal>

          <Reveal className="about-grid" delay={0.15}>

            <div className="about-visual">

              <div className="about-frame">
                <div className="frame-orbit" />

                <Code2 size={70} strokeWidth={1} />

                <span className="frame-label">
                  THE CREATOR
                </span>

                <span className="frame-coordinate">
                  ISE / 2027
                </span>
              </div>

            </div>

            <div className="about-content">

              <p className="large-text">
                Hello, I'm <span>Sneha.</span>
              </p>

              <p>
                An Information Science and Engineering student
                with an interest in full-stack development,
                technology and creating digital products
                that solve real problems.
              </p>

              <p>
                I enjoy exploring new technologies, turning
                ideas into functional applications and
                continuously learning through hands-on projects.
              </p>

              <div className="about-facts">

                <div>
                  <span>EDUCATION</span>
                  <strong>B.E. Information Science</strong>
                </div>

                <div>
                  <span>GRADUATION</span>
                  <strong>2027</strong>
                </div>

                <div>
                  <span>INTEREST</span>
                  <strong>Development & Design</strong>
                </div>

              </div>

            </div>

          </Reveal>

        </section>

        {/* =====================================
            SKILLS
        ===================================== */}

        <section className="skills-section scene" id="skills">

          <Reveal className="section-heading">

            <span className="section-number">
              02 — MY TOOLKIT
            </span>

            <h2>
              My technical <em>universe.</em>
            </h2>

            <p>
              Every tool is another possibility waiting to be explored.
            </p>

          </Reveal>

          <Reveal className="skills-panel" delay={0.15}>

            <div className="skill-tabs">

              {Object.keys(skills).map((category) => (

                <button
                  key={category}
                  className={
                    activeSkill === category
                      ? "skill-tab active"
                      : "skill-tab"
                  }
                  onClick={() => setActiveSkill(category)}
                >
                  {category}
                  <ArrowUpRight size={14} />
                </button>

              ))}

            </div>

            <div className="skill-display">

              <AnimatePresence mode="wait">

                <motion.div
                  key={activeSkill}
                  className="skill-list"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >

                  <span className="skill-caption">
                    SELECTED DISCIPLINE
                  </span>

                  <h3>{activeSkill}</h3>

                  <div className="skill-items">

                    {skills[activeSkill].map((skill, index) => (

                      <motion.div
                        key={skill}
                        className="skill-item"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                      >
                        <span>
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {skill}

                        <Sparkles size={14} />

                      </motion.div>

                    ))}

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

          </Reveal>

        </section>

        {/* =====================================
            PROJECTS
        ===================================== */}

        <section className="projects-section scene" id="projects">

          <Reveal className="section-heading">

            <span className="section-number">
              03 — SELECTED WORKS
            </span>

            <h2>
              Things I've <em>created.</em>
            </h2>

            <p>
              Ideas transformed into experiments,
              applications and experiences.
            </p>

          </Reveal>

          {/* VISUAL PROJECT CARDS */}

          <Reveal className="project-grid" delay={0.1}>

            {projects.map((project, index) => {

              const ProjectIcon = project.icon;

              return (

                <motion.button
                  key={project.number}
                  type="button"
                  className={`project-card project-${project.accent}`}
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12
                  }}
                  whileHover={{ y: -7 }}
                >

                  <div className="project-preview">

                    <div className="preview-top">
                      <span>{project.visualLabel}</span>

                      <span className="preview-number">
                        {project.number}
                      </span>
                    </div>

                    <div className="preview-center">

                      <div className="preview-icon">
                        <ProjectIcon
                          size={34}
                          strokeWidth={1.2}
                        />
                      </div>

                      <div className="preview-copy">

                        <span>
                          PROJECT / {project.number}
                        </span>

                        <h3>{project.visualValue}</h3>

                        <p>{project.visualDetail}</p>

                      </div>

                    </div>

                    <div className="preview-bottom">
                      <span>SELECTED WORK</span>
                      <ArrowUpRight size={19} />
                    </div>

                    <div className="preview-decoration" />

                  </div>

                  <div className="project-card-content">

                    <div className="project-card-heading">

                      <div>

                        <span className="project-category">
                          {project.category}
                        </span>

                        <h3>{project.title}</h3>

                      </div>

                      <span className="project-open-icon">
                        <ArrowUpRight size={20} />
                      </span>

                    </div>

                    <div className="project-tags">

                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}

                    </div>

                    <div className="project-card-footer">
                      <span>EXPLORE PROJECT</span>
                      <span>{project.number} / 04</span>
                    </div>

                  </div>

                </motion.button>

              );

            })}

          </Reveal>

          {/* PROJECT DETAILS POPUP */}

          <AnimatePresence>

            {selectedProject && (

              <motion.div
                className="project-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              >

                <motion.div
                  className="project-modal project-case-study"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 30, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={(event) => event.stopPropagation()}
                >

                  <button
                    type="button"
                    className="modal-close"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                  >
                    <X />
                  </button>

                  <span className="section-number">
                    PROJECT / {selectedProject.number}
                  </span>

                  <h2>{selectedProject.title}</h2>

                  <span className="case-study-category">
                    {selectedProject.category}
                  </span>

                  <p className="case-study-description">
                    {selectedProject.description}
                  </p>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      01 — OVERVIEW
                    </span>
                    <p>{selectedProject.overview}</p>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      02 — PROBLEM STATEMENT
                    </span>
                    <p>{selectedProject.problem}</p>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      03 — HOW IT WORKS
                    </span>

                    <div className="case-study-steps">
                      {selectedProject.workflow.map((step, index) => (
                        <div className="case-study-step" key={index}>
                          <span>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <p>{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      04 — KEY FEATURES
                    </span>

                    <div className="case-study-features">
                      {selectedProject.features.map((feature) => (
                        <span key={feature}>{feature}</span>
                      ))}
                    </div>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      05 — TECHNOLOGIES USED
                    </span>

                    <div className="modal-tech">
                      {selectedProject.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      06 — DEVELOPMENT TOOLS
                    </span>

                    <div className="case-study-tools">
                      {selectedProject.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>

                  <div className="case-study-section">
                    <span className="case-study-label">
                      07 — PROJECT LINKS
                    </span>

                    <div className="modal-actions">

                      <button
                        type="button"
                        className="project-link-btn"
                        disabled
                        title="GitHub link coming soon"
                      >
                        <Code2 size={16} />
                        GitHub Repository
                        <ExternalLink size={13} />
                      </button>

                      <button
                        type="button"
                        className="project-link-btn"
                        disabled
                        title="Live demo coming soon"
                      >
                        Live Demo
                        <ArrowUpRight size={15} />
                      </button>

                    </div>

                    <span className="modal-note">
                      PROJECT LINKS AND ADDITIONAL DETAILS COMING SOON
                    </span>

                  </div>

                </motion.div>

              </motion.div>

            )}

          </AnimatePresence>

        </section>

        {/* =====================================
            JOURNEY
        ===================================== */}

        <section id="journey" className="journey-section">

          <div className="section-heading">

            <span className="section-number">
              04 — MY BACKGROUND
            </span>

            <h2>
              Academic <em>Journey.</em>
            </h2>

            <p>
              Every step in my education has helped shape my interests,
              knowledge, and passion for technology.
            </p>

          </div>

          <Reveal className="journey-timeline" delay={0.15}>

            <div className="journey-item">
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2023 – 2027</span>
                <h3>Global Academy of Technology</h3>
                <h4>Bachelor of Engineering</h4>
                <p>Information Science &amp; Engineering</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </div>

            <div className="journey-item">
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2021 – 2023</span>
                <h3>KLE Independent PU College</h3>
                <h4>Pre-University Education</h4>
                <p>12th – State Board</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </div>

            <div className="journey-item">
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2020 – 2021</span>
                <h3>St. Paul's School</h3>
                <h4>Secondary School Education</h4>
                <p>10th – CBSE Board</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </div>

          </Reveal>

        </section>

        {/* =====================================
            CONTACT
        ===================================== */}

        <section id="contact" className="contact-section">

          <Reveal className="contact-container">

            <span className="section-number">
              05 — LET'S CONNECT
            </span>

            <h2>
              Let's create something <em>meaningful.</em>
            </h2>

            <p className="contact-description">
              I'm always open to exploring new opportunities,
              collaborating on interesting projects, and connecting
              with people who love creating and learning.
            </p>

            <div className="contact-links">

              <a
                href="mailto:snehask0905@gmail.com"
                className="contact-email"
              >
                <span>Say Hello</span>
                <span>↗</span>
              </a>

              <div className="contact-socials">

                <a
                  href="https://github.com/snehask09"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/sneha-khatawakar-7b0a1b1b6/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>

              </div>

            </div>

            <div className="contact-divider"></div>

            <h3>Have something in mind?</h3>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();

                const formData = new FormData(e.currentTarget);
                const name = formData.get("name");
                const email = formData.get("email");
                const message = formData.get("message");

                const subject = encodeURIComponent(
                  `Portfolio enquiry from ${name}`
                );

                const body = encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
                );

                window.location.href =
                  `mailto:snehask0905@gmail.com?subject=${subject}&body=${body}`;
              }}
            >

              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
              />

              <textarea
                name="message"
                placeholder="Tell me what's on your mind..."
                rows="5"
                required
              />

              <button type="submit">
                Send Message ↗
              </button>

            </form>

          </Reveal>

          <div className="contact-footer">
            <p>Designed & built with care.</p>
            <p>© 2026 — Personal Portfolio</p>
          </div>

        </section>

        {/* =====================================
            FOOTER
        ===================================== */}

        <footer className="footer">

          <a href="#home" className="logo">
            S<span>.</span>
          </a>

          <p>
            DESIGNED & DEVELOPED BY SNEHA © 2026
          </p>

          <a href="#home">
            BACK TO TOP ↑
          </a>

        </footer>

      </main>

      {/* PERSONAL AI CHATBOT */}
      <Akira />

    </>
  );
}

export default App;