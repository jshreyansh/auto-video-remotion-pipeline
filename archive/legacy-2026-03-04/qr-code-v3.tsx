/**
 * How QR Code Works - ContentForge v3.1
 * Testing rich visual components
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine, Point } from "./src/components/engine";

// Frame timing - audio is 43s = 1290 frames
const SLIDE_FRAMES = [160, 190, 210, 200, 210, 190, 140];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with rich visual definitions
const SLIDES = [
  { 
    title: "WHAT IS A QR CODE?", 
    subtitle: "Quick Response. A machine-readable code made of black squares on a white background.",
    color: "#00ff88",
    visualType: "CONCEPT",
    visualData: { icon: "📱", concept: "QR CODE", description: "Quick Response - 2D barcode" }
  },
  { 
    title: "HOW IT STORES DATA", 
    subtitle: "Data is stored in both the pattern of squares and the error correction codes built into it.",
    color: "#ff00ff",
    visualType: "CLUSTER",
    visualData: { 
      items: [
        { icon: "⬛", label: "Data Bits" },
        { icon: "🔒", label: "Error Code" },
        { icon: "📍", label: "Position" },
        { icon: "⏱️", label: "Timing" },
        { icon: "📐", label: "Format" },
        { icon: "🔢", label: "Version" },
      ],
      columns: 3
    }
  },
  { 
    title: "THE THREE MAIN PARTS", 
    subtitle: "Position markers tell the scanner where the code begins. Data follows a specific grid pattern.",
    color: "#3498db",
    visualType: "PARTS",
    visualData: { 
      parts: [
        { icon: "🔲", label: "Finder\nPatterns" },
        { icon: "⛓️", label: "Timing\nPatterns" },
        { icon: "📊", label: "Data\nModules" },
      ]
    }
  },
  { 
    title: "ERROR CORRECTION", 
    subtitle: "QR codes can recover up to 30% of damaged data. That's why you can still scan a scratched code.",
    color: "#ff6600",
    visualType: "COMPARISON",
    visualData: { 
      left: { title: "Damaged", icon: "💔" },
      right: { title: "Scannable", icon: "✅" },
      leftColor: "#ff4444",
      rightColor: "#44ff44"
    }
  },
  { 
    title: "TYPES OF DATA", 
    subtitle: "QR codes can store URLs, text, contact info, WiFi credentials, and even cryptocurrency addresses.",
    color: "#ffff00",
    visualType: "CLUSTER",
    visualData: { 
      items: [
        { icon: "🔗", label: "URLs" },
        { icon: "📝", label: "Text" },
        { icon: "👤", label: "Contact" },
        { icon: "📶", label: "WiFi" },
        { icon: "💰", label: "Crypto" },
        { icon: "🎫", label: "Tickets" },
      ],
      columns: 3
    }
  },
  { 
    title: "WHY IT'S SO FAST", 
    subtitle: "Unlike barcodes scanned one by one, QR codes are read all at once from a 2D matrix.",
    color: "#00ff88",
    visualType: "COMPARISON",
    visualData: { 
      left: { title: "1D Barcode", icon: "📶" },
      right: { title: "2D QR Code", icon: "📱" },
      leftColor: "#ff8800",
      rightColor: "#00ff88"
    }
  },
  { 
    title: "THE MAGIC", 
    subtitle: "It transforms physical objects into digital doors. Scan a square, open a world.",
    color: "#ff00ff",
    visualType: "CONCEPT",
    visualData: { icon: "✨", concept: "DIGITAL DOOR", description: "Scan a square, open a world" }
  },
];

// ============================================
// VISUAL RENDERER
// ============================================

const renderVisual = (slideIndex: number, slide: any): React.ReactNode => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 15;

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
          steps={visualData.steps || []}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    case "PARTS":
      return (
        <Engine.PartDiagram
          parts={visualData.parts || []}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    case "FLOW":
      return (
        <Engine.DataFlow
          input={visualData.input || "In"}
          output={visualData.output || "Out"}
          processName={visualData.processName || "Process"}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    case "COMPARISON":
      return (
        <Engine.ComparisonBox
          left={visualData.left || { title: "A", icon: "🔴" }}
          right={visualData.right || { title: "B", icon: "🟢" }}
          leftColor={visualData.leftColor || "#ff4444"}
          rightColor={visualData.rightColor || "#44ff44"}
          position={{ x: 500, y: 480 }}
          startDelay={baseDelay}
        />
      );
    case "TIMELINE":
      return (
        <Engine.Timeline
          phases={visualData.phases || []}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    case "CLUSTER":
      return (
        <Engine.IconCluster
          items={visualData.items || []}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
          columns={visualData.columns || 3}
        />
      );
    default:
      return <div style={{ fontSize: 100 }}>📱</div>;
  }
};

// ============================================
// STANDARD COMPONENTS
// ============================================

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
// MAIN COMPONENT
// ============================================

const QRCodeVideo = () => {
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
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}15 0%, transparent 50%)`,
      }} />
      
      {/* Visual container */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 1000,
        height: 800,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 5,
      }}>
        {renderVisual(currentSlideIndex, currentSlide)}
      </div>
      
      {/* Title */}
      <div style={{
        position: "absolute",
        top: 120,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10,
        maxWidth: 900,
      }}>
        <GlassCard glowColor={currentSlide.color}>
          <h1 style={{
            color: currentSlide.color,
            fontSize: 44,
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
      
      {/* Subtitle */}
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
          <span style={{ fontSize: 30, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const QRCode = () => (
  <Composition
    id="QRCode"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={QRCodeVideo}
  />
);

registerRoot(QRCode);
export default QRCode;