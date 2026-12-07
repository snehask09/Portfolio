import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 28);

      // Keep "Contact" highlighted when near the bottom of the document
      const docHeight = document.documentElement.scrollHeight;
      const viewportBottom = scrollY + window.innerHeight;
      if (docHeight - viewportBottom <= 80) {
        setActiveSection("contact");
        return;
      }

      if (scrollY < 120) {
        setActiveSection("home");
        return;
      }

      const probeLine = scrollY + Math.min(window.innerHeight * 0.32, 240);
      let currentId = "home";

      for (const item of NAV_ITEMS) {
        const sectionEl = document.getElementById(item.id);
        if (!sectionEl) continue;
        const sectionTop = sectionEl.offsetTop;
        if (probeLine >= sectionTop) {
          currentId = item.id;
        }
      }

      setActiveSection(currentId);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 940) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    closeMenu();
  };

  return (
    <header
      className={`site-navbar ${isScrolled ? "site-navbar--scrolled" : ""} ${
        menuOpen ? "site-navbar--menu-open" : ""
      }`}
    >
      <div className="site-navbar-rim" aria-hidden="true" />

      <div className="site-navbar-inner">
        {/* Zone 1: Signature S. Logo */}
        <a
          href="#home"
          className="site-logo"
          onClick={() => handleLinkClick("home")}
          aria-label="Sneha S. Khatawakar — Back to top"
        >
          <span className="site-logo-letter">S</span>
          <span className="site-logo-dot">.</span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav className="site-nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`site-nav-link ${isActive ? "is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => handleLinkClick(item.id)}
              >
                <span className="site-nav-link-label">{item.label}</span>
                {isActive &&
                  (shouldReduceMotion ? (
                    <span
                      className="site-nav-active-line"
                      aria-hidden="true"
                    />
                  ) : (
                    <motion.span
                      layoutId="siteNavActiveLine"
                      className="site-nav-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                    />
                  ))}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Let's Talk Pill CTA + Mobile Toggle */}
        <div className="site-navbar-actions">
          <a
            href="#contact"
            className="site-nav-cta"
            onClick={() => handleLinkClick("contact")}
          >
            <span>Let&apos;s Talk</span>
            <span className="site-nav-cta-arrow" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={2} />
            </span>
          </a>

          <button
            type="button"
            className={`site-menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
          >
            <span className="site-burger" aria-hidden="true">
              <span className="site-burger-line site-burger-line--top" />
              <span className="site-burger-line site-burger-line--mid" />
              <span className="site-burger-line site-burger-line--bot" />
            </span>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="site-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
              onClick={closeMenu}
              aria-hidden="true"
            />

            <motion.nav
              id="site-mobile-menu"
              className="site-mobile-drawer"
              aria-label="Mobile navigation"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="site-mobile-links">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`site-mobile-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={() => handleLinkClick(item.id)}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: shouldReduceMotion ? 0 : idx * 0.035,
                      }}
                    >
                      <span className="site-mobile-link-text">{item.label}</span>
                      <span className="site-mobile-link-index" aria-hidden="true">
                        {String(idx).padStart(2, "0")}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <div className="site-mobile-footer">
                <a
                  href="#contact"
                  className="site-nav-cta site-nav-cta--mobile"
                  onClick={() => handleLinkClick("contact")}
                >
                  <span>Let&apos;s Talk</span>
                  <span className="site-nav-cta-arrow" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </span>
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
