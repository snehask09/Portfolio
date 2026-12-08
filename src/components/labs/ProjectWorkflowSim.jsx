import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Info,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import "./ProjectLabs.css";

const WORKFLOW_DEFINITIONS = {
  "ecommerce-website": {
    subtitle:
      "Sequential client-side walkthrough of the responsive storefront flow across React.js, Node.js, Express, and MongoDB.",
    stages: [
      {
        id: "browse",
        title: "Product Browsing",
        layer: "React.js Storefront",
        description:
          "Visitor explores the structured product grid with responsive layouts, pricing, and clear visual hierarchy.",
        operation:
          "Simulated UI render: catalog cards displayed across desktop and mobile viewports.",
        log: "Storefront catalog rendered with responsive product cards.",
      },
      {
        id: "filter",
        title: "Category Filtering",
        layer: "React.js State & API Query",
        description:
          "Visitor narrows the catalog by category to locate relevant items without leaving the storefront view.",
        operation:
          "Simulated filter transition: catalog scoped to selected category view.",
        log: "Category filter applied; visible product list updated.",
      },
      {
        id: "select",
        title: "Product Selection",
        layer: "Product Details View",
        description:
          "Visitor opens product details to inspect item specifications, description, and pricing before adding to cart.",
        operation:
          "Simulated inspection: detailed product card opened with price and specs.",
        log: "Product details view opened for selected catalog item.",
      },
      {
        id: "cart",
        title: "Cart Management",
        layer: "Shopping Cart State",
        description:
          "Visitor adds items, updates quantities, or removes products while subtotal, shipping, and total recalculate automatically.",
        operation:
          "Simulated cart sync: item count, subtotal, and estimated total recalculated.",
        log: "Shopping cart updated with live quantity and subtotal totals.",
      },
      {
        id: "checkout",
        title: "Simulated Checkout",
        layer: "Order Confirmation Flow",
        description:
          "Visitor completes a client-side simulated order review displaying items, quantities, and totals (no real payment processed).",
        operation:
          "Simulated confirmation: demo order summary generated client-side.",
        log: "Simulated checkout confirmation generated with demo reference ID.",
      },
    ],
  },
  "elderly-fall-detection": {
    subtitle:
      "Sequential simulated pipeline from HLK-LD2450 mmWave sensing through ESP32-S3, Python Scikit-learn Random Forest classification, and alert outputs.",
    stages: [
      {
        id: "radar",
        title: "Radar Detection",
        layer: "HLK-LD2450 mmWave Radar",
        description:
          "The contactless 24GHz mmWave radar monitors movement inside the room without cameras or wearables.",
        operation:
          "Simulated capture: contactless motion echo detected within radar field.",
        log: "HLK-LD2450 radar detected sample target movement in monitored zone.",
      },
      {
        id: "acquire",
        title: "Data Acquisition",
        layer: "ESP32-S3 Microcontroller",
        description:
          "ESP32-S3 ingests spatial and motion telemetry frames from the HLK-LD2450 radar module.",
        operation:
          "Simulated frame read: spatial coordinates and motion velocity sampled.",
        log: "ESP32-S3 acquired raw spatial and motion telemetry frame.",
      },
      {
        id: "features",
        title: "Feature Processing",
        layer: "Python Data Pipeline",
        description:
          "Spatial and kinematic inputs (X, Y, speed, resolution, distance, and angle) are structured as model features.",
        operation:
          "Simulated feature vector: [X, Y, speed, resolution, distance, angle] prepared.",
        log: "Processed 6 radar features (X, Y, speed, resolution, distance, angle).",
      },
      {
        id: "predict",
        title: "AI Prediction",
        layer: "Python · Scikit-learn Random Forest",
        description:
          "The Random Forest classifier evaluates the activity sample to distinguish normal activities from a potential fall.",
        operation:
          "Simulated inference: activity sample evaluated as Normal, Warning, or Fall Alert.",
        log: "Simulated Random Forest classifier completed activity evaluation.",
      },
      {
        id: "alert",
        title: "Alert Generation",
        layer: "ESP32-S3 LEDs & Buzzer",
        description:
          "Green LED indicates normal status, while a fall prediction triggers the Red LED and buzzer for immediate notification.",
        operation:
          "Simulated hardware signal: LED status updated and buzzer triggered on fall alert.",
        log: "ESP32-S3 alert outputs updated (Green LED normal / Red LED + Buzzer alert).",
      },
      {
        id: "monitor",
        title: "Dashboard Monitoring",
        layer: "Event Log & Status View",
        description:
          "Detected status transitions and sample radar readings are surfaced in the monitoring log for review.",
        operation:
          "Simulated monitoring sync: status badge and timestamped log entry updated.",
        log: "Monitoring console updated with latest simulated classification event.",
      },
    ],
  },
  "smart-helmet": {
    subtitle:
      "Sequential conceptual walkthrough grounded strictly in the documented Smart Helmet 2.0 architecture and rider-safety flow.",
    stages: [
      {
        id: "integration",
        title: "Hardware & Software Integration",
        layer: "System Architecture",
        description:
          "Unified system architecture links the compact helmet prototype hardware layer with its software monitoring stack.",
        operation:
          "Conceptual stage: helmet prototype hardware and software layers initialized.",
        log: "Hardware and software subsystems verified online in conceptual flow.",
      },
      {
        id: "monitoring",
        title: "Real-Time Monitoring",
        layer: "Rider Safety Layer",
        description:
          "The prototype continuously monitors rider status as an affordable, compact smart-mobility and healthcare safety unit.",
        operation:
          "Conceptual stage: continuous rider-safety status monitoring active.",
        log: "Real-time rider safety monitoring active.",
      },
      {
        id: "crash-logic",
        title: "Crash Detection Logic",
        layer: "Safety Evaluation",
        description:
          "Integrated crash detection logic evaluates safety conditions to identify a potential crash event.",
        operation:
          "Conceptual stage: crash detection logic checks for anomaly conditions.",
        log: "Crash detection logic evaluated rider event status.",
      },
      {
        id: "iot-sync",
        title: "IoT Connectivity & Data Logging",
        layer: "Node.js · MongoDB",
        description:
          "IoT connectivity transmits monitoring updates to the Node.js and MongoDB backend architecture for event tracking.",
        operation:
          "Conceptual stage: simulated event record routed via IoT link to Node.js / MongoDB.",
        log: "IoT link delivered simulated monitoring update to Node.js / MongoDB layer.",
      },
      {
        id: "response",
        title: "Emergency Response Support",
        layer: "Smart Cities & Healthcare",
        description:
          "When crash detection logic fires, the connected workflow supports faster emergency response coordination.",
        operation:
          "Conceptual stage: emergency response alert status flagged in monitoring view.",
        log: "Faster emergency response support workflow flagged (conceptual simulation).",
      },
    ],
  },
  "smart-auto-irrigation": {
    subtitle:
      "Sequential simulated cycle illustrating Embedded C++ automation on NodeMCU ESP8266 with soil moisture sensing and Blynk monitoring.",
    stages: [
      {
        id: "sense",
        title: "Soil Moisture Sensing",
        layer: "Soil Moisture Sensors",
        description:
          "Soil moisture sensors measure the current moisture level in the plant bed.",
        operation:
          "Simulated sensor poll: moisture reading sampled from soil probe.",
        log: "Soil moisture sensor captured sample hydration percentage.",
      },
      {
        id: "process",
        title: "Data Processing",
        layer: "NodeMCU ESP8266 · Embedded C++",
        description:
          "NodeMCU ESP8266 reads and formats the sensor signal inside the Embedded C++ control loop.",
        operation:
          "Simulated firmware read: sensor input mapped to moisture percentage.",
        log: "NodeMCU ESP8266 processed soil moisture reading via Embedded C++.",
      },
      {
        id: "threshold",
        title: "Threshold Evaluation",
        layer: "Automation Logic",
        description:
          "Embedded C++ compares current soil moisture against the configured minimum threshold.",
        operation:
          "Simulated comparison: evaluating moisture level against target threshold.",
        log: "Automation logic compared moisture level against configured threshold.",
      },
      {
        id: "activate",
        title: "Irrigation Activation",
        layer: "Simulated Water Pump",
        description:
          "When soil moisture falls below the threshold, the automation logic turns the simulated water pump ON.",
        operation:
          "Simulated relay output: pump switched ON to begin automated watering.",
        log: "Low moisture confirmed — simulated irrigation pump activated.",
      },
      {
        id: "monitor",
        title: "Moisture Monitoring",
        layer: "Blynk App (Simulated)",
        description:
          "Rising soil moisture and active watering progress are monitored through the Blynk App interface.",
        operation:
          "Simulated telemetry sync: live moisture rise and pump status reflected in UI.",
        log: "Simulated Blynk monitor displayed rising soil hydration progress.",
      },
      {
        id: "deactivate",
        title: "Pump Deactivation",
        layer: "Water-Saving Cutoff",
        description:
          "Once target soil moisture is reached, the system turns the simulated pump OFF to prevent water waste.",
        operation:
          "Simulated cutoff: target moisture reached, pump switched OFF.",
        log: "Target moisture achieved — simulated pump turned OFF automatically.",
      },
    ],
  },
};

