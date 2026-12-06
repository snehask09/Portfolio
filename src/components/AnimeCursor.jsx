import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import "./AnimeCursor.css";

const TRAIL_POOL_SIZE = 12;
const BURST_POOL_SIZE = 6;
const AKIRA_SPARK_POOL_SIZE = 4;

const TRAIL_DISTANCE_SQ = 36 * 36;
const TRAIL_INTERVAL_MS = 68;

const TRAIL_COLORS = ["#d8b4f8", "#f3b8d9", "#e9ddff", "#d4b4e6"];
const BURST_COLORS = ["#f6e7ff", "#f3b8d9", "#d8b4f8"];

const TEXT_INPUT_SELECTOR =
  'input, textarea, select, [contenteditable="true"]';
const AKIRA_LAUNCHER_SELECTOR = ".akira-launcher";
const SKILL_CHIP_SELECTOR =
  ".constellation-skill-card, .constellation-sat-node, .constellation-node, .constellation-tab, .constellation-core, .skill-tab, .skill-chip";
const BUTTON_LIKE_LINK_SELECTOR =
  "a.primary-btn, a.secondary-btn, a.site-nav-cta, a.ed-source-btn, a.cert-spotlight-cta, a.cert-modal-link, a.contact-btn";
const CARD_TRIGGER_EXCLUSION =
  ":not(.deck-card):not(.ed-stage):not(.ed-title-trigger)";
const BUTTON_SELECTOR = `button${CARD_TRIGGER_EXCLUSION}, [role="button"], ${BUTTON_LIKE_LINK_SELECTOR}`;
const LINK_SELECTOR = "a[href]";
const CARD_SELECTOR =
  ".project-card, .ed-plate, .deck-card, .journey-card";

