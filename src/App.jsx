import { useEffect, useRef } from "react";
import Akira from "./components/Akira";
import AnimeCursor from "./components/AnimeCursor";
import Navbar from "./components/Navbar";
import AboutProfile from "./components/AboutProfile";
import SkillConstellation from "./components/SkillConstellation";
import ProjectsShowcase from "./components/ProjectsShowcase";
import CertificationsGallery from "./components/CertificationsGallery";
import ContactConstellation from "./components/ContactConstellation";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight
} from "lucide-react";

import "./App.css";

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

  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroContentY = useTransform(heroProgress, [0, 1], [0, -24]);
  const heroPortraitY = useTransform(heroProgress, [0, 1], [0, 30]);
  const scrollIndicatorOpacity = useTransform(heroProgress, [0, 0.35], [1, 0]);

  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });
  const aboutVisualY = useTransform(aboutProgress, [0, 1], [16, -16]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 62%"]
  });
  const smoothTimelineScale = useSpring(timelineProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4
  });

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") {
      document.documentElement.style.setProperty("--bg-parallax-y", "0%");
      return undefined;
    }

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      document.documentElement.style.setProperty(
        "--bg-parallax-y",
        `${progress.toFixed(2)}%`
      );
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  return (
    <>
      <main>

        {/* =====================================
            NAVIGATION
        ===================================== */}

        <Navbar />

        {/* =====================================
            HOME / HERO
        ===================================== */}

        <section className="hero scene" id="home" ref={heroRef}>

          <div className="hero-background" />
          <div className="hero-grain" />

          <motion.div
            className="hero-content"
            style={shouldReduceMotion ? undefined : { y: heroContentY }}
          >

            <motion.p
              className="eyebrow"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="status-dot" />
              WELCOME TO MY WORLD
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              SNEHA
              <br />
              <span>S. KHATAWAKAR</span>
            </motion.h1>

            <motion.div
              className="hero-subtitle"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
            >
              <span className="subtitle-line" />
              INFORMATION SCIENCE & ENGINEERING STUDENT
            </motion.div>

            <motion.p
              className="hero-description"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              Creating meaningful digital experiences through
              code, creativity and curiosity.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="secondary-btn">
                Discover My Story
              </a>
            </motion.div>

          </motion.div>

<div className="hero-portrait">
  <motion.div
    className="hero-portrait-motion"
    style={shouldReduceMotion ? undefined : { y: heroPortraitY }}
  >
    <img
      src="/anime-scenes/home-portrait.png"
      alt="Sneha anime portrait"
    />
  </motion.div>
</div>

          <div className="hero-side-note">
            <span>PORTFOLIO / 2026</span>
            <span>DESIGN · DEVELOPMENT · CREATIVITY</span>
          </div>

          <motion.a
            href="#about"
            className="scroll-indicator"
            style={shouldReduceMotion ? undefined : { opacity: scrollIndicatorOpacity }}
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </motion.a>

          <div className="hero-index">00 / 06</div>

        </section>

        {/* =====================================
            ABOUT
        ===================================== */}

        <section className="about-section scene" id="about" ref={aboutRef}>

          <Reveal className="section-heading">
            <span className="section-number">
              01 — INTRODUCTION
            </span>

            <h2>
              A little about <em>me.</em>
            </h2>
          </Reveal>

          <AboutProfile visualY={aboutVisualY} />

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

          <SkillConstellation />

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

          <ProjectsShowcase />

        </section>

        {/* =====================================
            CERTIFICATIONS
        ===================================== */}

        <section id="certifications" className="certifications-section scene">

          <Reveal className="section-heading">

            <span className="section-number">
              04 — CREDENTIALS
            </span>

            <h2>
              Certificates &amp; <em>Achievements.</em>
            </h2>

            <p>
              Verified milestones and continuous learning across engineering,
              AI, and web development.
            </p>

          </Reveal>

          <CertificationsGallery />

        </section>

        {/* =====================================
            JOURNEY
        ===================================== */}

        <section id="journey" className="journey-section scene">

          <Reveal className="section-heading">

            <span className="section-number">
              05 — MY BACKGROUND
            </span>

            <h2>
              Academic <em>Journey.</em>
            </h2>

            <p>
              Every step in my education has helped shape my interests,
              knowledge, and passion for technology.
            </p>

          </Reveal>

          <div className="journey-timeline" ref={timelineRef}>
            <motion.div
              className="journey-progress-line"
              aria-hidden="true"
              style={
                shouldReduceMotion
                  ? { scaleY: 1 }
                  : { scaleY: smoothTimelineScale }
              }
            />

            <motion.div
              className="journey-item"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2023 – 2027</span>
                <h3>Global Academy of Technology</h3>
                <h4>Bachelor of Engineering</h4>
                <p>Information Science Engineering</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </motion.div>

            <motion.div
              className="journey-item"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2021 – 2023</span>
                <h3>KLE Independent PU College</h3>
                <h4>Pre-University Education</h4>
                <p>12th State Board</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </motion.div>

            <motion.div
              className="journey-item"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="journey-dot" />

              <div className="journey-card">
                <span className="journey-year">2020 – 2021</span>
                <h3>St. Paul's School</h3>
                <h4>Secondary School Education</h4>
                <p>10th CBSE Board</p>
                <span className="journey-location">
                  Bengaluru, India
                </span>
              </div>
            </motion.div>

          </div>

        </section>

        {/* =====================================
            CONTACT
        ===================================== */}

        <section id="contact" className="contact-section">
          <ContactConstellation />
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

      {/* CUSTOM DESKTOP ANIME CURSOR */}
      <AnimeCursor />

      {/* PERSONAL AI CHATBOT */}
      <Akira />

    </>
  );
}

export default App;