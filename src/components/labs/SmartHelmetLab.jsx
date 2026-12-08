import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  Info,
  RotateCcw,
  Shield,
  ShieldAlert,
  Wifi,
  WifiOff,
} from "lucide-react";
import "./ProjectLabs.css";

function formatTimeStamp() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function HelmetVisual({ isCrashActive, iotConnected, logicArmed, reducedMotion }) {
  const accentColor = isCrashActive
    ? "#f89eb6"
    : !iotConnected || !logicArmed
      ? "#f2cf8d"
      : "#d4b4e6";

  return (
    <div
      className={`shlab-visual-stage ${
        isCrashActive ? "is-alert" : !iotConnected ? "is-degraded" : "is-normal"
      }`}
    >
      <div className="shlab-visual-head">
        <span className="shlab-visual-kicker">
          CONCEPTUAL PROTOTYPE TELEMETRY VIEW
        </span>
        <span className="shlab-visual-state">
          {isCrashActive
            ? "CRASH LOGIC TRIGGERED"
            : !logicArmed
              ? "LOGIC PAUSED"
              : !iotConnected
                ? "IOT LINK OFFLINE"
                : "MONITORING ACTIVE"}
        </span>
      </div>

      <svg
        className="shlab-helmet-svg"
        viewBox="0 0 360 198"
        fill="none"
        role="img"
        aria-label="Conceptual Smart Helmet 2.0 system monitoring graphic"
      >
        <defs>
          <radialGradient id="helmetAura" cx="38%" cy="52%" r="48%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.26" />
            <stop offset="100%" stopColor="#1b1028" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="360" height="198" fill="url(#helmetAura)" />

        {/* Subtle IoT Connection Link between Helmet & Node.js/MongoDB Console */}
        <path
          d="M168 92 C 206 72, 232 72, 264 92"
          stroke={iotConnected ? accentColor : "rgba(198,181,206,0.24)"}
          strokeWidth="1.6"
          strokeDasharray={iotConnected ? "4 5" : "2 6"}
        />

        {iotConnected && !reducedMotion && (
          <motion.circle
            r="4"
            fill={accentColor}
            animate={{
              cx: [170, 216, 262],
              cy: [91, 77, 91],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: isCrashActive ? 1.1 : 2.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Helmet Silhouette */}
        <g transform="translate(36, 30)">
          {isCrashActive && !reducedMotion && (
            <motion.circle
              cx="74"
              cy="68"
              r="52"
              stroke="#f89eb6"
              strokeWidth="1.3"
              animate={{ r: [46, 66], opacity: [0.65, 0] }}
              transition={{ duration: 1.3, repeat: Infinity }}
            />
          )}

          {/* Outer Shell */}
          <path
            d="M22 76 C 22 36, 48 16, 82 18 C 114 20, 134 44, 134 74 L 132 104 C 131 114, 122 120, 110 120 L 66 120 C 52 120, 44 114, 38 106 L 26 92 C 23 87, 22 82, 22 76 Z"
            fill="#28173c"
            stroke={accentColor}
            strokeWidth="2"
          />

          {/* Visor */}
          <path
            d="M78 46 C 102 46, 124 54, 131 69 L 128 86 C 112 88, 94 86, 78 80 C 71 77, 68 70, 69 61 C 70 52, 73 46, 78 46 Z"
            fill="rgba(212, 180, 230, 0.16)"
            stroke="rgba(229, 181, 201, 0.56)"
            strokeWidth="1.4"
          />

          {/* Chin Guard Accent */}
          <path
            d="M84 98 L122 98"
            stroke="rgba(212, 180, 230, 0.4)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Integrated Status Node */}
          <circle cx="52" cy="68" r="6" fill={accentColor} />
          <circle
            cx="52"
            cy="68"
            r="13"
            stroke={accentColor}
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <text
            x="78"
            y="142"
            textAnchor="middle"
            fill="rgba(232, 214, 244, 0.84)"
            fontSize="9.5"
            fontFamily="DM Sans, sans-serif"
          >
            Smart Helmet Prototype
          </text>
        </g>

        {/* Monitoring Backend Node (Documented: Node.js + MongoDB) */}
        <g transform="translate(260, 56)">
          <rect
            x="0"
            y="0"
            width="76"
            height="74"
            rx="12"
            fill="rgba(36, 22, 52, 0.9)"
            stroke={
              iotConnected
                ? "rgba(212, 180, 230, 0.45)"
                : "rgba(198, 181, 206, 0.2)"
            }
            strokeWidth="1.4"
          />
          <line
            x1="14"
            y1="24"
            x2="62"
            y2="24"
            stroke="rgba(212, 180, 230, 0.35)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="38"
            x2="52"
            y2="38"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="14"
            y1="52"
            x2="44"
            y2="52"
            stroke="rgba(212, 180, 230, 0.25)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="38"
            y="92"
            textAnchor="middle"
            fill="rgba(232, 214, 244, 0.84)"
            fontSize="9"
            fontFamily="DM Sans, sans-serif"
          >
            Node.js · MongoDB
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function SmartHelmetLab() {
  const shouldReduceMotion = useReducedMotion();
  const [rideMode, setRideMode] = useState("normal");
  const [hardwareIntegrated, setHardwareIntegrated] = useState(true);
  const [iotConnected, setIotConnected] = useState(true);
  const [crashLogicArmed, setCrashLogicArmed] = useState(true);
  const [eventLog, setEventLog] = useState(() => [
    {
      id: "sh-init",
      time: formatTimeStamp(),
      level: "normal",
      text: "Conceptual monitoring active. Hardware–software integration, crash detection logic, and IoT link ready.",
    },
  ]);

  const appendLog = (level, text) => {
    setEventLog((prev) => [
      {
        id: `sh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        time: formatTimeStamp(),
        level,
        text,
      },
      ...prev.slice(0, 7),
    ]);
  };

  const handleSelectMode = (nextMode) => {
    setRideMode(nextMode);
    if (nextMode === "crash") {
      if (!hardwareIntegrated || !crashLogicArmed) {
        appendLog(
          "warning",
          "Crash event simulated, but Crash Detection Logic or Hardware Integration is currently paused."
        );
      } else if (!iotConnected) {
        appendLog(
          "warning",
          "Crash detected by prototype logic; IoT link is offline so emergency monitoring payload is queued locally."
        );
      } else {
        appendLog(
          "alert",
          "Crash detection logic triggered! IoT link forwarded alert event to Node.js / MongoDB monitoring flow for emergency response support."
        );
      }
    } else {
      appendLog(
        "normal",
        "Returned to Normal Ride Monitoring. Crash alert state cleared."
      );
    }
  };

  const toggleSubsystem = (key) => {
    if (key === "hardware") {
      const next = !hardwareIntegrated;
      setHardwareIntegrated(next);
      appendLog(
        next ? "normal" : "warning",
        next
          ? "Hardware–software integration restored online."
          : "Hardware–software integration set to standby — crash detection paused."
      );
    } else if (key === "iot") {
      const next = !iotConnected;
      setIotConnected(next);
      appendLog(
        next ? "normal" : "warning",
        next
          ? "IoT connectivity restored to simulated Node.js / MongoDB monitoring backend."
          : "IoT connectivity disconnected — real-time monitoring delivery paused."
      );
    } else if (key === "logic") {
      const next = !crashLogicArmed;
      setCrashLogicArmed(next);
      appendLog(
        next ? "normal" : "warning",
        next
          ? "Crash detection logic armed."
          : "Crash detection logic set to standby."
      );
    }
  };

  const handleReset = () => {
    setRideMode("normal");
    setHardwareIntegrated(true);
    setIotConnected(true);
    setCrashLogicArmed(true);
    setEventLog([
      {
        id: `sh-reset-${Date.now()}`,
        time: formatTimeStamp(),
        level: "normal",
        text: "Conceptual demonstration reset. All documented Smart Helmet 2.0 subsystems active.",
      },
    ]);
  };

  const crashDetected =
    rideMode === "crash" && hardwareIntegrated && crashLogicArmed;
  const emergencyEscalated = crashDetected && iotConnected;

  const overallLevel = emergencyEscalated
    ? "alert"
    : crashDetected || !hardwareIntegrated || !iotConnected || !crashLogicArmed
      ? "warning"
      : "normal";

  return (
    <div className="plab-root">
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">
            CONCEPTUAL INTERACTIVE LAB · VERIFIED ARCHITECTURE ONLY
          </span>
          <h4 className="plab-title">
            Smart Helmet 2.0 — Safety &amp; IoT Monitoring Console
          </h4>
          <p className="plab-subtitle">
            Explore the documented Smart Helmet 2.0 capabilities: hardware and
            software integration, crash detection logic, IoT connectivity, and
            real-time monitoring supported by Node.js and MongoDB.
          </p>
        </div>

        <button
          type="button"
          className="plab-reset-btn"
          onClick={handleReset}
          aria-label="Reset Smart Helmet demonstration"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset Demo</span>
        </button>
      </div>

      <div className="plab-sim-notice" role="note">
        <Info size={15} aria-hidden="true" />
        <span>
          <strong>Conceptual demonstration:</strong> Built strictly from
          documented project capabilities (system architecture, crash detection
          logic, IoT connectivity, Node.js, and MongoDB). Undocumented sensor
          part numbers, GPS coordinates, or live emergency messaging services
          are intentionally omitted.
        </span>
      </div>

      <div className="shlab-layout">
        <div className="shlab-left-col">
          <HelmetVisual
            isCrashActive={crashDetected}
            iotConnected={iotConnected}
            logicArmed={crashLogicArmed && hardwareIntegrated}
            reducedMotion={Boolean(shouldReduceMotion)}
          />

          {/* Safety Mode Trigger */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Safety Monitoring Scenario</h5>
              <span className="fdlab-panel-meta">Documented Crash Logic</span>
            </div>
            <div className="shlab-mode-row" role="group" aria-label="Safety scenario">
              <button
                type="button"
                className={`shlab-mode-btn ${rideMode === "normal" ? "is-active" : ""}`}
                aria-pressed={rideMode === "normal"}
                onClick={() => handleSelectMode("normal")}
              >
                <Shield size={15} aria-hidden="true" />
                <span>Normal Ride Monitoring</span>
              </button>
              <button
                type="button"
                className={`shlab-mode-btn is-alert-mode ${
                  rideMode === "crash" ? "is-active" : ""
                }`}
                aria-pressed={rideMode === "crash"}
                onClick={() => handleSelectMode("crash")}
              >
                <ShieldAlert size={15} aria-hidden="true" />
                <span>Simulate Crash Event</span>
              </button>
            </div>
          </div>

          {/* Documented Subsystem Toggles */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Documented Subsystems</h5>
              <span className="fdlab-panel-meta">Toggle availability</span>
            </div>
            <div className="shlab-toggle-list">
              <button
                type="button"
                className={`shlab-toggle-item ${hardwareIntegrated ? "is-on" : ""}`}
                aria-pressed={hardwareIntegrated}
                onClick={() => toggleSubsystem("hardware")}
              >
                <span className="shlab-toggle-left">
                  <Cpu size={15} aria-hidden="true" />
                  <span>Hardware–Software Integration</span>
                </span>
                <span className="shlab-toggle-state">
                  {hardwareIntegrated ? "Active" : "Standby"}
                </span>
              </button>

              <button
                type="button"
                className={`shlab-toggle-item ${crashLogicArmed ? "is-on" : ""}`}
                aria-pressed={crashLogicArmed}
                onClick={() => toggleSubsystem("logic")}
              >
                <span className="shlab-toggle-left">
                  <Shield size={15} aria-hidden="true" />
                  <span>Crash Detection Logic</span>
                </span>
                <span className="shlab-toggle-state">
                  {crashLogicArmed ? "Armed" : "Paused"}
                </span>
              </button>

              <button
                type="button"
                className={`shlab-toggle-item ${iotConnected ? "is-on" : ""}`}
                aria-pressed={iotConnected}
                onClick={() => toggleSubsystem("iot")}
              >
                <span className="shlab-toggle-left">
                  {iotConnected ? (
                    <Wifi size={15} aria-hidden="true" />
                  ) : (
                    <WifiOff size={15} aria-hidden="true" />
                  )}
                  <span>IoT Connectivity</span>
                </span>
                <span className="shlab-toggle-state">
                  {iotConnected ? "Connected" : "Offline"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="shlab-right-col">
          {/* Status Summary Banner */}
          <div
            className={`fdlab-prediction-card is-${overallLevel}`}
            aria-live="polite"
          >
            <div className="fdlab-prediction-head">
              <span className="fdlab-prediction-kicker">
                <Database size={14} aria-hidden="true" />
                <span>Real-Time Monitoring · Node.js &amp; MongoDB (Simulated)</span>
              </span>
              <span className="fdlab-status-text">
                {emergencyEscalated
                  ? "EMERGENCY SUPPORT"
                  : overallLevel === "warning"
                    ? "ATTENTION"
                    : "NOMINAL"}
              </span>
            </div>

            <div className="fdlab-prediction-body">
              <span className="fdlab-prediction-icon" aria-hidden="true">
                {emergencyEscalated ? (
                  <ShieldAlert size={20} />
                ) : overallLevel === "warning" ? (
                  <AlertTriangle size={20} />
                ) : (
                  <CheckCircle2 size={20} />
                )}
              </span>
              <div>
                <h5 className="fdlab-prediction-title">
                  {emergencyEscalated
                    ? "Crash Detected — Faster Emergency Response Flow Active"
                    : crashDetected
                      ? "Crash Detected — Waiting for IoT Connectivity"
                      : !hardwareIntegrated || !crashLogicArmed
                        ? "Safety Subsystem Paused"
                        : !iotConnected
                          ? "IoT Link Disconnected"
                          : "Rider Safety Monitoring Nominal"}
                </h5>
                <p className="fdlab-prediction-copy">
                  {emergencyEscalated
                    ? "Simulated crash detection logic fired and transmitted an event through the IoT monitoring path to support faster emergency response."
                    : crashDetected
                      ? "Crash logic registered the event locally, but IoT connectivity is currently toggled offline."
                      : "All active prototype layers are synchronized for compact, affordable smart-city and healthcare rider monitoring."}
                </p>
              </div>
            </div>
          </div>

          {/* Verified Status Matrix */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>System Status Readout</h5>
              <span className="fdlab-panel-meta">Prototype State</span>
            </div>
            <div className="shlab-status-grid">
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Integration</span>
                <strong className="fdlab-metric-value">
                  {hardwareIntegrated ? "Online" : "Standby"}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Crash Logic</span>
                <strong className="fdlab-metric-value">
                  {crashDetected
                    ? "Triggered"
                    : crashLogicArmed
                      ? "Armed"
                      : "Paused"}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">IoT Link</span>
                <strong className="fdlab-metric-value">
                  {iotConnected ? "Connected" : "Offline"}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Backend Log</span>
                <strong className="fdlab-metric-value">
                  {iotConnected ? "Synced (Sim)" : "Queued"}
                </strong>
              </div>
            </div>
          </div>

          {/* Monitoring Event Log */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Simulated Event Monitoring Log</h5>
              <span className="fdlab-panel-meta">
                {eventLog.length} {eventLog.length === 1 ? "entry" : "entries"}
              </span>
            </div>
            <ul className="plab-log-list" aria-live="polite">
              {eventLog.map((entry) => (
                <li key={entry.id} className={`plab-log-item is-${entry.level}`}>
                  <span className="plab-log-time">{entry.time}</span>
                  <span className="plab-log-text">{entry.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
