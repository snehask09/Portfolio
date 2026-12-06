import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  RotateCcw,
  Send,
  Sparkles,
} from "lucide-react";
import "./ContactSection.css";

const CONTACT_EMAIL = "snehask0905@gmail.com";
const GITHUB_URL = "https://github.com/snehask09";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/sneha-khatawakar-7b0a1b1b6/";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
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
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const STAR_POINTS = [
  { cx: 14, cy: 22, r: 1.4, delay: "0s" },
  { cx: 48, cy: 10, r: 1.8, delay: "0.9s" },
  { cx: 92, cy: 26, r: 1.2, delay: "1.6s" },
  { cx: 144, cy: 14, r: 2.1, delay: "0.4s" },
  { cx: 196, cy: 28, r: 1.4, delay: "1.2s" },
  { cx: 248, cy: 12, r: 1.7, delay: "2.1s" },
  { cx: 292, cy: 24, r: 1.3, delay: "0.7s" },
];

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const trimmedName = formValues.name.trim();
    const trimmedEmail = formValues.email.trim();
    const trimmedMessage = formValues.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = "Please share a short message (at least 10 characters).";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const name = formValues.name.trim();
    const email = formValues.email.trim();
    const subjectLine =
      formValues.subject.trim() || `Portfolio enquiry from ${name}`;
    const message = formValues.message.trim();

    const encodedSubject = encodeURIComponent(subjectLine);
    const encodedBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`;

    setSubmittedDraft({
      name,
      subject: subjectLine,
      mailtoUrl,
    });

    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = CONTACT_EMAIL;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleReset = () => {
    setSubmittedDraft(null);
    setFormValues({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setErrors({});
  };

  return (
    <section id="contact" className="contact-section contact-epilogue">
      {/* Subtle celestial backdrop accents */}
      <div className="contact-celestial-aura" aria-hidden="true" />

      <div className="contact-epilogue-inner">
        <div className="contact-grid">
          {/* LEFT COLUMN: FINAL CHAPTER INVITATION & LINKS */}
          <motion.div
            className="contact-story"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-number contact-kicker">
              <span className="contact-kicker-star" aria-hidden="true">
                ✦
              </span>
              05 — LET&apos;S CONNECT
            </span>

            <h2 className="contact-heading">
              Let&apos;s connect <em>beyond the stars.</em>
            </h2>

            <p className="contact-lead">
              Whether you have an internship opportunity, a full-stack or AI
              project collaboration, a creative design idea, or simply want to
              say hello—my inbox is always open.
            </p>

            {/* Subtle anime starlight arc decoration */}
            <div className="contact-constellation-line" aria-hidden="true">
              <svg viewBox="0 0 310 38" fill="none">
                <defs>
                  <linearGradient
                    id="contactStarArc"
                    x1="0%"
                    y1="50%"
                    x2="100%"
                    y2="50%"
                  >
                    <stop offset="0%" stopColor="rgba(212, 180, 230, 0.08)" />
                    <stop offset="35%" stopColor="rgba(212, 180, 230, 0.55)" />
                    <stop offset="70%" stopColor="rgba(229, 181, 201, 0.5)" />
                    <stop offset="100%" stopColor="rgba(212, 180, 230, 0.06)" />
                  </linearGradient>
                </defs>
                <path
                  d="M 14 22 Q 80 4, 144 14 T 292 24"
                  stroke="url(#contactStarArc)"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                {STAR_POINTS.map((star, index) => (
                  <circle
                    key={index}
                    cx={star.cx}
                    cy={star.cy}
                    r={star.r}
                    className="contact-twinkle-dot"
                    style={{ animationDelay: star.delay }}
                  />
                ))}
              </svg>
            </div>

            {/* Interactive contact & social channels */}
            <div className="contact-channels" aria-label="Direct contact links">
              <div className="contact-channel-row">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-channel-card contact-channel-primary"
                >
                  <span className="contact-channel-icon">
                    <Mail size={18} strokeWidth={1.75} />
                  </span>
                  <span className="contact-channel-text">
                    <span className="contact-channel-label">DIRECT EMAIL</span>
                    <strong>{CONTACT_EMAIL}</strong>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>

                <button
                  type="button"
                  className={`contact-copy-btn ${copiedEmail ? "is-copied" : ""}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title={copiedEmail ? "Copied to clipboard" : "Copy email address"}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-social-pair">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-card"
                >
                  <span className="contact-channel-icon">
                    <LinkedInMark />
                  </span>
                  <span className="contact-channel-text">
                    <span className="contact-channel-label">NETWORK</span>
                    <strong>LinkedIn</strong>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-channel-card"
                >
                  <span className="contact-channel-icon">
                    <GitHubMark />
                  </span>
                  <span className="contact-channel-text">
                    <span className="contact-channel-label">CODE &amp; BUILDS</span>
                    <strong>GitHub</strong>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: HOLOGRAPHIC GLASS MESSAGE PANEL */}
          <motion.div
            className="contact-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{
              duration: 0.8,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="contact-panel-rim" aria-hidden="true" />

            <AnimatePresence mode="wait">
              {submittedDraft ? (
                <motion.div
                  key="contact-confirmation"
                  className="contact-confirmation"
                  role="status"
                  aria-live="polite"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? undefined : { opacity: 0, scale: 0.97, y: -8 }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="contact-confirm-emblem" aria-hidden="true">
                    <Sparkles size={24} strokeWidth={1.6} />
                  </div>

                  <span className="contact-panel-kicker">
                    EMAIL DRAFT READY
                  </span>

                  <h3>Thank you, {submittedDraft.name}.</h3>

                  <p>
                    Your default email app has been triggered with a pre-filled
                    message to <strong>{CONTACT_EMAIL}</strong>. Please hit send
                    in your email client to complete delivery.
                  </p>

                  <div className="contact-confirm-summary">
                    <span>SUBJECT</span>
                    <strong>{submittedDraft.subject}</strong>
                  </div>

                  <div className="contact-confirm-actions">
                    <a
                      href={submittedDraft.mailtoUrl}
                      className="contact-submit-btn"
                    >
                      <span>Open Email App</span>
                      <ArrowUpRight size={16} />
                    </a>

                    <button
                      type="button"
                      className="contact-secondary-action"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                      <span>
                        {copiedEmail ? "Email Copied" : "Copy Email Address"}
                      </span>
                    </button>

                    <button
                      type="button"
                      className="contact-ghost-action"
                      onClick={handleReset}
                    >
                      <RotateCcw size={14} />
                      <span>Write another message</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="contact-form-view"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="contact-panel-header">
                    <span className="contact-panel-kicker">
                      STARLIGHT DISPATCH
                    </span>
                    <h3>Have something in mind?</h3>
                    <p>
                      Fill out the note below to compose a pre-addressed email
                      directly in your mail app.
                    </p>
                  </div>

                  <form
                    className="contact-holo-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="contact-field-pair">
                      <div className="contact-field">
                        <label htmlFor="contact-name">Your Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={formValues.name}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          required
                        />
                        {errors.name && (
                          <span
                            id="contact-name-error"
                            className="contact-field-error"
                            role="alert"
                          >
                            <AlertCircle size={13} />
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="contact-field">
                        <label htmlFor="contact-email">Your Email</label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={formValues.email}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          required
                        />
                        {errors.email && (
                          <span
                            id="contact-email-error"
                            className="contact-field-error"
                            role="alert"
                          >
                            <AlertCircle size={13} />
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-subject">
                        Subject <span className="contact-optional">(Optional)</span>
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        placeholder="Collaboration, opportunity, or a quick hello"
                        value={formValues.subject}
                        onChange={handleFieldChange}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-message">Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        placeholder="Tell me what's on your mind..."
                        value={formValues.message}
                        onChange={handleFieldChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        required
                      />
                      {errors.message && (
                        <span
                          id="contact-message-error"
                          className="contact-field-error"
                          role="alert"
                        >
                          <AlertCircle size={13} />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <motion.button
                      type="submit"
                      className="contact-submit-btn"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    >
                      <span>Send Message</span>
                      <Send size={16} strokeWidth={1.9} />
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <div className="contact-footer contact-epilogue-footer">
          <p>Designed &amp; built with care.</p>
          <p>© 2026 — Personal Portfolio</p>
        </div>
      </div>
    </section>
  );
}
