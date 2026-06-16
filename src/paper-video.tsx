/**
 * ContentForge Video: How Paper is Made (Pexels Test)
 * 
 * Demonstrates contextual image integration:
 * - Concrete concepts → Pexels images (trees, paper, water)
 * - Abstract concepts → Engine components (process, flow)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine, Point } from "./components/engine";

// ============================================
// CONFIGURATION
// ============================================

const SLIDE_FRAMES = [150, 150, 180, 150, 180, 150];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Pexels images for concrete concepts
const ASSETS = {
  forest: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940",
  pulp: "https://images.pexels.com/photos/1585325/pexels-photo-1585325.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  paper: "https://images.pexels.com/photos/1393963/pexels-photo-1393963.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  water: "https://images.pexels.com/photos/3584/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940",
  factory: "https://images.pexels.com/photos/2092058/pexels-photo-2092058.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
};

const SLIDES = [
  { 
    title: "HOW PAPER IS MADE", 
    subtitle: "From trees to the paper in your hands", 
    color: "#8B4513",
    visualType: "IMAGE",
    visualData: { 
      imageUrl: ASSETS.forest, 
      alt: "Forest with tall trees",
      animation: "zoom"
    }
  },
  { 
    title: "RAW MATERIAL", 
    subtitle: "Trees are harvested and stripped of bark", 
    color: "#228B22",
    visualType: "IMAGE",
    visualData: { 
      imageUrl: ASSETS.forest, 
      alt: "Pine forest"
    }
  },
  { 
    title: "PULPING", 
    subtitle: "Wood is chopped, washed, and beaten into fibers", 
    color: "#D2691E",
    visualType: "PROCESS",
    visualData: { 
      steps: ["Wood chips", "Digesting", "Beating", "Cleaning"],
      color: "#D2691E"
    }
  },
  { 
    title: "FIBERS INTERLACE", 
    subtitle: "The fibers bond together as water drains", 
    color: "#4682B4",
    visualType: "IMAGE",
    visualData: { 
      imageUrl: ASSETS.water, 
      alt: "Water flowing",
      animation: "slide"
    }
  },
  { 
    title: "DRYING & PRESSING", 
    subtitle: "Hot rollers squeeze out remaining water", 
    color: "#708090",
    visualType: "FLOW",
    visualData: { 
      input: "Wet Sheet", 
      output: "Dry Paper", 
      processName: "Pressing",
      color: "#708090"
    }
  },
  { 
    title: "FINISHED PRODUCT", 
    subtitle: "Rolled, cut, and ready for use", 
    color: "#F5F5DC",
    visualType: "IMAGE",
    visualData: { 
      imageUrl: ASSETS.paper, 
      alt: "Stack of white paper",
      animation: "fade"
    }
  },
];

// ============================================
// VISUAL RENDERER
// ============================================

const renderVisual = (slideIndex: number, slide: any): React.ReactNode => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 10;

  switch (visualType) {
    case "IMAGE":
      return (
        <Engine.PexelsImage
          imageUrl={visualData.imageUrl || ""}
          alt={visualData.alt || "Image"}
          position={{ x: 500, y: 480 }}
          scale={visualData.scale || 1.2}
          startDelay={baseDelay}
          animation={visualData.animation || "fade"}
        />
      );
    case "PROCESS":
      return (
        <Engine.ProcessSteps
          steps={visualData.steps || ["Step 1", "Step 2"]}
          position={{ x: 500, y: 480 }}
          color={visualData.color || color}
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
          color={visualData.color || color}
          startDelay={baseDelay}
        />
      );
    default:
      return <div style={{ fontSize: 100 }}>📄</div>;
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

const GlowProgressBar = ({ progress, color = "#00ff88" }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, ${color}, ${color}88)`, boxShadow: `0 0 20px ${color}`, borderRadius: 4 }} />
  </div>
);

// ============================================
// MAIN COMPONENT
// ============================================

const PaperVideo = () => {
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
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
      }} />
      
      {/* Main visual */}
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
        top: 150,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10,
      }}>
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
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} color={currentSlide.color} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const PaperVideoComposition = () => (
  <Composition
    id="PaperVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={PaperVideo}
  />
);

registerRoot(PaperVideoComposition);