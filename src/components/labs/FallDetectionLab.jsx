import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  Cpu,
  Info,
  Radio,
  RotateCcw,
  ShieldAlert,
  Volume2,
} from "lucide-react";
import "./ProjectLabs.css";

const FALL_SCENARIOS = [
  {
    id: "normal-walking",
    label: "Normal Walking",
    shortDesc: "Steady upright gait across the monitored room zone",
    status: "normal",
    prediction: "Normal Activity (Walking)",
    predictionSummary:
      "Simulated Random Forest classification matches steady upright horizontal motion.",
    buzzerActive: false,
    ledState: "green",
    sensor: {
      x: "0.84 m",
      y: "2.15 m",
      speed: "0.72 m/s",
      resolution: "0.18 m",
      distance: "2.31 m",
      angle: "+21.3°",
    },
    radarPoints: [
      { cx: 144, cy: 134 },
      { cx: 162, cy: 122 },
      { cx: 184, cy: 112 },
    ],
    logMessage:
      "HLK-LD2450 captured steady gait; simulated Random Forest classified Normal Activity. Green LED ON.",
  },
  {
    id: "sitting",
    label: "Sitting",
    shortDesc: "Controlled downward transition followed by low-velocity rest",
    status: "normal",
    prediction: "Normal Activity (Sitting)",
    predictionSummary:
      "Simulated Random Forest classification recognizes low-speed seated posture within safe bounds.",
    buzzerActive: false,
    ledState: "green",
    sensor: {
      x: "-0.42 m",
      y: "1.68 m",
      speed: "0.14 m/s",
      resolution: "0.16 m",
      distance: "1.73 m",
      angle: "-14.0°",
    },
    radarPoints: [
      { cx: 138, cy: 118 },
      { cx: 134, cy: 126 },
      { cx: 131, cy: 130 },
    ],
    logMessage:
      "Controlled low-velocity transition detected; simulated classifier confirmed Sitting (Normal). Green LED ON.",
  },
  {
    id: "sudden-movement",
    label: "Sudden Movement",
    shortDesc: "Abrupt directional shift requiring elevated motion watch",
    status: "warning",
    prediction: "Warning — Rapid Motion Shift",
    predictionSummary:
      "Simulated Random Forest flags an elevated velocity spike without sustained floor-level immobility.",
    buzzerActive: false,
    ledState: "warning",
    sensor: {
      x: "1.12 m",
      y: "1.82 m",
      speed: "1.86 m/s",
      resolution: "0.19 m",
      distance: "2.14 m",
      angle: "+31.6°",
    },
    radarPoints: [
      { cx: 164, cy: 128 },
      { cx: 188, cy: 112 },
      { cx: 214, cy: 126 },
    ],
    logMessage:
      "High speed spike (1.86 m/s) detected; simulated model raised Warning status and kept monitoring active.",
  },
  {
    id: "simulated-fall",
    label: "Simulated Fall",
    shortDesc: "Sharp downward velocity burst followed by sudden immobility",
    status: "alert",
    prediction: "Fall Alert — Immediate Notification",
    predictionSummary:
      "Simulated Random Forest flags a fall signature; ESP32-S3 activates Red LED and Buzzer alert.",
    buzzerActive: true,
    ledState: "red",
    sensor: {
      x: "-0.96 m",
      y: "2.42 m",
      speed: "2.74 m/s",
      resolution: "0.21 m",
      distance: "2.60 m",
      angle: "-21.6°",
    },
    radarPoints: [
      { cx: 142, cy: 96 },
      { cx: 124, cy: 114 },
      { cx: 102, cy: 142 },
    ],
    logMessage:
      "Simulated fall pattern classified! ESP32-S3 triggered Red LED and simulated Buzzer Alert.",
  },
];

const PIPELINE_STEPS = [
  "Radar Detection",
  "Feature Sampling",
  "Random Forest Processing",
  "Alert Output",
];

