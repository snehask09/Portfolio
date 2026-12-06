import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import "./AboutProfile.css";

const FLOATING_PARTICLES = [
  { top: "14%", right: "11%", size: 4, delay: "0s" },
  { top: "28%", right: "24%", size: 2.6, delay: "1.3s" },
  { top: "42%", right: "7%", size: 3.2, delay: "2.4s" },
  { top: "70%", left: "6%", size: 2.8, delay: "0.8s" },
  { top: "86%", right: "18%", size: 3.4, delay: "1.9s" },
];

const PROFILE_TRAITS = [
  {
    id: "education",
    index: "01",
    label: "EDUCATION",
    value: "B.E. Information Science",
    icon: GraduationCap,
    variant: "education",
  },
  {
    id: "graduation",
    index: "02",
    label: "CLASS OF 2027",
    value: "CGPA 7.69",
    icon: Calendar,
    variant: "graduation",
  },
  {
    id: "location",
    index: "03",
    label: "LOCATION",
    value: "Bengaluru, India",
    icon: MapPin,
    variant: "interest",
  },
];

export default function AboutProfile({ visualY }) {
  const shouldReduceMotion = useReducedMotion();
  const dossierRef = useRef(null);
  const [activeTrait, setActiveTrait] = useState("education");

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const node = dossierRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    node.style.setProperty("--spotlight-x", `${x.toFixed(1)}%`);
    node.style.setProperty("--spotlight-y", `${y.toFixed(1)}%`);
  };

  return (
    <div className="about-grid about-profile-grid">
      {/* LEFT COLUMN: PRESERVED ARCH PORTRAIT WITH SUBTLE CELESTIAL HALO */}
      <motion.div
        className="about-visual about-profile-visual"
        style={shouldReduceMotion ? undefined : { y: visualY }}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-arch-aura" aria-hidden="true" />

        <div className="about-arch-stage">
          <div className="about-arch-ring" aria-hidden="true" />
          <span className="about-arch-star" aria-hidden="true">
            ✦
          </span>

          <div className="about-frame about-frame--portrait">
            <img
              src="/assets/aistudio/portrait_8k_upscaled_a0fabff1.png"
              alt="Sneha S Khatawakar"
              className="about-portrait-img"
              loading="lazy"
            />
            <div className="about-frame-overlay" aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      {/* RIGHT COLUMN: LAYERED ANIME CHARACTER PROFILE INTERFACE */}
      <motion.div
        className="profile-stack"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Offset translucent backplane for layered architectural depth */}
        <div className="profile-backplane" aria-hidden="true" />

        <div
          ref={dossierRef}
          className="profile-dossier"
          onPointerMove={handlePointerMove}
        >
          {/* Cursor-following soft lavender ambient glow */}
          <div className="profile-spotlight" aria-hidden="true" />
          <div className="profile-top-beam" aria-hidden="true" />

          {/* Corner anime-profile framing accents */}
          <span className="profile-corner profile-corner--tl" aria-hidden="true" />
          <span className="profile-corner profile-corner--br" aria-hidden="true" />

          {/* Decorative Celestial Orbit + Constellation SVG */}
          <div className="profile-celestial" aria-hidden="true">
            <svg viewBox="0 0 260 150" fill="none">
              <defs>
                <linearGradient id="profileOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.48" />
                  <stop offset="55%" stopColor="#e5b5c9" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#d4b4e6" stopOpacity="0.04" />
                </linearGradient>
              </defs>
              <ellipse
                cx="188"
                cy="42"
                rx="92"
                ry="44"
                transform="rotate(-18 188 42)"
                stroke="url(#profileOrbitGrad)"
                strokeWidth="0.9"
                strokeDasharray="3 4"
              />
              <path
                d="M42 114 L108 76 L166 86 L224 34"
                stroke="rgba(212, 180, 230, 0.24)"
                strokeWidth="0.85"
              />
              <circle cx="42" cy="114" r="2.2" fill="#d4b4e6" opacity="0.65" />
              <circle cx="108" cy="76" r="2.8" fill="#e5b5c9" opacity="0.8" />
              <circle cx="166" cy="86" r="2" fill="#d4b4e6" opacity="0.6" />
              <circle cx="224" cy="34" r="3.2" fill="#f3e3fc" opacity="0.9" />
              <circle
                cx="224"
                cy="34"
                r="8.5"
                stroke="rgba(229, 181, 201, 0.35)"
                strokeWidth="0.8"
              />
            </svg>

            <span className="profile-floating-star">✦</span>
          </div>

          {/* Subtle glowing ambient particles */}
          <div className="profile-particles" aria-hidden="true">
            {FLOATING_PARTICLES.map((particle, idx) => (
              <span
                key={idx}
                className="profile-particle"
                style={{
                  top: particle.top,
                  right: particle.right,
                  left: particle.left,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  animationDelay: particle.delay,
                }}
              />
            ))}
          </div>

          {/* Top Dossier Metadata Header */}
          <div className="profile-header-bar">
            <span className="profile-eyebrow-pill">
              <span className="profile-eyebrow-star" aria-hidden="true">
                ✦
              </span>
              CHARACTER PROFILE
            </span>
            <span className="profile-header-rule" aria-hidden="true" />
            <span className="profile-header-code">01 / THE CREATOR</span>
          </div>

          {/* Hero Focal Greeting */}
          <div className="profile-greeting-block">
            <h3 className="profile-greeting">
              <span className="profile-greeting-intro">Hello, I&apos;m</span>
              <span className="profile-greeting-name">
                Sneha<em>.</em>
              </span>
            </h3>
            <div className="profile-greeting-flourish" aria-hidden="true">
              <span className="profile-flourish-bar" />
              <span className="profile-flourish-dot" />
            </div>
          </div>

          {/* Asymmetrical Narrative Description (Authoritative Resume Bio) */}
          <div className="profile-narrative">
            <p className="profile-lead">
              Motivated and detail-oriented Information Science Engineering
              student seeking an internship opportunity to apply technical and
              creative skills in a dynamic environment.
            </p>

            <div className="profile-aside-note">
              <span className="profile-aside-filament" aria-hidden="true" />
              <p>
                Pursuing a Bachelor of Engineering (B.E.) in Information Science
                Engineering at Global Academy of Technology, Bengaluru, India
                (graduating 2027).
              </p>
            </div>
          </div>

          {/* Visually Distinct Staggered Floating Trait Cards */}
          <div className="profile-traits" aria-label="Profile highlights">
            {PROFILE_TRAITS.map((trait, index) => {
              const TraitIcon = trait.icon;
              const isSelected = activeTrait === trait.id;

              return (
                <motion.button
                  key={trait.id}
                  type="button"
                  className={`profile-trait-card profile-trait-card--${trait.variant} ${
                    isSelected ? "is-active" : ""
                  }`}
                  onMouseEnter={() => setActiveTrait(trait.id)}
                  onFocus={() => setActiveTrait(trait.id)}
                  onClick={() => setActiveTrait(trait.id)}
                  aria-pressed={isSelected}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : 0.16 + index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="profile-trait-glow" aria-hidden="true" />

                  <div className="profile-trait-top">
                    <span className="profile-trait-icon" aria-hidden="true">
                      <TraitIcon size={16} strokeWidth={1.7} />
                    </span>
                    <span className="profile-trait-index">{trait.index}</span>
                  </div>

                  <span className="profile-trait-label">{trait.label}</span>
                  <strong className="profile-trait-value">{trait.value}</strong>
                </motion.button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
