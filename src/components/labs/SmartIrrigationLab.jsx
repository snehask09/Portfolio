import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Info,
  Power,
  RotateCcw,
  Sliders,
  Smartphone,
  Sprout,
} from "lucide-react";
import "./ProjectLabs.css";

const DEFAULT_MOISTURE = 56;
const DEFAULT_THRESHOLD = 40;

function formatTimeStamp() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function SoilMoistureVisual({ moisture, threshold, pumpOn, reducedMotion }) {
  const clampedMoisture = Math.max(0, Math.min(100, moisture));
  const fillHeight = (clampedMoisture / 100) * 92;
  const fillY = 178 - fillHeight;
  const thresholdY = 178 - (threshold / 100) * 92;
  const isLow = clampedMoisture < threshold;

  return (
    <div
      className={`irlab-visual-stage ${
        pumpOn ? "is-watering" : isLow ? "is-dry" : "is-optimal"
      }`}
    >
      <div className="irlab-visual-head">
        <span className="irlab-visual-kicker">
          SOIL SENSOR CHAMBER · NODEMCU ESP8266
        </span>
        <span className="irlab-visual-reading">{clampedMoisture}% Moisture</span>
      </div>

      <svg
        className="irlab-soil-svg"
        viewBox="0 0 340 198"
        fill="none"
        role="img"
        aria-label={`Simulated soil moisture level at ${clampedMoisture} percent with pump ${pumpOn ? "ON" : "OFF"}`}
      >
        <defs>
          <linearGradient id="soilFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor={isLow ? "#e5b5c9" : "#9fe3c3"}
              stopOpacity="0.62"
            />
            <stop
              offset="100%"
              stopColor={isLow ? "#8f4e6d" : "#5e9e97"}
              stopOpacity="0.82"
            />
          </linearGradient>
        </defs>

        {/* Plant Silhouette */}
        <path
          d="M170 86 L170 42"
          stroke={isLow ? "#d8b4c8" : "#a8e6c6"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M170 62 C 152 54, 144 40, 152 32 C 162 32, 170 46, 170 62 Z"
          fill={isLow ? "rgba(229,181,201,0.3)" : "rgba(168,230,198,0.34)"}
          stroke={isLow ? "#e5b5c9" : "#a8e6c6"}
          strokeWidth="1.4"
        />
        <path
          d="M170 54 C 188 46, 198 32, 189 24 C 179 24, 171 38, 170 54 Z"
          fill={isLow ? "rgba(229,181,201,0.3)" : "rgba(168,230,198,0.34)"}
          stroke={isLow ? "#e5b5c9" : "#a8e6c6"}
          strokeWidth="1.4"
        />

        {/* Animated Water Droplets when Simulated Pump is ON */}
        {pumpOn && (
          <g>
            {[132, 154, 186, 208].map((xPos, idx) => (
              <motion.line
                key={xPos}
                x1={xPos}
                x2={xPos}
                y1={28}
                y2={42}
                stroke="#b7e7f5"
                strokeWidth="2"
                strokeLinecap="round"
                animate={
                  reducedMotion
                    ? { opacity: 0.8 }
                    : { y: [0, 48], opacity: [0, 1, 0] }
                }
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: idx * 0.18,
                  ease: "linear",
                }}
              />
            ))}
          </g>
        )}

        {/* Soil Bed Container */}
        <rect
          x="44"
          y="86"
          width="252"
          height="92"
          rx="14"
          fill="rgba(26, 16, 40, 0.85)"
          stroke="rgba(212, 180, 230, 0.34)"
          strokeWidth="1.4"
        />

        {/* Animated Moisture Fill */}
        <clipPath id="soilChamberClip">
          <rect x="45" y="87" width="250" height="90" rx="13" />
        </clipPath>

        <g clipPath="url(#soilChamberClip)">
          <motion.rect
            x="45"
            width="250"
            fill="url(#soilFillGrad)"
            initial={false}
            animate={{ y: fillY, height: fillHeight }}
            transition={{ duration: reducedMotion ? 0.01 : 0.42 }}
          />
        </g>

        {/* Threshold Line */}
        <line
          x1="40"
          y1={thresholdY}
          x2="300"
          y2={thresholdY}
          stroke="#f2cf8d"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <text
          x="298"
          y={Math.max(98, thresholdY - 5)}
          textAnchor="end"
          fill="#f2cf8d"
          fontSize="9.5"
          fontFamily="DM Sans, sans-serif"
        >
          Threshold {threshold}%
        </text>

        {/* Soil Moisture Sensor Probe */}
        <rect
          x="76"
          y="74"
          width="10"
          height="58"
          rx="4"
          fill="#d4b4e6"
          fillOpacity="0.28"
          stroke="#d4b4e6"
          strokeWidth="1.2"
        />
        <text
          x="81"
          y="192"
          textAnchor="middle"
          fill="rgba(220, 204, 232, 0.78)"
          fontSize="8.8"
          fontFamily="DM Sans, sans-serif"
        >
          Soil Probe
        </text>
        <text
          x="232"
          y="192"
          textAnchor="middle"
          fill="rgba(220, 204, 232, 0.78)"
          fontSize="8.8"
          fontFamily="DM Sans, sans-serif"
        >
          {pumpOn ? "Simulated Pump: ON" : "Simulated Pump: OFF"}
        </text>
      </svg>
    </div>
  );
}