function formatTimeStamp() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function RadarMonitorVisual({ scenario, pipelineStage, reducedMotion }) {
  const points = scenario.radarPoints;
  const activePoint =
    points[Math.min(points.length - 1, Math.max(0, pipelineStage))];
  const isAlert = scenario.status === "alert" && pipelineStage >= 3;
  const isWarning = scenario.status === "warning" && pipelineStage >= 3;

  const targetColor = isAlert
    ? "#f89eb6"
    : isWarning
      ? "#f2cf8d"
      : "#a5e8c8";
  const ringStroke = isAlert
    ? "rgba(248, 158, 182, 0.42)"
    : isWarning
      ? "rgba(242, 207, 141, 0.34)"
      : "rgba(212, 180, 230, 0.28)";

  return (
    <div className={`fdlab-radar-shell is-${scenario.status}`}>
      <div className="fdlab-radar-top">
        <span className="fdlab-radar-label">
          <Radio size={13} aria-hidden="true" />
          <span>HLK-LD2450 24GHz mmWave Field (Simulated)</span>
        </span>
        <span className="fdlab-radar-range">Zone: 0 – 4.0 m · ±60°</span>
      </div>

      <svg
        className="fdlab-radar-svg"
        viewBox="0 0 320 214"
        fill="none"
        role="img"
        aria-label={`Simulated radar visualization showing ${scenario.label}`}
      >
        <defs>
          <radialGradient id="fdRadarGlow" cx="50%" cy="94%" r="86%">
            <stop offset="0%" stopColor={targetColor} stopOpacity="0.22" />
            <stop offset="55%" stopColor="#9f6fc6" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#1b1028" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="320" height="214" fill="url(#fdRadarGlow)" />

        {/* Radar Sector Boundary */}
        <path
          d="M160 198 L36 62 A178 178 0 0 1 284 62 Z"
          fill="rgba(212, 180, 230, 0.04)"
          stroke="rgba(212, 180, 230, 0.2)"
          strokeWidth="1"
        />

        {/* Concentric Distance Arcs */}
        {[46, 90, 134, 174].map((radius) => (
          <path
            key={radius}
            d={`M ${160 - radius * 0.7} ${198 - radius * 0.71} A ${radius} ${radius} 0 0 1 ${160 + radius * 0.7} ${198 - radius * 0.71}`}
            stroke={ringStroke}
            strokeWidth="1"
            strokeDasharray={radius === 90 ? "3 5" : undefined}
          />
        ))}

        {/* Angle Reference Rays */}
        <line
          x1="160"
          y1="198"
          x2="160"
          y2="24"
          stroke="rgba(212, 180, 230, 0.16)"
          strokeWidth="1"
          strokeDasharray="2 5"
        />
        <line
          x1="160"
          y1="198"
          x2="92"
          y2="46"
          stroke="rgba(212, 180, 230, 0.12)"
          strokeWidth="1"
        />
        <line
          x1="160"
          y1="198"
          x2="228"
          y2="46"
          stroke="rgba(212, 180, 230, 0.12)"
          strokeWidth="1"
        />

        {/* Animated Radar Sweep Beam */}
        {!reducedMotion && (
          <motion.g
            style={{ transformOrigin: "160px 198px" }}
            animate={{ rotate: [-36, 36, -36] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              d="M160 198 L142 30 A170 170 0 0 1 178 30 Z"
              fill={
                isAlert
                  ? "rgba(248, 158, 182, 0.15)"
                  : "rgba(212, 180, 230, 0.14)"
              }
            />
          </motion.g>
        )}

        {/* Sample Target Trajectory Trail */}
        <polyline
          points={points.map((pt) => `${pt.cx},${pt.cy}`).join(" ")}
          stroke={targetColor}
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeDasharray="3 4"
        />

        {points.slice(0, -1).map((pt, idx) => (
          <circle
            key={idx}
            cx={pt.cx}
            cy={pt.cy}
            r="3"
            fill={targetColor}
            fillOpacity={0.3 + idx * 0.2}
          />
        ))}

        {/* Active Target Pulse */}
        <motion.circle
          cx={activePoint.cx}
          cy={activePoint.cy}
          r="14"
          stroke={targetColor}
          strokeWidth="1.2"
          initial={false}
          animate={
            reducedMotion
              ? { cx: activePoint.cx, cy: activePoint.cy, opacity: 0.45 }
              : {
                  cx: activePoint.cx,
                  cy: activePoint.cy,
                  r: isAlert ? [10, 22, 10] : [9, 16, 9],
                  opacity: [0.65, 0.15, 0.65],
                }
          }
          transition={{ duration: isAlert ? 1.1 : 2.1, repeat: Infinity }}
        />

        <motion.circle
          cx={activePoint.cx}
          cy={activePoint.cy}
          r="5.5"
          fill={targetColor}
          initial={false}
          animate={{ cx: activePoint.cx, cy: activePoint.cy }}
          transition={{ duration: reducedMotion ? 0.01 : 0.4 }}
        />

        {/* Sensor Origin */}
        <circle cx="160" cy="198" r="5" fill="#d4b4e6" />
        <text
          x="160"
          y="211"
          textAnchor="middle"
          fill="rgba(220, 204, 232, 0.78)"
          fontSize="9"
          fontFamily="DM Sans, sans-serif"
        >
          HLK-LD2450 + ESP32-S3
        </text>
      </svg>

      {/* Processing Step Progression Bar */}
      <div className="fdlab-pipeline" aria-label="Simulated processing sequence">
        {PIPELINE_STEPS.map((step, idx) => {
          const isComplete = pipelineStage > idx;
          const isCurrent = pipelineStage === idx;
          return (
            <div
              key={step}
              className={`fdlab-pipeline-step ${
                isComplete ? "is-complete" : isCurrent ? "is-active" : ""
              }`}
            >
              <span className="fdlab-pipeline-dot" aria-hidden="true" />
              <span>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FallDetectionLab() {
  const shouldReduceMotion = useReducedMotion();
  const [scenarioId, setScenarioId] = useState("normal-walking");
  const [pipelineStage, setPipelineStage] = useState(3);
  const [isProcessing, setIsProcessing] = useState(false);
  const [eventLog, setEventLog] = useState(() => [
    {
      id: "init-1",
      time: formatTimeStamp(),
      level: "normal",
      text: "Simulation initialized in Normal Walking mode. HLK-LD2450 sample stream ready.",
    },
  ]);

  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const activeScenario =
    FALL_SCENARIOS.find((item) => item.id === scenarioId) || FALL_SCENARIOS[0];

  const triggerScenario = (nextScenario) => {
    clearTimers();
    setScenarioId(nextScenario.id);
    setPipelineStage(0);
    setIsProcessing(true);

    const stepDelay = shouldReduceMotion ? 120 : 420;

    const t1 = window.setTimeout(() => setPipelineStage(1), stepDelay);
    const t2 = window.setTimeout(() => setPipelineStage(2), stepDelay * 2);
    const t3 = window.setTimeout(() => {
      setPipelineStage(3);
      setIsProcessing(false);
      setEventLog((prev) => [
        {
          id: `${nextScenario.id}-${Date.now()}`,
          time: formatTimeStamp(),
          level: nextScenario.status,
          text: nextScenario.logMessage,
        },
        ...prev.slice(0, 7),
      ]);
    }, stepDelay * 3);

    timersRef.current = [t1, t2, t3];
  };

  const handleReset = () => {
    clearTimers();
    setScenarioId("normal-walking");
    setPipelineStage(3);
    setIsProcessing(false);
    setEventLog([
      {
        id: `reset-${Date.now()}`,
        time: formatTimeStamp(),
        level: "normal",
        text: "Simulation reset to Normal Walking baseline. Green LED ON, Red LED & Buzzer OFF.",
      },
    ]);
  };

  const predictionReady = !isProcessing && pipelineStage >= 3;
  const greenLedOn = predictionReady && activeScenario.ledState === "green";
  const redLedOn = predictionReady && activeScenario.ledState === "red";
  const warningOn = predictionReady && activeScenario.ledState === "warning";
  const buzzerOn = predictionReady && activeScenario.buzzerActive;

  return (
    <div className="plab-root">
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">
            INTERACTIVE LAB · RADAR FALL DETECTION SIMULATOR
          </span>
          <h4 className="plab-title">
            Contactless mmWave Radar &amp; Random Forest Monitor
          </h4>
          <p className="plab-subtitle">
            Select a movement scenario to observe simulated HLK-LD2450 radar
            coordinates, ESP32-S3 feature sampling, Python Scikit-learn Random
            Forest classification, and LED/buzzer alert responses.
          </p>
        </div>

        <button
          type="button"
          className="plab-reset-btn"
          onClick={handleReset}
          aria-label="Reset fall detection simulation"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset Simulation</span>
        </button>
      </div>

      <div className="plab-sim-notice" role="note">
        <Info size={15} aria-hidden="true" />
        <span>
          <strong>Client-side simulation:</strong> All radar readings, feature
          vectors, Random Forest predictions, LEDs, and buzzer alerts are sample
          demonstration data. No physical radar sensor or live trained model is
          connected.
        </span>
      </div>

      {/* Movement Scenario Selector */}
      <div
        className="fdlab-scenarios"
        role="group"
        aria-label="Select simulated movement scenario"
      >
        {FALL_SCENARIOS.map((scenario) => {
          const isActive = scenario.id === activeScenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              className={`fdlab-scenario-btn is-${scenario.status} ${
                isActive ? "is-active" : ""
              }`}
              aria-pressed={isActive}
              onClick={() => triggerScenario(scenario)}
            >
              <span className="fdlab-scenario-name">{scenario.label}</span>
              <span className="fdlab-scenario-desc">{scenario.shortDesc}</span>
            </button>
          );
        })}
      </div>

      {/* Main Radar + Telemetry + Hardware Alert Grid */}
      <div className="fdlab-layout">
        <div className="fdlab-left-col">
          <RadarMonitorVisual
            scenario={activeScenario}
            pipelineStage={pipelineStage}
            reducedMotion={Boolean(shouldReduceMotion)}
          />

          {/* Sample Sensor Feature Readouts */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Sample Radar Feature Vector</h5>
              <span className="fdlab-panel-meta">
                HLK-LD2450 · Sample Input Features
              </span>
            </div>
            <div className="fdlab-metrics-grid">
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">X Position</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.x}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Y Position</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.y}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Speed</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.speed}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Resolution</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.resolution}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Distance</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.distance}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Angle</span>
                <strong className="fdlab-metric-value">
                  {activeScenario.sensor.angle}
                </strong>
              </div>
            </div>
          </div>
        </div>

        <div className="fdlab-right-col">
          {/* Simulated AI Prediction Card */}
          <div
            className={`fdlab-prediction-card is-${
              isProcessing ? "processing" : activeScenario.status
            }`}
            aria-live="polite"
          >
            <div className="fdlab-prediction-head">
              <span className="fdlab-prediction-kicker">
                <Cpu size={14} aria-hidden="true" />
                <span>Simulated Prediction · Python / Scikit-learn RF</span>
              </span>
              <span className="fdlab-status-text">
                {isProcessing
                  ? "PROCESSING"
                  : activeScenario.status === "alert"
                    ? "FALL ALERT"
                    : activeScenario.status === "warning"
                      ? "WARNING"
                      : "NORMAL"}
              </span>
            </div>

            <div className="fdlab-prediction-body">
              <span className="fdlab-prediction-icon" aria-hidden="true">
                {isProcessing ? (
                  <Activity size={20} />
                ) : activeScenario.status === "alert" ? (
                  <ShieldAlert size={20} />
                ) : activeScenario.status === "warning" ? (
                  <AlertTriangle size={20} />
                ) : (
                  <CheckCircle2 size={20} />
                )}
              </span>
              <div>
                <h5 className="fdlab-prediction-title">
                  {isProcessing
                    ? "Evaluating radar motion features…"
                    : activeScenario.prediction}
                </h5>
                <p className="fdlab-prediction-copy">
                  {isProcessing
                    ? "Sampling X, Y, speed, resolution, distance, and angle via ESP32-S3 before simulated Random Forest evaluation."
                    : activeScenario.predictionSummary}
                </p>
              </div>
            </div>
          </div>

          {/* ESP32-S3 Hardware Indicator Panel (Green LED, Red LED, Buzzer) */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>ESP32-S3 Alert Indicators (Simulated)</h5>
              <span className="fdlab-panel-meta">Hardware Feedback Model</span>
            </div>

            <div className="fdlab-hardware-row">
              <div className={`fdlab-led-box ${greenLedOn ? "is-green-on" : ""}`}>
                <span className="fdlab-led-bulb is-green" aria-hidden="true" />
                <div>
                  <strong>Green LED</strong>
                  <span>{greenLedOn ? "ON · Normal Status" : "OFF"}</span>
                </div>
              </div>

              <div className={`fdlab-led-box ${redLedOn ? "is-red-on" : ""}`}>
                <span className="fdlab-led-bulb is-red" aria-hidden="true" />
                <div>
                  <strong>Red LED</strong>
                  <span>
                    {redLedOn
                      ? "ACTIVE · Fall Alert"
                      : warningOn
                        ? "STANDBY · Watch"
                        : "OFF"}
                  </span>
                </div>
              </div>

              <div className={`fdlab-buzzer-box ${buzzerOn ? "is-ringing" : ""}`}>
                <span className="fdlab-buzzer-icon" aria-hidden="true">
                  {buzzerOn ? <BellRing size={17} /> : <Volume2 size={17} />}
                </span>
                <div>
                  <strong>Buzzer Alert</strong>
                  <span>
                    {buzzerOn
                      ? "SIMULATED ALARM ACTIVE"
                      : "Silent · Standby"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Event Monitoring Log */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Event Monitoring Log</h5>
              <span className="fdlab-panel-meta">
                {eventLog.length} recorded{" "}
                {eventLog.length === 1 ? "event" : "events"}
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
