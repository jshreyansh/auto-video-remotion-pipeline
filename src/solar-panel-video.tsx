/**
 * Solar Panel How It Works (v3.3)
 * 
 * Audio sync: TTS first, then calculate frames
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// SLIDE CONFIGURATION
// ============================================

// Total: ~33.3 seconds = 1000 frames (matched to audio)
const SLIDE_FRAMES = [130, 160, 170, 160, 150, 130, 100]; // 1000 frames = 33.3s

const SLIDES = [
  {
    title: "How Solar Panels Work",
    subtitle: "The science behind turning sunlight into electricity",
    color: "#ff9500",
    visualType: "CONCEPT",
    visualData: { icon: "☀️", concept: "Solar Energy" },
    bgImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
  },
  {
    title: "Photovoltaic Cells",
    subtitle: "Made from silicon, the semiconductor material that powers the world",
    color: "#007aff",
    visualType: "PARTS",
    visualData: {
      parts: [
        { icon: "🔲", label: "Silicon" },
        { icon: "⚡", label: "p-n Junction" },
        { icon: "🔌", label: "Contacts" }
      ]
    },
    bgImage: "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?w=800"
  },
  {
    title: "The Photon Effect",
    subtitle: "When light hits silicon, electrons break free from their atoms",
    color: "#ffcc00",
    visualType: "PROCESS",
    visualData: {
      steps: [
        "☀️ Photons from sunlight",
        "⚡ Strike silicon atoms",
        "🔓 Electrons released",
        "💧 Flow as current"
      ]
    },
    bgImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800"
  },
  {
    title: "Creating Current",
    subtitle: "Electrons flow through the circuit, creating direct current (DC)",
    color: "#30d158",
    visualType: "FLOW",
    visualData: {
      input: "Sunlight",
      processName: "Photovoltaic Effect",
      output: "Electricity (DC)"
    },
    bgImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
  },
  {
    title: "DC to AC Conversion",
    subtitle: "Inverters convert DC to AC - the electricity your home uses",
    color: "#bf5af2",
    visualType: "PROCESS",
    visualData: {
      steps: [
        "⚡ DC from panels",
        "🔄 Inverter transforms",
        "🏠 AC for home",
        "🌐 Grid connection"
      ]
    },
    bgImage: "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?w=800"
  },
  {
    title: "The Solar Array",
    subtitle: "Multiple panels work together to generate more power",
    color: "#64d2ff",
    visualType: "CLUSTER",
    visualData: {
      items: [
        { icon: "🔲", label: "Panel 1" },
        { icon: "🔲", label: "Panel 2" },
        { icon: "🔲", label: "Panel 3" },
        { icon: "🔲", label: "Panel 4" },
        { icon: "🔲", label: "Panel 5" },
        { icon: "🔲", label: "Panel 6" }
      ],
      columns: 3
    },
    bgImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800"
  },
  {
    title: "Clean Energy Future",
    subtitle: "Solar powers homes, businesses, and a sustainable tomorrow",
    color: "#32d74b",
    visualType: "CONCEPT",
    visualData: { icon: "🌍", concept: "Clean Energy" },
    bgImage: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800"
  }
];

const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// ============================================
// COMPONENTS
// ============================================

const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.3, children }) => {
  // Handle both local files AND remote URLs
  const isRemoteUrl = localImage && (localImage.startsWith('http://') || localImage.startsWith('https://'));
  
  return (
    <AbsoluteFill>
      {isRemoteUrl ? (
        <div style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${localImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: `brightness(${brightness})`,
        }} />
      ) : localImage ? (
        <div style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${localImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: `brightness(${brightness})`,
        }} />
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          background: fallbackPattern === "gradient" 
            ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
            : "#0a0a0a",
        }} />
      )}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0,0,0,0.6)",
      }} />
      {children}
    </AbsoluteFill>
  );
};

const GlassCard = ({ children, glowColor = "#00ff88" }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 40,
  }}>
    {children}
  </div>
);

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, #00ff88, #00cc66)`, boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

// ============================================
// VISUAL RENDERER
// ============================================

const RenderVisual = ({ slideIndex, slide }) => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 10;

  switch (visualType) {
    case "CONCEPT":
      return (
        <Engine.ConceptBox
          concept={visualData.concept || "Concept"}
          icon={visualData.icon || "💡"}
          description={visualData.description}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "PROCESS":
      return (
        <Engine.ProcessSteps
          steps={visualData.steps || ["Step 1", "Step 2", "Step 3"]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "PARTS":
      return (
        <Engine.PartDiagram
          parts={visualData.parts || [{ icon: "🔧", label: "Part 1" }]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "FLOW":
      return (
        <Engine.DataFlow
          input={visualData.input || "Input"}
          output={visualData.output || "Output"}
          processName={visualData.processName || "Process"}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "CLUSTER":
      return (
        <Engine.IconCluster
          items={visualData.items || [{ icon: "📦", label: "Item" }]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
          columns={visualData.columns || 3}
        />
      );

    default:
      return (
        <div style={{ fontSize: 100, opacity: 0.8 }}>
          {visualData?.icon || "📺"}
        </div>
      );
  }
};

// ============================================
// MAIN COMPONENT
// ============================================

const SolarVideo = () => {
  const frame = useCurrentFrame();
  
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) {
      currentSlideIndex = i;
      break;
    }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  const currentSlide = SLIDES[currentSlideIndex];
  const slideLocalFrame = frame - frameOffset;
  const slideDuration = SLIDE_FRAMES[currentSlideIndex];
  
  const titleOpacity = Math.min(1, slideLocalFrame / 30);
  const subOpacity = Math.min(1, (slideLocalFrame - 15) / 25);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 20)) / 20);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <ImageBackground 
        localImage={currentSlide.bgImage}
        fallbackPattern="gradient"
        brightness={0.3}
      >
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Title - AT TOP */}
      <div style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: "translateX(-50%)",
        width: 1000,
        height: 800,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 20,
        zIndex: 5,
      }}>
        <div style={{ marginBottom: 60 }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color,
              fontSize: 48,
              fontWeight: "bold",
              fontFamily: "Arial",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.2,
              opacity: titleOpacity,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* Visual - IN MIDDLE */}
        <div style={{
          position: "absolute",
          top: 560,
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1000,
          height: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <RenderVisual slideIndex={currentSlideIndex} slide={currentSlide} />
        </div>
      </div>
      
      {/* Subtitle - AT BOTTOM */}
      <div style={{ 
        position: "absolute", 
        bottom: 120, 
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subOpacity * subOut, 
        zIndex: 30,
        maxWidth: 900,
      }}>
        <GlassCard>
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* Progress Bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const SolarVideoComposition = () => (
  <Composition
    id="SolarVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={SolarVideo}
  />
);

registerRoot(SolarVideoComposition);