export default function SmartIrrigationLab() {
  const shouldReduceMotion = useReducedMotion();
  const [moisture, setMoisture] = useState(DEFAULT_MOISTURE);
  const [threshold, setThreshold] = useState(DEFAULT_THRESHOLD);
  const [autoMode, setAutoMode] = useState(true);
  const [pumpOn, setPumpOn] = useState(false);
  const [pumpTriggerSource, setPumpTriggerSource] = useState(null);
  const [eventLog, setEventLog] = useState(() => [
    {
      id: "ir-init",
      time: formatTimeStamp(),
      level: "normal",
      text: "Simulation ready. Soil moisture at 56% (above 40% threshold). Pump OFF.",
    },
  ]);

  const targetMoisture = Math.min(85, threshold + 20);
  const prevAutoTriggeredRef = useRef(false);
  const moistureRef = useRef(DEFAULT_MOISTURE);
  const logIdRef = useRef(1);

  useEffect(() => {
    moistureRef.current = moisture;
  }, [moisture]);

  const nextLogId = (prefix) => {
    logIdRef.current += 1;
    return `${prefix}-${logIdRef.current}`;
  };

  const appendLog = (level, text) => {
    const id = nextLogId("ir");
    setEventLog((prev) => [
      {
        id,
        time: formatTimeStamp(),
        level,
        text,
      },
      ...prev.slice(0, 7),
    ]);
  };

  // Automatic threshold evaluation: start simulated pump when moisture drops below threshold
  useEffect(() => {
    if (!autoMode) {
      prevAutoTriggeredRef.current = false;
      return;
    }

    if (moisture < threshold && !pumpOn && !prevAutoTriggeredRef.current) {
      prevAutoTriggeredRef.current = true;
      setPumpOn(true);
      setPumpTriggerSource("auto");
      const id = nextLogId("ir-auto-on");
      setEventLog((prev) => [
        {
          id,
          time: formatTimeStamp(),
          level: "warning",
          text: `Low soil moisture detected (${moisture}% < ${threshold}%). Embedded C++ automation activated simulated pump toward ${targetMoisture}% target.`,
        },
        ...prev.slice(0, 7),
      ]);
    }
  }, [autoMode, moisture, threshold, pumpOn, targetMoisture]);

  // Animated watering progression while simulated pump is ON
  useEffect(() => {
    if (!pumpOn) return undefined;

    const tickMs = shouldReduceMotion ? 320 : 520;
    const stopAt = pumpTriggerSource === "auto" ? targetMoisture : 85;
    const intervalId = window.setInterval(() => {
      const nextVal = Math.min(stopAt, moistureRef.current + 4);
      moistureRef.current = nextVal;
      setMoisture(nextVal);

      if (nextVal >= stopAt) {
        setPumpOn(false);
        setPumpTriggerSource(null);
        prevAutoTriggeredRef.current = false;
        const id = nextLogId("ir-off");
        setEventLog((prev) => [
          {
            id,
            time: formatTimeStamp(),
            level: "normal",
            text: `Target hydration (${nextVal}%) reached. Simulated pump turned OFF to prevent water waste.`,
          },
          ...prev.slice(0, 7),
        ]);
      }
    }, tickMs);

    return () => window.clearInterval(intervalId);
  }, [pumpOn, pumpTriggerSource, targetMoisture, shouldReduceMotion]);

  const handleMoistureInput = (nextValue) => {
    const clamped = Math.max(5, Math.min(95, Number(nextValue)));
    prevAutoTriggeredRef.current = false;
    moistureRef.current = clamped;
    setMoisture(clamped);
    if (clamped >= targetMoisture && pumpOn && pumpTriggerSource === "auto") {
      setPumpOn(false);
      setPumpTriggerSource(null);
    }
  };

  const handleThresholdInput = (nextValue) => {
    const clamped = Math.max(20, Math.min(70, Number(nextValue)));
    prevAutoTriggeredRef.current = false;
    setThreshold(clamped);
  };

  const handleManualPumpToggle = () => {
    if (pumpOn) {
      setPumpOn(false);
      setPumpTriggerSource(null);
      prevAutoTriggeredRef.current = false;
      appendLog("normal", `Manual override stopped the simulated pump at ${moisture}% moisture.`);
    } else {
      if (moisture >= 85) {
        appendLog(
          "normal",
          `Soil is already hydrated (${moisture}%). Lower the sample moisture level to run watering.`
        );
        return;
      }
      setPumpOn(true);
      setPumpTriggerSource("manual");
      appendLog(
        "warning",
        `Manual watering activated via simulated Blynk control from ${moisture}% moisture.`
      );
    }
  };

  const handleToggleAutoMode = () => {
    const next = !autoMode;
    setAutoMode(next);
    prevAutoTriggeredRef.current = false;
    appendLog(
      "normal",
      next
        ? `Automatic irrigation enabled (threshold: ${threshold}%).`
        : "Automatic irrigation paused — manual watering control active."
    );
  };

  const handleReset = () => {
    setPumpOn(false);
    setPumpTriggerSource(null);
    prevAutoTriggeredRef.current = false;
    setMoisture(DEFAULT_MOISTURE);
    setThreshold(DEFAULT_THRESHOLD);
    setAutoMode(true);
    const id = nextLogId("ir-reset");
    setEventLog([
      {
        id,
        time: formatTimeStamp(),
        level: "normal",
        text: "Simulation reset. Moisture 56%, threshold 40%, Auto Mode ON, Pump OFF.",
      },
    ]);
  };

  const isLowMoisture = moisture < threshold;
  const wateringProgress = pumpOn
    ? Math.min(
        100,
        Math.max(
          8,
          Math.round(
            ((moisture - Math.min(moisture, threshold - 12)) /
              Math.max(10, targetMoisture - Math.min(moisture, threshold - 12))) *
              100
          )
        )
      )
    : isLowMoisture
      ? 0
      : 100;

  return (
    <div className="plab-root">
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">
            INTERACTIVE LAB · SMART AUTO IRRIGATION SIMULATOR
          </span>
          <h4 className="plab-title">
            Soil Moisture Automation &amp; Blynk Monitor
          </h4>
          <p className="plab-subtitle">
            Adjust the sample soil moisture level or threshold to observe
            NodeMCU ESP8266 Embedded C++ threshold logic automatically activate
            watering, hydrate the soil, and shut off the pump.
          </p>
        </div>

        <button
          type="button"
          className="plab-reset-btn"
          onClick={handleReset}
          aria-label="Reset irrigation simulation"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset Simulation</span>
        </button>
      </div>

      <div className="plab-sim-notice" role="note">
        <Info size={15} aria-hidden="true" />
        <span>
          <strong>Client-side simulation:</strong> Demonstrates soil-moisture
          threshold automation in the browser. It does not connect to physical
          NodeMCU ESP8266 hardware, water pumps, or the live Blynk application.
        </span>
      </div>

      <div className="irlab-layout">
        <div className="irlab-left-col">
          <SoilMoistureVisual
            moisture={moisture}
            threshold={threshold}
            pumpOn={pumpOn}
            reducedMotion={Boolean(shouldReduceMotion)}
          />

          {/* Interactive Controls */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Sensor &amp; Threshold Controls</h5>
              <span className="fdlab-panel-meta">
                <Sliders size={12} aria-hidden="true" /> Live Interactive Input
              </span>
            </div>

            <div className="irlab-slider-block">
              <div className="irlab-slider-row">
                <label htmlFor="irlab-moisture-slider">
                  Sample Soil Moisture
                </label>
                <strong>{moisture}%</strong>
              </div>
              <input
                id="irlab-moisture-slider"
                type="range"
                min="10"
                max="90"
                value={moisture}
                onChange={(event) => handleMoistureInput(event.target.value)}
                className="irlab-range"
              />
              <div className="irlab-preset-row">
                <button
                  type="button"
                  className="irlab-preset-btn"
                  onClick={() => handleMoistureInput(22)}
                >
                  Dry Soil (22%)
                </button>
                <button
                  type="button"
                  className="irlab-preset-btn"
                  onClick={() => handleMoistureInput(52)}
                >
                  Balanced (52%)
                </button>
                <button
                  type="button"
                  className="irlab-preset-btn"
                  onClick={() => handleMoistureInput(78)}
                >
                  Hydrated (78%)
                </button>
              </div>
            </div>

            <div className="irlab-slider-block">
              <div className="irlab-slider-row">
                <label htmlFor="irlab-threshold-slider">
                  Automation Moisture Threshold
                </label>
                <strong>{threshold}% (Stops at {targetMoisture}%)</strong>
              </div>
              <input
                id="irlab-threshold-slider"
                type="range"
                min="20"
                max="70"
                value={threshold}
                onChange={(event) => handleThresholdInput(event.target.value)}
                className="irlab-range"
              />
            </div>

            <div className="irlab-action-row">
              <button
                type="button"
                className={`irlab-control-btn ${autoMode ? "is-on" : ""}`}
                aria-pressed={autoMode}
                onClick={handleToggleAutoMode}
              >
                <Sprout size={15} aria-hidden="true" />
                <span>Auto Logic: {autoMode ? "ON" : "OFF"}</span>
              </button>

              <button
                type="button"
                className={`irlab-control-btn is-pump-btn ${pumpOn ? "is-active" : ""}`}
                onClick={handleManualPumpToggle}
              >
                <Power size={15} aria-hidden="true" />
                <span>
                  {pumpOn ? "Stop Watering Pump" : "Manual Watering"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="irlab-right-col">
          {/* Simulated Blynk & Pump Status Card */}
          <div
            className={`fdlab-prediction-card is-${
              pumpOn ? "warning" : isLowMoisture ? "alert" : "normal"
            }`}
            aria-live="polite"
          >
            <div className="fdlab-prediction-head">
              <span className="fdlab-prediction-kicker">
                <Smartphone size={14} aria-hidden="true" />
                <span>Simulated Blynk App · NodeMCU ESP8266</span>
              </span>
              <span className="fdlab-status-text">
                {pumpOn
                  ? "PUMP ON"
                  : isLowMoisture
                    ? "LOW MOISTURE"
                    : "OPTIMAL"}
              </span>
            </div>

            <div className="fdlab-prediction-body">
              <span className="fdlab-prediction-icon" aria-hidden="true">
                {pumpOn ? (
                  <Droplets size={20} />
                ) : isLowMoisture ? (
                  <AlertTriangle size={20} />
                ) : (
                  <CheckCircle2 size={20} />
                )}
              </span>
              <div>
                <h5 className="fdlab-prediction-title">
                  {pumpOn
                    ? `Watering Active (${
                        pumpTriggerSource === "auto" ? "Automatic" : "Manual"
                      })`
                    : isLowMoisture
                      ? "Low Moisture Warning — Irrigation Needed"
                      : "Soil Hydration Within Target Range"}
                </h5>
                <p className="fdlab-prediction-copy">
                  {pumpOn
                    ? `Hydrating soil toward ${
                        pumpTriggerSource === "auto" ? targetMoisture : 85
                      }% target before shutting off the simulated pump.`
                    : isLowMoisture
                      ? `Current reading (${moisture}%) is below the ${threshold}% threshold. Enable Auto Logic or trigger Manual Watering.`
                      : `Soil moisture (${moisture}%) exceeds the ${threshold}% threshold. Pump remains OFF to reduce water waste.`}
                </p>
              </div>
            </div>

            {pumpOn && (
              <div className="irlab-progress-wrap">
                <div className="irlab-progress-meta">
                  <span>Simulated Watering Progress</span>
                  <span>{wateringProgress}%</span>
                </div>
                <div className="irlab-progress-track">
                  <div
                    className="irlab-progress-fill"
                    style={{ width: `${wateringProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Live Readout Cards */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Telemetry Summary (Simulated)</h5>
              <span className="fdlab-panel-meta">Embedded C++ Logic</span>
            </div>
            <div className="shlab-status-grid">
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Soil Moisture</span>
                <strong className="fdlab-metric-value">{moisture}%</strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Threshold</span>
                <strong className="fdlab-metric-value">{threshold}%</strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Water Pump</span>
                <strong className="fdlab-metric-value">
                  {pumpOn ? "ON" : "OFF"}
                </strong>
              </div>
              <div className="fdlab-metric">
                <span className="fdlab-metric-label">Control Mode</span>
                <strong className="fdlab-metric-value">
                  {autoMode ? "Automatic" : "Manual"}
                </strong>
              </div>
            </div>
          </div>

          {/* Monitoring & Event Log */}
          <div className="fdlab-panel">
            <div className="fdlab-panel-head">
              <h5>Irrigation Monitoring Log</h5>
              <span className="fdlab-panel-meta">
                {eventLog.length} {eventLog.length === 1 ? "event" : "events"}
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