export default function AnimeCursor() {
  const starRef = useRef(null);
  const haloRef = useRef(null);
  const trailRefs = useRef([]);
  const burstRefs = useRef([]);
  const akiraSparkRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const finePointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let active = false;
    let rafId = 0;
    let lastFrameTime = 0;

    let visible = false;
    let isPressed = false;
    let hoverMode = "default";

    let pointerX = -100;
    let pointerY = -100;
    let starX = -100;
    let starY = -100;
    let haloX = -100;
    let haloY = -100;

    let lastStarRenderedX = -999;
    let lastStarRenderedY = -999;
    let lastHaloRenderedX = -999;
    let lastHaloRenderedY = -999;

    let lastTrailX = -100;
    let lastTrailY = -100;
    let lastTrailTime = 0;
    let trailIndex = 0;

    const syncDataset = () => {
      const starEl = starRef.current;
      const haloEl = haloRef.current;
      if (!starEl || !haloEl) return;

      starEl.dataset.mode = hoverMode;
      haloEl.dataset.mode = hoverMode;
      starEl.dataset.pressed = isPressed ? "true" : "false";
      haloEl.dataset.pressed = isPressed ? "true" : "false";
      starEl.dataset.visible = visible ? "true" : "false";
      haloEl.dataset.visible = visible ? "true" : "false";
    };

    const resetParticle = (el) => {
      if (!el) return;
      el.classList.remove("is-active");
    };

    const spawnTrailSparkle = (x, y) => {
      const el = trailRefs.current[trailIndex];
      trailIndex = (trailIndex + 1) % TRAIL_POOL_SIZE;
      if (!el) return;

      const offsetX = (Math.random() - 0.5) * 14;
      const offsetY = (Math.random() - 0.5) * 14;
      const driftX = (Math.random() - 0.5) * 12;
      const driftY = 6 + Math.random() * 10;
      const sizeScale = 0.62 + Math.random() * 0.52;
      const color =
        TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)];

      el.style.setProperty("--sx", `${(x + offsetX).toFixed(1)}px`);
      el.style.setProperty("--sy", `${(y + offsetY).toFixed(1)}px`);
      el.style.setProperty("--tx", `${driftX.toFixed(1)}px`);
      el.style.setProperty("--ty", `${driftY.toFixed(1)}px`);
      el.style.setProperty("--scale", sizeScale.toFixed(2));
      el.style.setProperty("--spark-color", color);

      el.classList.remove("is-active");
      void el.offsetWidth;
      el.classList.add("is-active");
    };

    const spawnClickBurst = (x, y) => {
      for (let i = 0; i < BURST_POOL_SIZE; i += 1) {
        const el = burstRefs.current[i];
        if (!el) continue;

        const baseAngle = (Math.PI * 2 * i) / BURST_POOL_SIZE;
        const angle = baseAngle + (Math.random() - 0.5) * 0.32;
        const distance = 18 + Math.random() * 15;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const scale = 0.68 + Math.random() * 0.4;
        const color = BURST_COLORS[i % BURST_COLORS.length];

        el.style.setProperty("--bx", `${x.toFixed(1)}px`);
        el.style.setProperty("--by", `${y.toFixed(1)}px`);
        el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
        el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
        el.style.setProperty("--bscale", scale.toFixed(2));
        el.style.setProperty("--burst-color", color);

        el.classList.remove("is-active");
        void el.offsetWidth;
        el.classList.add("is-active");
      }
    };

    const spawnAkiraReaction = (x, y) => {
      for (let i = 0; i < AKIRA_SPARK_POOL_SIZE; i += 1) {
        const el = akiraSparkRefs.current[i];
        if (!el) continue;

        const angle = (Math.PI * 2 * i) / AKIRA_SPARK_POOL_SIZE + 0.4;
        const distance = 14 + Math.random() * 10;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 4;

        el.style.setProperty("--ax", `${x.toFixed(1)}px`);
        el.style.setProperty("--ay", `${y.toFixed(1)}px`);
        el.style.setProperty("--adx", `${dx.toFixed(1)}px`);
        el.style.setProperty("--ady", `${dy.toFixed(1)}px`);

        el.classList.remove("is-active");
        void el.offsetWidth;
        el.classList.add("is-active");
      }
    };

    const resolveHoverMode = (target) => {
      if (!(target instanceof Element)) return "default";
      if (target.closest(TEXT_INPUT_SELECTOR)) return "text";
      if (target.closest(AKIRA_LAUNCHER_SELECTOR)) return "akira";
      if (target.closest(SKILL_CHIP_SELECTOR)) return "skill";
      if (target.closest(BUTTON_SELECTOR)) return "button";
      if (target.closest(LINK_SELECTOR)) return "link";
      if (target.closest(CARD_SELECTOR)) return "card";
      return "default";
    };

    const handlePointerMove = (event) => {
      if (
        event.pointerType &&
        event.pointerType !== "mouse" &&
        event.pointerType !== "pen"
      ) {
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!visible) {
        visible = true;
        starX = pointerX;
        starY = pointerY;
        haloX = pointerX;
        haloY = pointerY;
        lastTrailX = pointerX;
        lastTrailY = pointerY;
      }

      const nextMode = resolveHoverMode(event.target);
      if (nextMode !== hoverMode) {
        const enteringAkira = nextMode === "akira" && hoverMode !== "akira";
        hoverMode = nextMode;
        if (enteringAkira) {
          spawnAkiraReaction(pointerX, pointerY);
        }
      }

      syncDataset();

      if (hoverMode !== "text") {
        const now = performance.now();
        const dx = pointerX - lastTrailX;
        const dy = pointerY - lastTrailY;
        if (
          dx * dx + dy * dy >= TRAIL_DISTANCE_SQ &&
          now - lastTrailTime >= TRAIL_INTERVAL_MS
        ) {
          lastTrailX = pointerX;
          lastTrailY = pointerY;
          lastTrailTime = now;
          spawnTrailSparkle(pointerX, pointerY);
        }
      }
    };

    const handlePointerDown = (event) => {
      if (
        event.pointerType &&
        event.pointerType !== "mouse" &&
        event.pointerType !== "pen"
      ) {
        return;
      }

      isPressed = true;
      syncDataset();

      if (hoverMode !== "text") {
        spawnClickBurst(event.clientX, event.clientY);
      }
    };

    const handlePointerUp = () => {
      if (!isPressed) return;
      isPressed = false;
      syncDataset();
    };

    const handlePointerLeave = () => {
      visible = false;
      isPressed = false;
      hoverMode = "default";
      syncDataset();
    };

    const renderLoop = (now) => {
      if (!active) return;

      const dt = lastFrameTime
        ? Math.min((now - lastFrameTime) / 1000, 0.05)
        : 0.016;
      lastFrameTime = now;

      // Crisp near-instant star tracking + soft trailing circular glow
      const starEase = 1 - Math.exp(-36 * dt);
      const haloEase = 1 - Math.exp(-11 * dt);

      starX += (pointerX - starX) * starEase;
      starY += (pointerY - starY) * starEase;
      haloX += (pointerX - haloX) * haloEase;
      haloY += (pointerY - haloY) * haloEase;

      if (
        starRef.current &&
        (Math.abs(starX - lastStarRenderedX) > 0.04 ||
          Math.abs(starY - lastStarRenderedY) > 0.04)
      ) {
        lastStarRenderedX = starX;
        lastStarRenderedY = starY;
        starRef.current.style.transform = `translate3d(${starX.toFixed(
          2
        )}px, ${starY.toFixed(2)}px, 0)`;
      }

      if (
        haloRef.current &&
        (Math.abs(haloX - lastHaloRenderedX) > 0.04 ||
          Math.abs(haloY - lastHaloRenderedY) > 0.04)
      ) {
        lastHaloRenderedX = haloX;
        lastHaloRenderedY = haloY;
        haloRef.current.style.transform = `translate3d(${haloX.toFixed(
          2
        )}px, ${haloY.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(renderLoop);
    };

    const enable = () => {
      if (active) return;
      active = true;
      lastFrameTime = 0;
      document.documentElement.classList.add("has-anime-cursor");
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
        capture: true,
      });
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true,
        capture: true,
      });
      window.addEventListener("pointerup", handlePointerUp, {
        passive: true,
        capture: true,
      });
      document.addEventListener("mouseleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const disable = () => {
      if (!active) return;
      active = false;
      visible = false;
      isPressed = false;
      hoverMode = "default";
      syncDataset();
      trailRefs.current.forEach(resetParticle);
      burstRefs.current.forEach(resetParticle);
      akiraSparkRefs.current.forEach(resetParticle);
      document.documentElement.classList.remove("has-anime-cursor");
      window.removeEventListener("pointermove", handlePointerMove, true);
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointerup", handlePointerUp, true);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const syncEligibility = () => {
      if (finePointerQuery.matches && !reducedMotionQuery.matches) {
        enable();
      } else {
        disable();
      }
    };

    syncEligibility();
    finePointerQuery.addEventListener("change", syncEligibility);
    reducedMotionQuery.addEventListener("change", syncEligibility);

    return () => {
      finePointerQuery.removeEventListener("change", syncEligibility);
      reducedMotionQuery.removeEventListener("change", syncEligibility);
      disable();
    };
  }, []);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="anime-cursor-layer" aria-hidden="true">
      {/* Delayed Trailing Circular Glow */}
      <div
        ref={haloRef}
        className="anime-cursor-halo"
        data-visible="false"
        data-mode="default"
        data-pressed="false"
      >
        <span className="anime-cursor-halo-ring" />
      </div>

      {/* Main Four-Point Star Companion + Contextual Glints */}
      <div
        ref={starRef}
        className="anime-cursor-star"
        data-visible="false"
        data-mode="default"
        data-pressed="false"
      >
        <span className="anime-cursor-star-aura" />

        <svg
          className="anime-cursor-star-svg"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
        >
          <path
            d="M12 1.6L14.3 9.7L22.4 12L14.3 14.3L12 22.4L9.7 14.3L1.6 12L9.7 9.7L12 1.6Z"
            fill="currentColor"
            stroke="rgba(28, 15, 44, 0.72)"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.5" fill="#ffffff" />
        </svg>

        {/* Directional Sparkle Accent for Link Hover */}
        <svg
          className="anime-cursor-link-sparkle"
          viewBox="0 0 18 18"
          width="14"
          height="14"
          fill="none"
        >
          <path
            d="M4.5 13.5L13.5 4.5M13.5 4.5H7.2M13.5 4.5V10.8"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 1.5L15.1 3.3L16.9 3.9L15.1 4.5L14.5 6.3L13.9 4.5L12.1 3.9L13.9 3.3L14.5 1.5Z"
            fill="#f7e3f5"
          />
        </svg>

        {/* Special Companion Twinkles for Akira Launcher Hover */}
        <span className="anime-cursor-akira-glint anime-cursor-akira-glint--a">
          ✦
        </span>
        <span className="anime-cursor-akira-glint anime-cursor-akira-glint--b">
          ✧
        </span>
      </div>

      {/* Sparse Stardust Trail Pool */}
      {Array.from({ length: TRAIL_POOL_SIZE }).map((_, index) => (
        <span
          key={`trail-${index}`}
          ref={(node) => {
            trailRefs.current[index] = node;
          }}
          className={`anime-cursor-sparkle ${
            index % 3 === 0 ? "anime-cursor-sparkle--dot" : ""
          }`}
          onAnimationEnd={(event) =>
            event.currentTarget.classList.remove("is-active")
          }
        >
          {index % 3 === 0 ? "•" : "✦"}
        </span>
      ))}

      {/* Click Sparkle Burst Pool */}
      {Array.from({ length: BURST_POOL_SIZE }).map((_, index) => (
        <span
          key={`burst-${index}`}
          ref={(node) => {
            burstRefs.current[index] = node;
          }}
          className="anime-cursor-burst"
          onAnimationEnd={(event) =>
            event.currentTarget.classList.remove("is-active")
          }
        >
          {index % 2 === 0 ? "✦" : "✧"}
        </span>
      ))}

      {/* Special Akira Launcher Sparkle Reaction Pool */}
      {Array.from({ length: AKIRA_SPARK_POOL_SIZE }).map((_, index) => (
        <span
          key={`akira-${index}`}
          ref={(node) => {
            akiraSparkRefs.current[index] = node;
          }}
          className="anime-cursor-akira-burst"
          onAnimationEnd={(event) =>
            event.currentTarget.classList.remove("is-active")
          }
        >
          ✦
        </span>
      ))}
    </div>,
    document.body
  );
}
