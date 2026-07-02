/**
 * ContentForge Video Template (v3.3)
 * 
 * v3.3 Standard:
 * - Title at TOP (top: 40)
 * - Visual in MIDDLE (top: 560)
 * - Audio Sync: Calculate frames to match TTS duration
 * - Background Images: Every slide MUST have bgImage field
 * - 1-sec gaps: 30 frames between slides
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill, useImages } from "remotion";
import { Engine, Point } from "./components/engine";

// ============================================
// CONFIGURATION - Customize per video
// ============================================

// Frame timing - TOTAL must match audio duration (30fps)
// Add 30 frames (1 sec) gap at end of each slide
const SLIDE_FRAMES = [90, 130, 150, 140, 130, 120, 110, 90]; // Example: 960 frames = 32s
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content array - EVERY slide MUST have bgImage field
const SLIDES = [
  { 
    title: "TITLE", 
    subtitle: "Subtitle text matching voiceover.", 
    color: "#00ff88",
    visualType: "CONCEPT",
    visualData: { icon: "💡", concept: "Main Concept" },
    bgImage: "https://images.unsplash.com/photo-xxx?w=800"  // REQUIRED
  },
  // ... more slides
];

// ============================================
// IMAGEBACKGROUND COMPONENT
// ============================================

const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.3, children }) => {
  // Handle local images (in public folder) AND remote URLs
  const isRemoteUrl = localImage && (localImage.startsWith('http://') || localImage.startsWith('https://'));
  const isLocalImage = localImage && !isRemoteUrl;
  
  // For local images, use useImages hook
  const images = useImages();
  const imageRef = isLocalImage ? images.get(localImage) : null;
  
  const hasImage = isRemoteUrl || imageRef;
  
  return (
    <AbsoluteFill>
      {hasImage ? (
        <div style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${isRemoteUrl ? localImage : imageRef})`,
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
      {/* Dark overlay for readability */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0,0,0,0.6)",
      }} />
      {children}
    </AbsoluteFill>
  );
};

// ============================================
// VISUAL RENDERER - Maps type to Engine component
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

    case "COMPARISON":
      return (
        <Engine.ComparisonBox
          left={visualData.left || { title: "A", icon: "🔴" }}
          right={visualData.right || { title: "B", icon: "🟢" }}
          leftColor={visualData.leftColor || "#ff4444"}
          rightColor={visualData.rightColor || "#44ff44"}
          startDelay={baseDelay}
        />
      );

    case "TIMELINE":
      return (
        <Engine.Timeline
          phases={visualData.phases || [{ label: "Phase 1" }]}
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

    case "IMAGE":
      return (
        <Engine.PexelsImage
          imageUrl={visualData.imageUrl || ""}
          alt={visualData.alt || "Pexels image"}
          position={{ x: 500, y: 480 }}
          scale={visualData.scale || 1.2}
          startDelay={baseDelay}
          animation={visualData.animation || "fade"}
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
// STANDARD COMPONENTS (v3.3 - Do not modify)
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
// MAIN COMPONENT (v3.3 Layout)
// ============================================

const ContentForgeVideo = () => {
  const frame = useCurrentFrame();
  
  // Calculate current slide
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
  
  // Animations
  const titleOpacity = Math.min(1, slideLocalFrame / 30);
  const subOpacity = Math.min(1, (slideLocalFrame - 15) / 25);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 20)) / 20);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background Image - with fallback */}
      <ImageBackground 
        localImage={currentSlide.bgImage}
        fallbackPattern="gradient"
        brightness={0.3}
      >
        {/* Colored overlay based on slide color */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
      {/* Slide counter - top right */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* ===== TITLE - AT TOP (v3.3) ===== */}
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
        
        {/* ===== VISUAL - IN MIDDLE (v3.3) ===== */}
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
      
      {/* ===== SUBTITLE - AT BOTTOM ===== */}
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
      
      {/* ===== PROGRESS BAR ===== */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const ContentForgeVideoComposition = () => (
  <Composition
    id="ContentForgeVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={ContentForgeVideo}
  />
);

registerRoot(ContentForgeVideoComposition);
