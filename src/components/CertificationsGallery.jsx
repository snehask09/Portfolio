import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  Globe,
  X,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CERTIFICATE_CATEGORIES,
} from "../data/certifications";
import "./CertificationsGallery.css";

function CategoryIcon({ category, size = 16, strokeWidth = 1.6 }) {
  switch (category) {
    case "AI & ML":
      return <Cpu size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "Web Development":
      return <Globe size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    case "Technical":
      return <Code2 size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Award size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}

function isPdfPath(path) {
  return typeof path === "string" && /\.pdf($|\?)/i.test(path.trim());
}

function formatCounter(index, total) {
  const current = String(Math.min(index + 1, total)).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  return `${current} / ${count}`;
}

function CardMotifArtwork({ variant = "amethyst", large = false }) {
  if (variant === "rosewood") {
    return (
      <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
        <path
          d="M130 22 C164 46, 186 78, 186 118 C154 106, 130 130, 130 158 C130 130, 106 106, 74 118 C74 78, 96 46, 130 22 Z"
          stroke="rgba(235, 185, 208, 0.28)"
          strokeWidth={large ? "1.1" : "1"}
        />
        <circle cx="130" cy="86" r="24" stroke="rgba(212, 180, 230, 0.22)" strokeWidth="0.9" strokeDasharray="3 4" />
        <circle cx="130" cy="22" r="2.5" fill="#e5b5c9" />
        <circle cx="74" cy="118" r="2" fill="#d4b4e6" opacity="0.7" />
        <circle cx="186" cy="118" r="2" fill="#d4b4e6" opacity="0.7" />
      </svg>
    );
  }

  if (variant === "celestial") {
    return (
      <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
        <circle cx="130" cy="90" r="56" stroke="rgba(212, 180, 230, 0.2)" strokeWidth="0.9" />
        <circle cx="130" cy="90" r="38" stroke="rgba(229, 181, 201, 0.24)" strokeWidth="0.9" strokeDasharray="2 5" />
        <path d="M56 90 H204 M130 20 V160" stroke="rgba(212, 180, 230, 0.14)" strokeWidth="0.8" />
        <path d="M130 56 L142 90 L130 124 L118 90 Z" stroke="rgba(229, 181, 201, 0.36)" strokeWidth="1" />
        <circle cx="176" cy="54" r="2.6" fill="#f0d8f8" />
        <circle cx="84" cy="126" r="2.2" fill="#e5b5c9" />
      </svg>
    );
  }

  if (variant === "twilight") {
    return (
      <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
        <polygon
          points="130,22 198,90 130,158 62,90"
          stroke="rgba(212, 180, 230, 0.26)"
          strokeWidth="1"
        />
        <polygon
          points="130,42 178,90 130,138 82,90"
          stroke="rgba(229, 181, 201, 0.18)"
          strokeWidth="0.9"
          strokeDasharray="3 4"
        />
        <line x1="36" y1="90" x2="224" y2="90" stroke="rgba(212, 180, 230, 0.12)" strokeWidth="0.8" />
        <circle cx="130" cy="22" r="2.4" fill="#d4b4e6" />
        <circle cx="198" cy="90" r="2.2" fill="#e5b5c9" />
        <circle cx="62" cy="90" r="2.2" fill="#e5b5c9" />
      </svg>
    );
  }

  if (variant === "orchid") {
    return (
      <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
        <path
          d="M36 138 Q 92 48, 130 88 T 224 44"
          stroke="rgba(229, 181, 201, 0.32)"
          strokeWidth="1.2"
        />
        <path
          d="M36 154 Q 108 80, 148 112 T 228 74"
          stroke="rgba(212, 180, 230, 0.2)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        <circle cx="130" cy="88" r="3" fill="#e5b5c9" />
        <circle cx="130" cy="88" r="14" stroke="rgba(229, 181, 201, 0.26)" strokeWidth="0.9" />
        <circle cx="192" cy="58" r="2.4" fill="#d4b4e6" />
      </svg>
    );
  }

  if (variant === "velvet") {
    return (
      <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
        <rect x="44" y="26" width="172" height="128" rx="14" stroke="rgba(212, 180, 230, 0.2)" strokeWidth="1" />
        <rect x="54" y="36" width="152" height="108" rx="9" stroke="rgba(229, 181, 201, 0.16)" strokeWidth="0.8" strokeDasharray="4 4" />
        <path d="M130 56 A34 34 0 1 0 164 90 A26 26 0 1 1 130 56 Z" fill="rgba(212, 180, 230, 0.16)" stroke="rgba(229, 181, 201, 0.34)" strokeWidth="0.9" />
        <circle cx="158" cy="64" r="2.2" fill="#f0d8f8" />
      </svg>
    );
  }

  // Default: amethyst
  return (
    <svg className="deck-motif-svg" viewBox="0 0 260 180" fill="none" aria-hidden="true">
      <circle cx="130" cy="90" r="48" stroke="rgba(212, 180, 230, 0.24)" strokeWidth="1" />
      <ellipse cx="130" cy="90" rx="74" ry="28" transform="rotate(-18 130 90)" stroke="rgba(229, 181, 201, 0.22)" strokeWidth="0.9" />
      <ellipse cx="130" cy="90" rx="74" ry="28" transform="rotate(18 130 90)" stroke="rgba(212, 180, 230, 0.16)" strokeWidth="0.8" strokeDasharray="3 4" />
      <circle cx="192" cy="70" r="2.6" fill="#e5b5c9" />
      <circle cx="68" cy="110" r="2.2" fill="#d4b4e6" />
    </svg>
  );
}

function CertificatePreviewMedia({ cert, large = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const isPdf = isPdfPath(cert.filePath);
  const hasImageError = Boolean(cert.filePath && failedSrc === cert.filePath);

  if (cert.filePath && !isPdf && !hasImageError) {
    return (
      <img
        src={cert.filePath}
        alt={`${cert.title} certificate from ${cert.issuer}`}
        className={large ? "spotlight-media-img" : "deck-card-img"}
        loading={large ? "eager" : "lazy"}
        referrerPolicy="no-referrer"
        onError={() => setFailedSrc(cert.filePath)}
      />
    );
  }

  return (
    <div className={`deck-motif-frame deck-motif-frame--${cert.variant || "amethyst"}`}>
      <CardMotifArtwork variant={cert.variant} large={large} />
      <div className="deck-motif-emblem">
        <span className="deck-motif-icon" aria-hidden="true">
          {isPdf ? (
            <FileText size={large ? 26 : 19} strokeWidth={1.55} />
          ) : (
            <CategoryIcon
              category={cert.category}
              size={large ? 26 : 19}
              strokeWidth={1.55}
            />
          )}
        </span>
        {large && (
          <span className="deck-motif-label">
            {isPdf
              ? "PDF Certificate Attached"
              : cert.isPlaceholder
              ? "Certificate Preview Placeholder"
              : cert.category}
          </span>
        )}
      </div>
    </div>
  );
}

function getViewportTier() {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth <= 640) return "mobile";
  if (window.innerWidth <= 980) return "tablet";
  return "desktop";
}

function getDeckLayoutConfig(tier) {
  if (tier === "mobile") {
    return { maxOffset: 2, xStep: 28, arcDrop: 6, angleStep: 4.5, scaleStep: 0.065 };
  }
  if (tier === "tablet") {
    return { maxOffset: 2, xStep: 82, arcDrop: 10, angleStep: 6.4, scaleStep: 0.055 };
  }
  return { maxOffset: 3, xStep: 98, arcDrop: 11, angleStep: 6.2, scaleStep: 0.048 };
}

export default function CertificationsGallery() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [viewportTier, setViewportTier] = useState(getViewportTier);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const handleResize = () => {
      setViewportTier(getViewportTier());
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const deck = useMemo(() => {
    if (activeCategory === "All") return CERTIFICATIONS;
    return CERTIFICATIONS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = deck.length > 0 ? activeIndex % deck.length : 0;
  const activeCert = deck[safeIndex] || null;
  const layoutConfig = getDeckLayoutConfig(viewportTier);

  const visibleCards = useMemo(() => {
    const n = deck.length;
    if (n === 0) return [];

    const { maxOffset } = layoutConfig;
    const useWrap = n >= maxOffset * 2 + 1;
    const half = Math.floor(n / 2);

    const items = [];
    for (let i = 0; i < n; i += 1) {
      const offset = useWrap
        ? ((i - safeIndex + n + half) % n) - half
        : i - safeIndex;

      if (Math.abs(offset) <= maxOffset) {
        items.push({ cert: deck[i], index: i, offset });
      }
    }

    return items.sort((a, b) => Math.abs(b.offset) - Math.abs(a.offset));
  }, [deck, safeIndex, layoutConfig]);

  const goPrev = () => {
    if (deck.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    if (deck.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % deck.length);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
    setIsExpanded(false);
  };

  const handleCardSelect = (index) => {
    setActiveIndex(index);
    setIsExpanded(true);
  };

  const handleCloseSpotlight = () => {
    setIsExpanded(false);
  };

  useEffect(() => {
    if (!isExpanded) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      } else if (event.key === "ArrowLeft" && deck.length > 1) {
        setActiveIndex((prev) => (prev - 1 + deck.length) % deck.length);
      } else if (event.key === "ArrowRight" && deck.length > 1) {
        setActiveIndex((prev) => (prev + 1) % deck.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpanded, deck.length]);

  const activeCertificateLink =
    activeCert?.verificationUrl || activeCert?.filePath || null;

  const progressPercent =
    deck.length > 1 ? ((safeIndex + 1) / deck.length) * 100 : 100;

  return (
    <div className="cert-deck-shell">
      {/* Compact Category Filter Bar + Live Deck Counter */}
      <div className="cert-deck-topbar">
        <div
          className="cert-deck-filters"
          role="group"
          aria-label="Filter certification deck by category"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`cert-deck-filter-btn ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(category)}
              >
                {isActive &&
                  (shouldReduceMotion ? (
                    <span className="cert-deck-filter-bg" aria-hidden="true" />
                  ) : (
                    <motion.span
                      layoutId="certDeckFilterActiveBg"
                      className="cert-deck-filter-bg"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                    />
                  ))}
                <span className="cert-deck-filter-text">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="cert-deck-counter-wrap" aria-live="polite">
          <span className="cert-deck-counter">
            {deck.length > 0 ? formatCounter(safeIndex, deck.length) : "00 / 00"}
          </span>
        </div>
      </div>

      {/* Interactive Overlapping / Fanned Playing-Card Deck */}
      {deck.length > 0 ? (
        <>
          <div
            className={`cert-deck-stage ${isExpanded ? "is-dimmed" : ""}`}
            aria-label="Interactive certification card deck"
          >
            <div className="cert-deck-aura" aria-hidden="true" />

            <div className="cert-deck-fan">
              {visibleCards.map(({ cert, index, offset }) => {
                const absOffset = Math.abs(offset);
                const isCenter = offset === 0;
                const isLifted = isExpanded && isCenter;
                const cardNum = String(index + 1).padStart(2, "0");

                const targetX = offset * layoutConfig.xStep;
                const targetY =
                  absOffset * absOffset * layoutConfig.arcDrop +
                  (isCenter ? -10 : 6);
                const targetRotate = offset * layoutConfig.angleStep;
                const targetScale = Math.max(
                  0.78,
                  1 - absOffset * layoutConfig.scaleStep
                );
                const zIndex = 20 - absOffset * 3;

                return (
                  <motion.button
                    key={cert.id}
                    type="button"
                    className={`deck-card deck-card--${cert.variant || "amethyst"} ${
                      isCenter ? "is-center" : ""
                    }`}
                    style={{ zIndex }}
                    onClick={() => handleCardSelect(index)}
                    aria-label={`Select certificate ${cardNum}: ${cert.title}`}
                    drag={
                      !shouldReduceMotion &&
                      viewportTier === "mobile" &&
                      isCenter &&
                      !isExpanded
                        ? "x"
                        : false
                    }
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.22}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -45) {
                        goNext();
                      } else if (info.offset.x > 45) {
                        goPrev();
                      }
                    }}
                    initial={false}
                    animate={{
                      x: targetX,
                      y: isLifted ? targetY - 44 : targetY,
                      rotate: isLifted ? 0 : targetRotate,
                      scale: isLifted ? 0.96 : targetScale,
                      opacity: isLifted
                        ? 0
                        : Math.max(0.58, 1 - absOffset * 0.13),
                    }}
                    whileHover={
                      shouldReduceMotion || isExpanded
                        ? undefined
                        : {
                            y: targetY - 18,
                            scale: targetScale + 0.03,
                            transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                          }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : {
                            type: "spring",
                            stiffness: 260,
                            damping: 26,
                            mass: 0.85,
                          }
                    }
                  >
                    <span className="deck-card-rim" aria-hidden="true" />
                    <span className="deck-card-inner-frame" aria-hidden="true" />

                    {/* Top playing-card corner index */}
                    <div className="deck-card-top">
                      <span className="deck-card-index">
                        <span className="deck-card-num">{cardNum}</span>
                        <CategoryIcon
                          category={cert.category}
                          size={13}
                          strokeWidth={1.7}
                        />
                      </span>
                      {cert.year && (
                        <span className="deck-card-year">{cert.year}</span>
                      )}
                    </div>

                    {/* Center visual identity */}
                    <div className="deck-card-visual">
                      <CertificatePreviewMedia cert={cert} />
                    </div>

                    {/* Compact card title & issuer */}
                    <div className="deck-card-info">
                      <span className="deck-card-cat">{cert.category}</span>
                      <h3 className="deck-card-title">{cert.title}</h3>
                      <p className="deck-card-issuer">{cert.issuer}</p>
                    </div>

                    {/* Subtle inverted corner numeral */}
                    <span className="deck-card-corner-bottom" aria-hidden="true">
                      {cardNum}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Deck Navigation Controls & Progress Bar */}
          <div className="cert-deck-controls">
            <div className="cert-deck-nav-row">
              <button
                type="button"
                className="cert-deck-nav-btn"
                onClick={goPrev}
                disabled={deck.length <= 1}
                aria-label="Previous certificate"
              >
                <ChevronLeft size={18} />
                <span>Prev</span>
              </button>

              <button
                type="button"
                className="cert-deck-inspect-btn"
                onClick={() => setIsExpanded(true)}
              >
                <span>Open Selected Card</span>
                <span className="cert-deck-inspect-sep" aria-hidden="true">
                  ·
                </span>
                <span className="cert-deck-inspect-num">
                  {formatCounter(safeIndex, deck.length)}
                </span>
              </button>

              <button
                type="button"
                className="cert-deck-nav-btn"
                onClick={goNext}
                disabled={deck.length <= 1}
                aria-label="Next certificate"
              >
                <span>Next</span>
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="cert-deck-progress-row">
              <div className="cert-deck-track" aria-hidden="true">
                <div
                  className="cert-deck-track-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="cert-deck-hint">
                {viewportTier === "mobile"
                  ? "Swipe stack or tap a card to reveal details"
                  : "Click any card in the deck to lift and inspect"}
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="cert-deck-empty">
          <p>No certificates added in {activeCategory} yet.</p>
          <button
            type="button"
            className="cert-deck-reset-btn"
            onClick={() => handleCategoryChange("All")}
          >
            Show Full Deck
          </button>
        </div>
      )}

      {/* Foreground Selected Card Spotlight Overlay (Portaled to document.body) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isExpanded && activeCert && (
              <motion.div
                className="cert-spotlight-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.22 }}
                onClick={handleCloseSpotlight}
              >
                <motion.div
                  key={activeCert.id}
                  className={`cert-spotlight-card cert-spotlight-card--${
                    activeCert.variant || "amethyst"
                  }`}
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${activeCert.title} certificate details`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 42, scale: 0.9, rotate: -1.5 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 34, scale: 0.92, rotate: 1 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 300, damping: 28 }
                  }
                  onClick={(event) => event.stopPropagation()}
                >
                  <span className="cert-spotlight-rim" aria-hidden="true" />

                  {/* Top Bar: Card Counter + Close Button */}
                  <div className="cert-spotlight-header">
                    <div className="cert-spotlight-meta">
                      <span className="cert-spotlight-counter">
                        {formatCounter(safeIndex, deck.length)}
                      </span>
                      <span className="cert-spotlight-sep" aria-hidden="true">
                        ·
                      </span>
                      <span className="cert-spotlight-cat">{activeCert.category}</span>
                      {activeCert.year && (
                        <>
                          <span className="cert-spotlight-sep" aria-hidden="true">
                            ·
                          </span>
                          <span className="cert-spotlight-year">{activeCert.year}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      className="cert-spotlight-close"
                      onClick={handleCloseSpotlight}
                      aria-label="Return card to deck"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Main Lifted Card Body */}
                  <div className="cert-spotlight-content">
                    <div className="cert-spotlight-preview">
                      <CertificatePreviewMedia cert={activeCert} large />
                    </div>

                    <div className="cert-spotlight-details">
                      <span className="cert-spotlight-kicker">
                        {activeCert.category}
                      </span>

                      <h3 className="cert-spotlight-title">{activeCert.title}</h3>

                      <dl className="cert-spotlight-facts">
                        <div className="cert-spotlight-fact">
                          <dt>Issuing Organization</dt>
                          <dd>{activeCert.issuer}</dd>
                        </div>
                        {activeCert.year && (
                          <div className="cert-spotlight-fact">
                            <dt>Year</dt>
                            <dd>{activeCert.year}</dd>
                          </div>
                        )}
                        <div className="cert-spotlight-fact">
                          <dt>Category</dt>
                          <dd>{activeCert.category}</dd>
                        </div>
                      </dl>

                      <div className="cert-spotlight-action-area">
                        {activeCertificateLink ? (
                          <a
                            href={activeCertificateLink}
                            target="_blank"
                            rel="noreferrer"
                            className="cert-spotlight-cta"
                          >
                            <span>View Certificate</span>
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        ) : activeCert.isPlaceholder ? (
                          <>
                            <button
                              type="button"
                              className="cert-spotlight-cta is-placeholder"
                              disabled
                              title="Add verificationUrl or filePath in src/data/certifications.js"
                            >
                              <span>View Certificate</span>
                              <ExternalLink size={15} aria-hidden="true" />
                            </button>
                            <p className="cert-spotlight-note">
                              Placeholder card — add <code>filePath</code> or{" "}
                              <code>verificationUrl</code> in{" "}
                              <code>src/data/certifications.js</code>
                            </p>
                          </>
                        ) : (
                          <p className="cert-spotlight-note">
                            Issued by {activeCert.issuer}.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Foreground Next / Previous Controls */}
                  <div className="cert-spotlight-footer">
                    <button
                      type="button"
                      className="cert-spotlight-nav-btn"
                      onClick={goPrev}
                      disabled={deck.length <= 1}
                      aria-label="Previous certificate"
                    >
                      <ChevronLeft size={16} />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      className="cert-spotlight-return-btn"
                      onClick={handleCloseSpotlight}
                    >
                      Return to Deck
                    </button>

                    <button
                      type="button"
                      className="cert-spotlight-nav-btn"
                      onClick={goNext}
                      disabled={deck.length <= 1}
                      aria-label="Next certificate"
                    >
                      <span>Next</span>
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
