import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  RotateCcw,
} from "lucide-react";
import "./ContactConstellation.css";

const API_URL = import.meta.env.VITE_API_URL || "";
const EMAIL_ADDRESS = "snehask0905@gmail.com";
const LOCATION = "Bengaluru, India";
const GITHUB_URL = "https://github.com/snehask09";
const LINKEDIN_URL = "https://www.linkedin.com/in/sneha-khatawakar-7b0a1b1b6/";

const AMBIENT_STARS = [
  { x: 6, y: 14, size: 2.2, delay: "0s" },
  { x: 18, y: 78, size: 1.8, delay: "1.4s" },
  { x: 34, y: 10, size: 1.6, delay: "2.1s" },
  { x: 47, y: 88, size: 2.0, delay: "0.7s" },
  { x: 66, y: 12, size: 1.7, delay: "1.9s" },
  { x: 88, y: 20, size: 2.3, delay: "0.4s" },
  { x: 94, y: 66, size: 1.8, delay: "2.5s" },
  { x: 76, y: 90, size: 1.5, delay: "1.1s" },
];

function GitHubMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function validateFields(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = "Please share your name.";
  } else if (trimmedName.length < 2) {
    errors.name = "Name should be at least 2 characters.";
  } else if (trimmedName.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (
    trimmedEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)
  ) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedSubject.length > 160) {
    errors.subject = "Subject must be 160 characters or fewer.";
  }

  if (!trimmedMessage) {
    errors.message = "Please write a short message.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please include at least 10 characters so I have context.";
  } else if (trimmedMessage.length > 3000) {
    errors.message = "Message must be 3000 characters or fewer.";
  }

  return errors;
}

