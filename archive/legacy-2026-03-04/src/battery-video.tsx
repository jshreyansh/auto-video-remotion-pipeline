/**
 * ContentForge - How a Battery is Made
 * - 1080x1920 Portrait
 * - Synced voiceover + burned-in subtitles
 * - Relevant Pexels images per slide
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// SLIDE DATA - Each slide ~2 seconds for voice sync
// ============================================

// Total narration: ~21 seconds, 6 slides = ~105 frames each
const SLIDE_FRAMES = [105, 105, 105, 105, 105, 105];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Voiceover text (exact match with subtitles)
const VOICEOVER = [
  "How batteries are made. Raw materials like lithium and cobalt are mined from the earth.",
  "These materials are refined into pure chemicals, mainly lithium carbonate.",
  "The cathode and anode are coated onto metal foils, copper for anode, aluminum for cathode.",
  "These coated foils are wound together with a separator and electrolyte.",
  "The cells are assembled and sealed in factories under strict quality control.",
  "Fully charged and ready to power your devices around the world."
];

// Relevant images for each slide
const SLIDES = [
  { 
    title: "HOW A BATTERY IS MADE", 
    subtitle: VOICEOVER[0],
    color: "#E74C3C",
    // Lithium mining
    background: "https://images.pexels.com/photos/33122148/pexels-photo-33122148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
  { 
    title: "REFINING", 
    subtitle: VOICEOVER[1],
    color: "#3498DB",
    // Chemical refining
    background: "https://images.pexels.com/photos/35673093/pexels-photo-35673093.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
  { 
    title: "COATING", 
    subtitle: VOICEOVER[2],
    color: "#F39C12",
    // Battery production
    background: "https://images.pexels.com/photos/698485/pexels-photo-698485.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
  { 
    title: "ASSEMBLY", 
    subtitle: VOICEOVER[3],
    color: "#9B59B6",
    // Battery assembly
    background: "https://images.pexels.com/photos/36594160/pexels-photo-36594160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
  { 
    title: "QUALITY CONTROL", 
    subtitle: VOICEOVER[4],
    color: "#1ABC9C",
    // Factory worker
    background: "https://images.pexels.com/photos/36594160/pexels-photo-36594160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
  { 
    title: "FINISHED PRODUCT", 
    subtitle: VOICEOVER[5],
    color: "#2ECC71",
    // Batteries
    background: "https://images.pexels.com/photos/35673093/pexels-photo-35673093.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940"
  },
];

// Combined voiceover script for TTS
const FULL_SCRIPT = VOICEOVER.join(" ");

// ============================================
// BACKGROUND COMPONENT
// ============================================

const BackgroundImage = ({ imageUrl, brightness = 0.4 }) => {
  const frame = useCurrentFrame();
  const scale = 1 + (frame / TOTAL_FRAMES) * 0.05;
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        transform: `scale(${scale})`,
        filter: `brightness(${brightness})`,
      }} />
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
      }} />
    </div>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

const BatteryVideo = () => {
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
  const titleOpacity = Math.min(1, slideLocalFrame / 15);
  const subOpacity = Math.min(1, (slideLocalFrame - 5) / 15);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 10)) / 10);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background */}
      <BackgroundImage imageUrl={currentSlide.background} brightness={0.35} />
      
      {/* Title */}
      <div style={{ position: "absolute", top: 200, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10 }}>
        <h1 style={{ 
          color: currentSlide.color, 
          fontSize: 56, 
          fontWeight: "bold", 
          fontFamily: "Arial, sans-serif", 
          margin: 0, 
          lineHeight: 1.1, 
          opacity: titleOpacity,
          textShadow: `0 0 30px ${currentSlide.color}40, 0 3px 15px rgba(0,0,0,0.9)`,
        }}>
          {currentSlide.title}
        </h1>
      </div>
      
      {/* Subtitle - burns in with voice */}
      <div style={{ position: "absolute", bottom: 140, left: "50%", transform: "translateX(-50%)", width: 850, textAlign: "center", zIndex: 10 }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 28, 
          lineHeight: 1.3, 
          opacity: subOpacity * subOut,
          textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.5)",
          padding: "18px 35px",
          borderRadius: 18,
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
            boxShadow: `0 0 15px ${currentSlide.color}`,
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

export const BatteryVideoComposition = () => (
  <Composition 
    id="BatteryVideo" 
    durationInFrames={TOTAL_FRAMES} 
    fps={30} 
    width={1080} 
    height={1920} 
    component={BatteryVideo} 
  />
);

registerRoot(BatteryVideoComposition);

console.log("VOICEOVER_SCRIPT:", FULL_SCRIPT);