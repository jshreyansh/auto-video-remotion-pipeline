/**
 * How Mobile Screen Works - ContentForge v3.1 (Test)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine } from "./src/components/engine";

// Audio: 36s = 1080 frames
const SLIDE_FRAMES = [140, 160, 180, 160, 160, 80];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with rich visual definitions
const SLIDES = [
  { 
    title: "HOW MOBILE SCREEN WORKS", 
    subtitle: "The glass that brings pixels to life. A complex dance of light and electricity.",
    color: "#00ff88",
    visualType: "CONCEPT",
    visualData: { icon: "📱", concept: "MOBILE SCREEN", description: "Liquid Crystal Display" }
  },
  { 
    title: "THE PIXEL MATRIX", 
    subtitle: "Millions of tiny dots called pixels form every image you see on screen.",
    color: "#ff00ff",
    visualType: "CLUSTER",
    visualData: { 
      items: [
        { icon: "⬛", label: "Red Sub-pixel" },
        { icon: "🟢", label: "Green Sub-pixel" },
        { icon: "🔵", label: "Blue Sub-pixel" },
        { icon: "🔴", label: "RGB Combo" },
        { icon: "📺", label: "Display" },
        { icon: "✨", label: "Image" },
      ],
      columns: 3
    }
  },
  { 
    title: "HOW IT WORKS", 
    subtitle: "Backlight shines through liquid crystals. They twist to control light intensity.",
    color: "#3498db",
    visualType: "PROCESS",
    visualData: { 
      steps: [
        "Backlight turns on",
        "Crystals align/twist",
        "Light passes through color filter",
        "Pixel displays color"
      ]
    }
  },
  { 
    title: "TWO MAIN TYPES", 
    subtitle: "LCD uses backlight. OLED each pixel emits its own light.",
    color: "#ff6600",
    visualType: "COMPARISON",
    visualData: { 
      left: { title: "LCD", icon: "📺" },
      right: { title: "OLED", icon: "💡" },
      leftColor: "#3498db",
      rightColor: "#ff6600"
    }
  },
  { 
    title: "WHY IT MATTERS", 
    subtitle: "OLED offers deeper blacks and better battery. LCD is cheaper to produce.",
    color: "#ffff00",
    visualType: "PARTS",
    visualData: { 
      parts: [
        { icon: "⚫", label: "True Black" },
        { icon: "🔋", label: "Battery" },
        { icon: "💰", label: "Cost" },
      ]
    }
  },
  { 
    title: "THE MAGIC", 
    subtitle: "60 times per second, your screen paints a new picture. Your brain sees motion.",
    color: "#ff00ff",
    visualType: "CONCEPT",
    visualData: { icon: "✨", concept: "60 FPS", description: "Your brain sees continuous motion" }
  },
];

// Visual renderer
const renderVisual = (slideIndex: number, slide: any): React.ReactNode => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 15;

  switch (visualType) {
    case "CONCEPT":
      return <Engine.ConceptBox concept={visualData.concept} icon={visualData.icon} description={visualData.description} color={color} startDelay={baseDelay} />;
    case "PROCESS":
      return <Engine.ProcessSteps steps={visualData.steps} color={color} startDelay={baseDelay} />;
    case "PARTS":
      return <Engine.PartDiagram parts={visualData.parts} color={color} startDelay={baseDelay} />;
    case "FLOW":
      return <Engine.DataFlow input={visualData.input} output={visualData.output} processName={visualData.processName} color={color} startDelay={baseDelay} />;
    case "COMPARISON":
      return <Engine.ComparisonBox left={visualData.left} right={visualData.right} leftColor={visualData.leftColor} rightColor={visualData.rightColor} startDelay={baseDelay} />;
    case "TIMELINE":
      return <Engine.Timeline phases={visualData.phases} color={color} startDelay={baseDelay} />;
    case "CLUSTER":
      return <Engine.IconCluster items={visualData.items} color={color} startDelay={baseDelay} columns={visualData.columns} />;
    default:
      return <div style={{ fontSize: 100 }}>📱</div>;
  }
};

// GlassCard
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

// Main component
const MobileScreenVideo = () => {
  const frame = useCurrentFrame();
  
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) { currentSlideIndex = i; break; }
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
      
      {/* Visual */}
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
      <div style={{ position: "absolute", top: 120, left: "50%", transform: "translateX(-50%)", zIndex: 10, maxWidth: 900 }}>
        <GlassCard glowColor={currentSlide.color}>
          <h1 style={{ color: currentSlide.color, fontSize: 44, fontWeight: "bold", fontFamily: "Arial", textAlign: "center", margin: 0, lineHeight: 1.2, opacity: titleOpacity }}>
            {currentSlide.title}
          </h1>
        </GlassCard>
      </div>
      
      {/* Subtitle */}
      <div style={{ position: "absolute", bottom: 120, left: "50%", transform: "translateX(-50%)", opacity: subOpacity * subOut, zIndex: 30, maxWidth: 900 }}>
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

export const MobileScreen = () => (
  <Composition id="MobileScreen" durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} component={MobileScreenVideo} />
);

registerRoot(MobileScreen);
export default MobileScreen;