export default function ContactConstellation() {
  const shouldReduceMotion = useReducedMotion();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentConfirmation, setSentConfirmation] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isSubmittingRef = useRef(false);
  const formStartedAtRef = useRef(0);

  useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const handleFieldChange = (field) => (event) => {
    const nextValue = event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: nextValue }));
    if (submitError) {
      setSubmitError("");
    }
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback: open mailto if clipboard access is unavailable
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmittingRef.current) return;

    const validationErrors = validateFields(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError("");
      return;
    }

    const cleanName = formValues.name.trim();
    const cleanEmail = formValues.email.trim();
    const cleanSubject = formValues.subject.trim();
    const cleanMessage = formValues.message.trim();

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});
    setSubmitError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          website: formValues.website,
          startedAt: formStartedAtRef.current,
        }),
      });

      const rawText = await response.text();
      let data = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText);
        } catch {
          data = {};
        }
      }

      if (!response.ok || data.ok !== true) {
        if (data.fieldErrors && typeof data.fieldErrors === "object") {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          typeof data.error === "string" && data.error
            ? data.error
            : "Unable to send your message right now. Please try again shortly."
        );
        return;
      }

      setSentConfirmation({
        name: cleanName,
        subject: cleanSubject || `Portfolio enquiry from ${cleanName}`,
      });
    } catch {
      setSubmitError(
        "Network error while sending your message. Please check your connection and try again."
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSentConfirmation(null);
    setFormValues({
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    });
    setErrors({});
    setSubmitError("");
    formStartedAtRef.current = Date.now();
  };

  return (
    <div className="starlight-contact">
      {/* Subtle celestial starfield backdrop inside the section */}
      <div className="starlight-ambient" aria-hidden="true">
        {AMBIENT_STARS.map((star, index) => (
          <span
            key={index}
            className="starlight-mote"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        className="starlight-grid"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* LEFT COLUMN: FINAL CHAPTER INVITATION & SIGNAL CHANNELS */}
        <div className="starlight-intro">
          <div className="starlight-heading-block">
            <span className="section-number">
              05 — FINAL CHAPTER · LET&apos;S CONNECT
            </span>

            <h2>
              Let&apos;s connect <em>beyond the stars.</em>
            </h2>

            <p className="starlight-lead">
              Whether you have an internship or project opportunity, a creative
              collaboration in mind, or simply want to exchange ideas about code
              and design, I&apos;d love to hear from you.
            </p>
          </div>

          {/* Subtle Celestial Constellation Ornament */}
          <div className="starlight-emblem" aria-hidden="true">
            <svg viewBox="0 0 280 46" fill="none" className="starlight-emblem-svg">
              <defs>
                <linearGradient id="starlightArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4b4e6" stopOpacity="0.1" />
                  <stop offset="45%" stopColor="#d4b4e6" stopOpacity="0.55" />
                  <stop offset="80%" stopColor="#e5b5c9" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#e5b5c9" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                d="M4 32 Q 72 6, 142 23 T 276 18"
                stroke="url(#starlightArc)"
                strokeWidth="1"
              />
              <circle cx="52" cy="19" r="2.2" fill="#d4b4e6" opacity="0.85" />
              <circle cx="142" cy="23" r="3" fill="#e5b5c9" opacity="0.95" />
              <circle cx="218" cy="25" r="2" fill="#d4b4e6" opacity="0.7" />
              <circle
                cx="142"
                cy="23"
                r="8"
                stroke="#e5b5c9"
                strokeOpacity="0.28"
                strokeWidth="0.9"
              />
            </svg>
          </div>

          {/* Interactive Contact & Social Channels */}
          <div className="starlight-channels" aria-label="Direct contact links">
            <div className="starlight-channel-row">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="starlight-channel-card starlight-channel-primary"
              >
                <span className="starlight-channel-icon">
                  <Mail size={18} strokeWidth={1.7} />
                </span>
                <span className="starlight-channel-meta">
                  <span className="starlight-channel-label">Direct Email</span>
                  <strong>{EMAIL_ADDRESS}</strong>
                </span>
                <span className="starlight-channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>

              <button
                type="button"
                className={`starlight-copy-btn ${copiedEmail ? "is-copied" : ""}`}
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={copiedEmail ? "Copied to clipboard" : "Copy email address"}
              >
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedEmail ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="starlight-social-pair">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="starlight-channel-card"
              >
                <span className="starlight-channel-icon">
                  <LinkedInMark />
                </span>
                <span className="starlight-channel-meta">
                  <span className="starlight-channel-label">LinkedIn</span>
                  <strong>Sneha Khatawakar</strong>
                </span>
                <span className="starlight-channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="starlight-channel-card"
              >
                <span className="starlight-channel-icon">
                  <GitHubMark />
                </span>
                <span className="starlight-channel-meta">
                  <span className="starlight-channel-label">GitHub</span>
                  <strong>@snehask09</strong>
                </span>
                <span className="starlight-channel-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </a>
            </div>

            <div className="starlight-channel-card" aria-label="Location">
              <span className="starlight-channel-icon">
                <MapPin size={18} strokeWidth={1.7} />
              </span>
              <span className="starlight-channel-meta">
                <span className="starlight-channel-label">Location</span>
                <strong>{LOCATION}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: HOLOGRAPHIC DARK-GLASS MESSAGE PANEL */}
        <div className="starlight-panel">
          <div className="starlight-panel-glow" aria-hidden="true" />

          <div className="starlight-panel-header">
            <span className="starlight-panel-kicker">
              <span className="starlight-kicker-star" aria-hidden="true">
                ✦
              </span>
              LET&apos;S CONNECT
            </span>
            <h3>Have an idea? Let&apos;s make it happen.</h3>
            <p>
              I&apos;m always excited to turn creative thoughts into meaningful
              digital experiences.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {sentConfirmation ? (
              <motion.div
                key="sent-confirmation"
                className="starlight-handoff"
                role="status"
                aria-live="polite"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="starlight-handoff-badge" aria-hidden="true">
                  <CheckCircle2 size={22} strokeWidth={1.7} />
                </div>

                <h4>Message sent</h4>
                <p>
                  Thank you, <strong>{sentConfirmation.name}</strong>. Your
                  message has been delivered to{" "}
                  <span className="starlight-inline-email">{EMAIL_ADDRESS}</span>.
                  I&apos;ll get back to you soon.
                </p>

                <div className="starlight-handoff-summary">
                  <span>SUBJECT</span>
                  <strong>{sentConfirmation.subject}</strong>
                </div>

                <div className="starlight-handoff-actions">
                  <button
                    type="button"
                    className="starlight-secondary-btn"
                    onClick={handleResetForm}
                  >
                    <RotateCcw size={15} />
                    <span>Write Another Note</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="contact-form"
                className="starlight-form"
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                noValidate
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {/* Honeypot anti-spam trap (hidden from real visitors) */}
                <div className="starlight-honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formValues.website}
                    onChange={handleFieldChange("website")}
                  />
                </div>

                <div className="starlight-field-row">
                  <div className="starlight-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      maxLength={100}
                      value={formValues.name}
                      onChange={handleFieldChange("name")}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      required
                    />
                    {errors.name && (
                      <span
                        id="contact-name-error"
                        className="starlight-error"
                        role="alert"
                      >
                        <AlertCircle size={13} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="starlight-field">
                    <label htmlFor="contact-email">Your Email</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      maxLength={254}
                      value={formValues.email}
                      onChange={handleFieldChange("email")}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      required
                    />
                    {errors.email && (
                      <span
                        id="contact-email-error"
                        className="starlight-error"
                        role="alert"
                      >
                        <AlertCircle size={13} />
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="starlight-field">
                  <label htmlFor="contact-subject">
                    Subject <span className="starlight-optional">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Collaboration, opportunity, or a quick hello"
                    maxLength={160}
                    value={formValues.subject}
                    onChange={handleFieldChange("subject")}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                  />
                  {errors.subject && (
                    <span
                      id="contact-subject-error"
                      className="starlight-error"
                      role="alert"
                    >
                      <AlertCircle size={13} />
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="starlight-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me what's on your mind..."
                    maxLength={3000}
                    value={formValues.message}
                    onChange={handleFieldChange("message")}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    required
                  />
                  {errors.message && (
                    <span
                      id="contact-message-error"
                      className="starlight-error"
                      role="alert"
                    >
                      <AlertCircle size={13} />
                      {errors.message}
                    </span>
                  )}
                </div>

                {submitError && (
                  <div className="starlight-submit-alert" role="alert">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="starlight-form-footer">
                  <motion.button
                    type="submit"
                    className="starlight-submit-btn"
                    disabled={isSubmitting}
                    whileTap={
                      shouldReduceMotion || isSubmitting
                        ? undefined
                        : { scale: 0.985 }
                    }
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          size={17}
                          className="starlight-spinner"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Let&apos;s Talk</span>
                        <span className="starlight-submit-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </>
                    )}
                  </motion.button>

                  <span className="starlight-form-hint">
                    <span className="starlight-hint-star" aria-hidden="true">
                      ✦
                    </span>{" "}
                    Every great connection starts with a conversation.
                  </span>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="contact-footer starlight-chapter-footer">
        <p>Designed &amp; built with care.</p>
        <p>© 2026 — Personal Portfolio</p>
      </div>
    </div>
  );
}
