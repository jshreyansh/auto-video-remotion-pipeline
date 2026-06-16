/**
 * 7 Sins of Man - ContentForge Video (v3.5 - SEGMENT SYNC)
 * Audio-first: Each slide exactly matches its narration segment
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// Frame timing - EXACT matches per-segment audio durations (measured)
// intro: 164 (visual heavy - expanded to match audio), pride: 137, greed: 110, lust: 135, envy: 112, gluttony: 102, wrath: 117, sloth: 100
// Audio total: 32.45s = 974 frames @ 30fps
const SLIDE_FRAMES = [164, 137, 110, 135, 112, 102, 117, 100];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content: 7 Deadly Sins - each matches exact segment audio
const SLIDES = [
  { 
    title: "THE 7 SINS", 
    subtitle: "The seven deadly sins.",
    color: "#9b59b6",
    visualType: "CLUSTER",
    visualData: { 
      items: [
        { icon: "👑", label: "Pride" },
        { icon: "💰", label: "Greed" },
        { icon: "🔥", label: "Lust" },
        { icon: "😤", label: "Envy" },
        { icon: "🍽️", label: "Gluttony" },
        { icon: "⚡", label: "Wrath" },
        { icon: "😴", label: "Sloth" },
      ],
      columns: 4
    },
    bgImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800"
  },
  { 
    title: "PRIDE", 
    subtitle: "Pride. The excessive belief in one's own superiority that blinds us to our weaknesses.",
    color: "#e74c3c",
    visualType: "CONCEPT",
    visualData: { icon: "👑", concept: "Pride", description: "The root of all sin" },
    bgImage: "https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=800"
  },
  { 
    title: "GREED", 
    subtitle: "Greed. The endless pursuit of wealth and power that never fills the void within.",
    color: "#f39c12",
    visualType: "CONCEPT",
    visualData: { icon: "💰", concept: "Greed", description: "Endless desire" },
    bgImage: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800"
  },
  { 
    title: "LUST", 
    subtitle: "Lust. The obsessive pursuit of physical pleasure that consumes rather than satisfies.",
    color: "#e91e63",
    visualType: "CONCEPT",
    visualData: { icon: "🔥", concept: "Lust", description: "Consuming desire" },
    bgImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
  },
  { 
    title: "ENVY", 
    subtitle: "Envy. The bitter ache of wanting what others possess, that breeds resentment.",
    color: "#2ecc71",
    visualType: "CONCEPT",
    visualData: { icon: "😤", concept: "Envy", description: "Bitter longing" },
    bgImage: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=800"
  },
  { 
    title: "GLUTTONY", 
    subtitle: "Gluttony. The excess in consumption that harms both body and mind.",
    color: "#3498db",
    visualType: "CONCEPT",
    visualData: { icon: "🍽️", concept: "Gluttony", description: "Excess consumption" },
    bgImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
  },
  { 
    title: "WRATH", 
    subtitle: "Wrath. The destructive force of uncontrolled anger that burns bridges and lives.",
    color: "#c0392b",
    visualType: "CONCEPT",
    visualData: { icon: "⚡", concept: "Wrath", description: "Destructive rage" },
    bgImage: "https://images.unsplash.com/photo-1472457897821-70d3819a0e24?w=800"
  },
  { 
    title: "SLOTH", 
    subtitle: "And Sloth. The laziness of inaction that robs us of our potential.",
    color: "#7f8c8d",
    visualType: "CONCEPT",
    visualData: { icon: "😴", concept: "Sloth", description: "Inaction steals potential" },
    bgImage: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800"
  },
];

// ImageBackground Component (v3.4)
const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.3, children }) => {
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
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          background: fallbackPattern === "gradient" 
            ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
            : "#0a0a0a",
        }} />
      )}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)" }} />
      {children}
    </AbsoluteFill>
  );
};

// Visual Renderer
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
      return <div style={{ fontSize: 100, opacity: 0.8 }}>{visualData?.icon || "📺"}</div>;
  }
};

// Standard Components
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

// Main Component
const SevenSinsVideo = () => {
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
  
  const titleOpacity = Math.min(1, slideLocalFrame / 10);
  const subOpacity = Math.min(1, (slideLocalFrame - 5) / 15);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 10)) / 10);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <ImageBackground localImage={currentSlide.bgImage} brightness={0.3}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* TITLE - AT TOP */}
      <div style={{
        position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)",
        width: 1000, height: 800, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "flex-start", paddingTop: 20, zIndex: 5,
      }}>
        <div style={{ marginBottom: 60 }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color, fontSize: 48, fontWeight: "bold", fontFamily: "Arial",
              textAlign: "center", margin: 0, lineHeight: 1.2, opacity: titleOpacity,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* VISUAL - IN MIDDLE */}
        <div style={{
          position: "absolute", top: 560, left: "50%", transform: "translate(-50%, -50%)",
          width: 1000, height: 600, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <RenderVisual slideIndex={currentSlideIndex} slide={currentSlide} />
        </div>
      </div>
      
      {/* SUBTITLE - AT BOTTOM */}
      <div style={{ 
        position: "absolute", bottom: 120, left: "50%", transform: "translateX(-50%)", 
        opacity: subOpacity * subOut, zIndex: 30, maxWidth: 900,
      }}>
        <GlassCard>
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* PROGRESS BAR */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const SevenSinsComposition = () => (
  <Composition
    id="SevenSinsVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={SevenSinsVideo}
  />
);

registerRoot(SevenSinsComposition);