function formatTimeStamp() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export default function ProjectWorkflowSim({ project }) {
  const shouldReduceMotion = useReducedMotion();
  const definition =
    WORKFLOW_DEFINITIONS[project.id] || WORKFLOW_DEFINITIONS["ecommerce-website"];
  const stages = definition.stages;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [eventLog, setEventLog] = useState(() => [
    {
      id: `${project.id}-wf-0`,
      stageNum: 1,
      time: formatTimeStamp(),
      text: stages[0].log,
    },
  ]);

  // Auto-advance sequentially at a comfortable pace; pause naturally at completion
  useEffect(() => {
    if (!isPlaying) return undefined;

    if (activeIndex >= stages.length - 1) {
      return undefined;
    }

    const delayMs = shouldReduceMotion ? 2600 : 2350;
    const timerId = window.setTimeout(() => {
      const nextIndex = activeIndex + 1;
      setActiveIndex(nextIndex);
      setEventLog((prev) => [
        {
          id: `${project.id}-wf-${nextIndex}-${Date.now()}`,
          stageNum: nextIndex + 1,
          time: formatTimeStamp(),
          text: stages[nextIndex].log,
        },
        ...prev.slice(0, 6),
      ]);
    }, delayMs);

    return () => window.clearTimeout(timerId);
  }, [isPlaying, activeIndex, stages, project.id, shouldReduceMotion]);

  const handleTogglePlay = () => {
    if (!isPlaying && activeIndex >= stages.length - 1) {
      handleReplay();
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setActiveIndex(0);
    setIsPlaying(true);
    setEventLog([
      {
        id: `${project.id}-replay-${Date.now()}`,
        stageNum: 1,
        time: formatTimeStamp(),
        text: `Replayed simulation — ${stages[0].log}`,
      },
    ]);
  };

  const handleManualSelect = (index) => {
    setIsPlaying(false);
    setActiveIndex(index);
    setEventLog((prev) => [
      {
        id: `${project.id}-manual-${index}-${Date.now()}`,
        stageNum: index + 1,
        time: formatTimeStamp(),
        text: `Inspected Stage ${index + 1}: ${stages[index].title} — ${stages[index].log}`,
      },
      ...prev.slice(0, 6),
    ]);
  };

  const activeStage = stages[activeIndex];
  const progressPercent = Math.round(((activeIndex + 1) / stages.length) * 100);
  const isCompleted = activeIndex === stages.length - 1;

  return (
    <div className="plab-root">
      <div className="plab-header">
        <div className="plab-header-copy">
          <span className="plab-kicker">
            AUTOMATIC WORKFLOW SIMULATION · {project.shortTitle.toUpperCase()}
          </span>
          <h4 className="plab-title">End-to-End System Workflow</h4>
          <p className="plab-subtitle">{definition.subtitle}</p>
        </div>

        <div className="wflab-controls">
          <button
            type="button"
            className="plab-reset-btn wflab-play-btn"
            onClick={handleTogglePlay}
            aria-label={
              isPlaying && !isCompleted
                ? "Pause workflow simulation"
                : "Resume workflow simulation"
            }
          >
            {isPlaying && !isCompleted ? (
              <>
                <Pause size={14} aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={14} aria-hidden="true" />
                <span>{isCompleted ? "Play Again" : "Resume"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="plab-reset-btn"
            onClick={handleReplay}
            aria-label="Replay workflow simulation from stage 1"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      <div className="plab-sim-notice" role="note">
        <Info size={15} aria-hidden="true" />
        <span>
          <strong>Simulated workflow walkthrough:</strong> Demonstrates stage
          progression based on documented project architecture. Click any stage
          below to inspect it manually, or use Pause / Replay anytime.
        </span>
      </div>

      {/* Progress Strip */}
      <div className="wflab-progress-card">
        <div className="wflab-progress-top">
          <span className="wflab-stage-counter">
            Stage {activeIndex + 1} of {stages.length} ·{" "}
            <strong>{activeStage.title}</strong>
          </span>
          <span className="wflab-progress-pct">{progressPercent}%</span>
        </div>
        <div className="wflab-progress-track" aria-hidden="true">
          <div
            className="wflab-progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Sequential Stage Pipeline with Animated Connectors */}
      <div
        className="wflab-pipeline"
        role="tablist"
        aria-label={`${project.title} workflow stages`}
      >
        {stages.map((stage, idx) => {
          const state =
            idx < activeIndex
              ? "completed"
              : idx === activeIndex
                ? "active"
                : "upcoming";
          const showConnector = idx < stages.length - 1;
          const connectorFilled = idx < activeIndex;

          return (
            <div key={stage.id} className="wflab-node-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={state === "active"}
                className={`wflab-node is-${state}`}
                onClick={() => handleManualSelect(idx)}
              >
                <span className="wflab-node-badge" aria-hidden="true">
                  {state === "completed" ? (
                    <Check size={13} strokeWidth={2.5} />
                  ) : (
                    String(idx + 1).padStart(2, "0")
                  )}
                </span>
                <span className="wflab-node-copy">
                  <span className="wflab-node-title">{stage.title}</span>
                  <span className="wflab-node-state">
                    {state === "completed"
                      ? "Completed"
                      : state === "active"
                        ? "Active Stage"
                        : "Upcoming"}
                  </span>
                </span>
              </button>

              {showConnector && (
                <div
                  className={`wflab-connector ${
                    connectorFilled ? "is-filled" : ""
                  }`}
                  aria-hidden="true"
                >
                  <span className="wflab-connector-fill" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Stage Detail + Event Log */}
      <div className="wflab-bottom-grid">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            className="wflab-detail-card"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.24 }}
            aria-live="polite"
          >
            <div className="wflab-detail-meta">
              <span className="wflab-detail-step">
                STAGE {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(stages.length).padStart(2, "0")}
              </span>
              <span className="wflab-detail-sep" aria-hidden="true">
                ·
              </span>
              <span className="wflab-detail-layer">{activeStage.layer}</span>
            </div>

            <h5 className="wflab-detail-title">{activeStage.title}</h5>
            <p className="wflab-detail-desc">{activeStage.description}</p>

            <div className="wflab-operation-box">
              <span className="wflab-operation-label">Simulated Operation</span>
              <p className="wflab-operation-text">{activeStage.operation}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="fdlab-panel">
          <div className="fdlab-panel-head">
            <h5>Workflow Event Log</h5>
            <span className="fdlab-panel-meta">
              {isPlaying && !isCompleted ? "Auto-Running" : isCompleted ? "Cycle Complete" : "Paused"}
            </span>
          </div>
          <ul className="plab-log-list" aria-live="polite">
            {eventLog.map((entry) => (
              <li key={entry.id} className="plab-log-item is-normal">
                <span className="plab-log-time">
                  S{entry.stageNum} · {entry.time}
                </span>
                <span className="plab-log-text">{entry.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
