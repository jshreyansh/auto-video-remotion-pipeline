/**
 * ContentForge v3.3 - Full Pipeline
 * - Portrait mode (1080x1920)
 * - Auto-generate voiceover from subtitles
 * - Burned-in subtitles
 * - Relevant Pexels images per slide
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// SLIDE DATA WITH RELEVANT IMAGES
// ============================================

const SLIDE_FRAMES = [150, 150, 180, 150, 180, 150];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Each slide: exact match between content and image
const SLIDES = [
  { 
    title: "HOW PAPER IS MADE", 
    subtitle: "From trees to the paper in your hands",
    color: "#8B4513",
    background: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Forest/trees
    layout: "full-bg"
  },
  { 
    title: "RAW MATERIAL", 
    subtitle: "Trees are harvested and stripped of bark",
    color: "#228B22",
    background: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Trees
    layout: "overlay"
  },
  { 
    title: "PULPING", 
    subtitle: "Wood is chopped, washed, and beaten into fibers",
    color: "#D2691E",
    background: "https://images.pexels.com/photos/1585325/pexels-photo-1585325.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Wood/texture
    layout: "split-left",
    content: { type: "PROCESS", data: { steps: ["Wood chips", "Digesting", "Beating", "Cleaning"] }}
  },
  { 
    title: "FIBERS INTERLACE", 
    subtitle: "The fibers bond together as water drains",
    color: "#4682B4",
    background: "https://images.pexels.com/photos/8266191/pexels-photo-8266191.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Water/waves
    layout: "overlay"
  },
  { 
    title: "DRYING & PRESSING", 
    subtitle: "Hot rollers squeeze out remaining water",
    color: "#708090",
    background: "https://images.pexels.com/photos/36794532/pexels-photo-36794532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Factory
    layout: "split-right",
    content: { type: "FLOW", data: { input: "Wet Sheet", output: "Dry Paper", processName: "Pressing" }}
  },
  { 
    title: "FINISHED PRODUCT", 
    subtitle: "Rolled, cut, and ready for use",
    color: "#F5F5DC",
    background: "https://images.pexels.com/photos/6579275/pexels-photo-6579275.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940", // Paper stack
    layout: "overlay"
  },
];

// Generate voiceover script from subtitles
const VOICEOVER_SCRIPT = SLIDES.map(s => s.subtitle).join(". ");

// ============================================
// COMPONENTS
// ============================================

const BackgroundImage = ({ imageUrl, brightness = 0.35 }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, TOTAL_FRAMES], [1.0, 1.1], { extrapolateRight: "clamp" });
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      <div style={{
        width: "120%", height: "120%", left: "-10%", top: "-10%",
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: `scale(${scale})`,
        filter: `brightness(${brightness})`,
      }} />
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.8) 100%)",
      }} />
    </div>
  );
};

const renderContent = (slide: any): React.ReactNode => {
  if (!slide.content) return null;
  const { type, data, color } = slide.content;
  const baseDelay = 15;
  
  if (type === "PROCESS") {
    return <Engine.ProcessSteps steps={data.steps} position={{ x: 750, y: 480 }} color={color || slide.color} startDelay={baseDelay} />;
  }
  if (type === "FLOW") {
    return <Engine.DataFlow input={data.input} output={data.output} processName={data.processName} position={{ x: 350, y: 480 }} color={color || slide.color} startDelay={baseDelay} />;
  }
  return null;
};

// ============================================
// MAIN COMPONENT (1080x1920 - PORTRAIT)
// ============================================

const PaperVideo = () => {
  const frame = useCurrentFrame();
  
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) { currentSlideIndex = i; break; }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  const currentSlide = SLIDES[currentSlideIndex];
  const bgUrl = currentSlide.background;
  const slideLocalFrame = frame - frameOffset;
  const slideDuration = SLIDE_FRAMES[currentSlideIndex];
  
  const titleOpacity = Math.min(1, slideLocalFrame / 25);
  const subOpacity = Math.min(1, (slideLocalFrame - 10) / 20);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 15)) / 15);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 50 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background */}
      <BackgroundImage imageUrl={bgUrl} brightness={0.35} />
      
      {/* Title and subtitle with burned-in text */}
      <div style={{ position: "absolute", top: 180, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10 }}>
        <h1 style={{ 
          color: currentSlide.color, 
          fontSize: 56, 
          fontWeight: "bold", 
          fontFamily: "Arial", 
          margin: 0, 
          lineHeight: 1.2, 
          opacity: titleOpacity,
          textShadow: `0 0 30px ${currentSlide.color}40, 0 4px 15px rgba(0,0,0,0.8)` 
        }}>
          {currentSlide.title}
        </h1>
      </div>
      
      <div style={{ position: "absolute", bottom: 180, left: "50%", transform: "translateX(-50%)", width: 800, textAlign: "center", zIndex: 10 }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 28, 
          lineHeight: 1.4, 
          opacity: subOpacity * subOut,
          textShadow: "0 2px 10px rgba(0,0,0,0.8)",
          background: "rgba(0,0,0,0.4)",
          padding: "15px 30px",
          borderRadius: 15,
        }}>
          {currentSlide.subtitle}
        </p>
      </div>
      
      {/* Process/Flow components */}
      {currentSlide.layout === "split-left" && renderContent(currentSlide)}
      {currentSlide.layout === "split-right" && renderContent(currentSlide)}
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
          <div style={{ 
            width: `${(frame / TOTAL_FRAMES) * 100}%`, 
            height: "100%", 
            background: `linear-gradient(90deg, ${currentSlide.color}, ${currentSlide.color}88)`,
            boxShadow: `0 0 15px ${currentSlide.color}`,
            borderRadius: 4 
          }} />
        </div>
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

// Log voiceover script for TTS generation
console.log("VOICEOVER_SCRIPT:", VOICEOVER_SCRIPT);