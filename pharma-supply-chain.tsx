/**
 * Pharma Supply Chain - Educational Video
 * 8 slides • Dynamic timing • Portrait mode
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const SLIDE_COUNT = 8;

// Dynamic durations synced to 45s audio
const SLIDE_FRAMES = [169, 169, 169, 169, 169, 169, 169, 170];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 1353

// Slide titles
const TITLES = [
  "PHARMA SUPPLY CHAIN",
  "Drug Discovery",
  "Manufacturing",
  "Quality Control",
  "Distribution",
  "Wholesale & Logistics",
  "Pharmacy & Dispensing",
  "Patient & Regulation"
];

// Subtitle text
const SUBTITLES = [
  "How your medicine travels from factory to your hands.",
  "Pharmaceutical companies invest billions in research and development. This phase can take over a decade.",
  "Drugs are produced in specialized facilities under strict quality controls. Every batch must meet safety standards.",
  "Quality control teams test each batch extensively. This ensures purity, potency, and safety before distribution.",
  "Distribution centers store and ship medicines nationwide. Cold chain logistics keep temperature-sensitive drugs effective.",
  "Wholesale distributors connect manufacturers to healthcare facilities. They manage complex logistics across wide areas.",
  "Hospitals and pharmacies dispense to patients. Pharmacists counsel on proper usage and potential interactions.",
  "The FDA regulates the entire supply chain. Traceability ensures safety and fights counterfeit drugs."
];

// Background colors per slide for visual variety
const COLORS = [
  "#1a237e", // Deep blue
  "#00695c", // Teal
  "#1565c0", // Blue
  "#2e7d32", // Green
  "#6a1b9a", // Purple
  "#c62828", // Red
  "#ef6c00", // Orange
  "#37474f"  // Dark grey
];

const PharmaSupplyChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find current slide
  let cumulativeFrames = 0;
  let currentSlide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulativeFrames + SLIDE_FRAMES[i]) {
      currentSlide = i;
      break;
    }
    cumulativeFrames += SLIDE_FRAMES[i];
  }

  const slideFrame = frame - cumulativeFrames;
  const duration = SLIDE_FRAMES[currentSlide];

  // Animations
  const fadeIn = interpolate(slideFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(slideFrame, [duration - 25, duration], [1, 0], { extrapolateRight: "clamp" });
  const subtitleIn = interpolate(slideFrame, [30, 60], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(slideFrame, [duration - 50, duration - 20], [1, 0], { extrapolateRight: "clamp" });
  const scale = interpolate(slideFrame, [0, 30], [0.9, 1], { extrapolateRight: "clamp" });
  const opacity = fadeIn * fadeOut;

  return (
    <div style={{ width, height, backgroundColor: COLORS[currentSlide], position: "relative", overflow: "hidden" }}>
      {/* Background gradient */}
      <div style={{ 
        position: "absolute", 
        top: 0, 
        left: 0, 
        width: "100%", 
        height: "100%", 
        background: `linear-gradient(135deg, ${COLORS[currentSlide]} 0%, #0a0a0a 100%)`,
        opacity 
      }} />

      {/* Animated background circles */}
      <div style={{
        position: "absolute",
        top: "-20%",
        right: "-20%",
        width: "80%",
        height: "80%",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.05)",
        transform: `scale(${scale})`,
        opacity: fadeIn
      }} />
      <div style={{
        position: "absolute",
        bottom: "-30%",
        left: "-30%",
        width: "100%",
        height: "100%",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.03)",
        transform: `scale(${scale * 1.2})`,
        opacity: fadeIn
      }} />

      {/* Title */}
      <div style={{ 
        position: "absolute", 
        top: 80, 
        left: 30, 
        right: 30,
        fontSize: 28, 
        color: "#ffffff", 
        fontFamily: "Geist, sans-serif", 
        fontWeight: "bold",
        letterSpacing: "0.05em",
        textTransform: "uppercase",
        textAlign: "center",
        opacity: fadeIn,
        zIndex: 20
      }}>
        {TITLES[currentSlide]}
      </div>

      {/* Slide indicator */}
      <div style={{ 
        position: "absolute", 
        top: 20, 
        right: 30, 
        fontSize: 14, 
        color: "rgba(255,255,255,0.6)", 
        fontFamily: "Geist, sans-serif", 
        zIndex: 20 
      }}>
        {currentSlide + 1}/{SLIDE_COUNT}
      </div>

      {/* Progress bar */}
      <div style={{ 
        position: "absolute", 
        bottom: 0, 
        left: 0, 
        height: 4, 
        width: `${(frame / TOTAL_FRAMES) * 100}%`, 
        backgroundColor: "#ff6b35", 
        zIndex: 30 
      }} />

      {/* Visual icon area - simple geometric representation */}
      <div style={{ 
        position: "absolute", 
        top: "50%", 
        left: "50%", 
        transform: "translate(-50%, -50%)",
        width: 300,
        height: 300,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeIn
      }}>
        {/* Number circle */}
        <div style={{
          width: 200,
          height: 200,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "3px solid rgba(255,255,255,0.3)"
        }}>
          <span style={{ fontSize: 80, color: "#ffffff", fontFamily: "Geist, sans-serif", fontWeight: "bold" }}>
            {currentSlide + 1}
          </span>
        </div>
      </div>

      {/* Subtitle overlay */}
      <div style={{ 
        position: "absolute", 
        bottom: 120,
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subtitleIn * subtitleOut, 
        backgroundColor: "rgba(0,0,0,0.7)", 
        padding: "16px 24px",
        borderRadius: 12,
        maxWidth: "90%",
        zIndex: 30
      }}>
        <span style={{ fontSize: 20, color: "#ffffff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
          {SUBTITLES[currentSlide]}
        </span>
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="PharmaSupplyChain"
    component={PharmaSupplyChain}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));