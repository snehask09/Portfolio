/* =========================================================
   VERIFIED PORTFOLIO PROJECTS DATA
   Authoritative source: Sneha S Khatawakar's resume.
   Structured modularly to support Horizontal Showcase (Phase 1),
   Interactive Labs (Phase 2), Workflow Simulations (Phase 3),
   and Engineering Notes (Phase 4) without fabricating details.
========================================================= */

export const PROJECTS = [
  {
    id: "ecommerce-website",
    number: "01",
    shortTitle: "E-Commerce",
    title: "E-Commerce Website",
    role: "Full-Stack Developer",
    duration: "September 2026 – Present",
    category: "Full-Stack Web Development",
    description:
      "Designed and developed a responsive e-commerce website featuring product browsing, categories, filtering, product details and shopping cart functionality. Implemented interactive features and responsive layouts while developing and testing the application.",
    overview:
      "A responsive full-stack e-commerce web application built with React.js, Node.js, Express, and MongoDB to support structured product discovery, detailed product views, and a complete shopping cart flow.",
    features: [
      "Product browsing and categories",
      "Product filtering",
      "Product details view",
      "Shopping cart functionality",
      "Interactive features and responsive layouts",
    ],
    tech: ["React.js", "Node.js", "Express", "MongoDB"],
    contribution:
      "Designed and developed the full-stack e-commerce application, implemented interactive features and responsive layouts, and tested the application across core shopping workflows.",
    iconKey: "shopping-bag",
    visualLabel: "FULL-STACK WEB",
    visualValue: "E-Commerce Store",
    visualDetail: "Full-Stack Developer · Sep 2026 – Present",
    accent: "lavender",
    layout: "editorial-a",
    artwork: "storefront",
    githubUrl: null,
    liveUrl: null,
    docsUrl: null,
  },
  {
    id: "elderly-fall-detection",
    number: "02",
    shortTitle: "Fall Detection",
    title: "AI-Enabled Contactless Elderly Fall Detection System",
    role: "IoT & Machine Learning Developer",
    duration: "August 2026 – Present",
    category: "AI / IoT / Machine Learning",
    description:
      "Designed and developed a contactless fall detection system using ESP32-S3 and HLK-LD2450 mmWave radar to monitor elderly activities and detect potential falls in real time. Processed radar-based spatial and motion data, collected activity samples and developed a machine learning pipeline for activity classification and fall detection. Integrated a buzzer alert system with the ESP32-S3 to provide immediate notification upon fall detection.",
    overview:
      "A contactless elderly monitoring and real-time fall detection system built with ESP32-S3 and the HLK-LD2450 mmWave radar sensor, combining spatial motion sensing with a machine learning pipeline and immediate buzzer alerting.",
    workflow: [
      "HLK-LD2450 mmWave radar monitors elderly activities and captures spatial and motion data.",
      "Radar-based spatial and motion readings are processed and collected as activity samples.",
      "A Python machine learning pipeline classifies activities and detects potential falls in real time.",
      "A buzzer alert system integrated with the ESP32-S3 delivers immediate notification upon fall detection.",
    ],
    features: [
      "Contactless elderly activity monitoring",
      "Real-time fall detection",
      "Radar-based spatial and motion data processing",
      "Machine learning pipeline for activity classification and fall detection",
      "ESP32-S3 buzzer alert system for immediate notification",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "ESP32-S3",
      "HLK-LD2450 mmWave Radar Sensor",
    ],
    contribution:
      "Designed and developed the contactless fall detection system, processed radar-based spatial and motion data, collected activity samples, developed the machine learning pipeline, and integrated the ESP32-S3 buzzer alert system.",
    iconKey: "activity",
    visualLabel: "LIVE MONITORING",
    visualValue: "Fall Detection",
    visualDetail: "IoT & ML Developer · Aug 2026 – Present",
    accent: "sage",
    layout: "editorial-b",
    artwork: "radar",
    githubUrl: null,
    liveUrl: null,
    docsUrl: null,
  },
  {
    id: "smart-helmet",
    number: "03",
    shortTitle: "Smart Helmet 2.0",
    title: "Smart Helmet 2.0 – Human-Tech Synergy",
    role: "Innovation Lead",
    duration: "November 2025 – December 2025",
    category: "IoT / Smart Mobility",
    description:
      "Designed system architecture and integrated hardware and software, developing crash detection logic and ensuring IoT connectivity. Enhanced rider safety with faster emergency response, real-time monitoring and a compact, affordable prototype for smart cities and healthcare.",
    overview:
      "A human-tech synergy rider-safety prototype that integrates hardware and software with crash detection logic and IoT connectivity to enable faster emergency response and real-time monitoring.",
    architecture:
      "Designed the end-to-end system architecture integrating hardware and software components, crash detection logic, and IoT connectivity backed by Node.js and MongoDB.",
    features: [
      "Crash detection logic",
      "Hardware and software integration",
      "IoT connectivity and real-time monitoring",
      "Faster emergency response support",
      "Compact, affordable prototype for smart cities and healthcare",
    ],
    tech: ["Node.js", "MongoDB"],
    contribution:
      "Served as Innovation Lead — designed the system architecture, integrated hardware and software, developed crash detection logic, and ensured IoT connectivity.",
    results:
      "Enhanced rider safety with faster emergency response, real-time monitoring, and a compact, affordable prototype tailored for smart cities and healthcare.",
    iconKey: "shield",
    visualLabel: "SMART MOBILITY",
    visualValue: "Smart Helmet 2.0",
    visualDetail: "Innovation Lead · Nov 2025 – Dec 2025",
    accent: "peach",
    layout: "editorial-c",
    artwork: "network",
    githubUrl: null,
    liveUrl: null,
    docsUrl: null,
  },
  {
    id: "smart-auto-irrigation",
    number: "04",
    shortTitle: "Auto Irrigation",
    title: "Smart Auto Irrigation for Plants",
    role: "Team Leader",
    duration: "July 2025 – October 2025",
    category: "IoT / Embedded Systems",
    description:
      "Developed automation logic in Embedded C++, integrating hardware and software components, and conducted thorough testing and debugging. Implemented an automated watering system based on soil data, achieving reduced water waste and minimized manual effort.",
    overview:
      "An automated plant watering system built with NodeMCU ESP8266, soil sensors, Embedded C++, and the Blynk App that uses soil data to automate irrigation efficiently.",
    architecture:
      "Integrated soil sensors and NodeMCU ESP8266 hardware with Embedded C++ automation logic and Blynk App connectivity, validated through thorough testing and debugging.",
    features: [
      "Automated watering driven by soil data",
      "Embedded C++ automation logic",
      "NodeMCU ESP8266 and soil sensor integration",
      "Blynk App connectivity",
    ],
    tech: ["Embedded C++", "NodeMCU ESP8266", "Soil Sensors", "Blynk App"],
    contribution:
      "Served as Team Leader — developed automation logic in Embedded C++, integrated hardware and software components, and conducted thorough testing and debugging.",
    results:
      "Implemented an automated soil-data-based watering system that reduced water waste and minimized manual effort.",
    iconKey: "sprout",
    visualLabel: "EMBEDDED IOT",
    visualValue: "Auto Irrigation",
    visualDetail: "Team Leader · Jul 2025 – Oct 2025",
    accent: "gold",
    layout: "editorial-d",
    artwork: "editorial",
    githubUrl: null,
    liveUrl: null,
    docsUrl: null,
  },
];
