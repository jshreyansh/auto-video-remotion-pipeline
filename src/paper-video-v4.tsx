/**
 * ContentForge v3.4 - Fixed Image Aspect Ratio
 * - Background uses proper "cover" (no stretching)
 * - Centered cropping for portrait orientation
 * - Maintains image aspect ratio
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// SLIDE DATA
// ============================================

const SLIDE_FRAMES = [150, 150, 180, 150, 180, 150];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const SLIDES = [
  { 
    title: "HOW PAPER IS MADE", 
    subtitle: "From trees to the paper in your hands",
    color: "#8B4513",
    background: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "full-bg"
  },
  { 
    title: "RAW MATERIAL", 
    subtitle: "Trees are harvested and stripped of bark",
    color: "#228B22",
    background: "https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "overlay"
  },
  { 
    title: "PULPING", 
    subtitle: "Wood is chopped, washed, and beaten into fibers",
    color: "#D2691E",
    background: "https://images.pexels.com/photos/1585325/pexels-photo-1585325.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "overlay"
  },
  { 
    title: "FIBERS INTERLACE", 
    subtitle: "The fibers bond together as water drains",
    color: "#4682B4",
    background: "https://images.pexels.com/photos/8266191/pexels-photo-8266191.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "overlay"
  },
  { 
    title: "DRYING & PRESSING", 
    subtitle: "Hot rollers squeeze out remaining water",
    color: "#708090",
    background: "https://images.pexels.com/photos/36794532/pexels-photo-36794532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "overlay"
  },
  { 
    title: "FINISHED PRODUCT", 
    subtitle: "Rolled, cut, and ready for use",
    color: "#F5F5DC",
    background: "https://images.pexels.com/photos/6579275/pexels-photo-6579275.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
    layout: "overlay"
  },
];

const VOICEOVER_SCRIPT = "From trees to the paper in your hands. Trees are harvested and stripped of bark. Wood is chopped, washed, and beaten into fibers. The fibers bond together as water drains. Hot rollers squeeze out remaining water. Rolled, cut, and ready for use.";

// ============================================
// BACKGROUND COMPONENT - Proper cover behavior
// ============================================

const BackgroundImage = ({ imageUrl, brightness = 0.4 }) => {
  const frame = useCurrentFrame;
  
  // Subtle Ken Burns - slower, less noticeable
  const scale = 1 + (frame() / TOTAL_FRAMES) * 0.08;
  const translateX = (frame() / TOTAL_FRAMES) * -20;
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      {/* Image with proper cover - centered, no stretch */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        transform: `scale(${scale}) translateX(${translateX}px)`,
        filter: `brightness(${brightness})`,
      }} />
      
      {/* Gradient overlay for text readability */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 30%, rgba(0,0,0,0.2) 70%, rgba(0,0,0,0.7) 100%)",
      }} />
    </div>
  );
};

// ============================================
// MAIN COMPONENT (1080x1920 Portrait)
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
  
  // Animations
  const titleOpacity = Math.min(1, slideLocalFrame / 25);
  const subOpacity = Math.min(1, (slideLocalFrame - 10) / 20);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 15)) / 15);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background - using CSS cover, no stretching */}
      <BackgroundImage imageUrl={bgUrl} brightness={0.35} />
      
      {/* Title - positioned upper third */}
      <div style={{ position: "absolute", top: 220, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10 }}>
        <h1 style={{ 
          color: currentSlide.color, 
          fontSize: 64, 
          fontWeight: "bold", 
          fontFamily: "Arial, sans-serif", 
          margin: 0, 
          lineHeight: 1.1, 
          opacity: titleOpacity,
          textShadow: `0 0 40px ${currentSlide.color}50, 0 4px 20px rgba(0,0,0,0.9)`,
          letterSpacing: "-0.02em"
        }}>
          {currentSlide.title}
        </h1>
      </div>
      
      {/* Subtitle - positioned lower third, above progress bar */}
      <div style={{ position: "absolute", bottom: 160, left: "50%", transform: "translateX(-50%)", width: 850, textAlign: "center", zIndex: 10 }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 32, 
          lineHeight: 1.3, 
          opacity: subOpacity * subOut,
          textShadow: "0 2px 15px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.45)",
          padding: "20px 40px",
          borderRadius: 20,
          fontFamily: "Arial, sans-serif",
        }}>
          {currentSlide.subtitle}
        </p>
      </div>
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{ height: 10, background: "rgba(255,255,255,0.15)", borderRadius: 5, overflow: "hidden" }}>
          <div style={{ 
            width: `${(frame / TOTAL_FRAMES) * 100}%`, 
            height: "100%", 
            background: `linear-gradient(90deg, ${currentSlide.color}, ${currentSlide.color}CC)`,
            boxShadow: `0 0 20px ${currentSlide.color}`,
            borderRadius: 5 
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