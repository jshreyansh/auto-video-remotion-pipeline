/**
 * ContentForge - Battery Video (v3)
 * Proper Architecture for Audio/Subtitle Sync
 * 
 * Key learnings from Remotion docs:
 * - Use Sequence component to time-shift each slide
 * - Use Html5Audio with trimBefore/trimAfter to sync per-slide audio
 * - Each slide's frame duration matches its audio segment
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// DATA: 6 slides with known word counts → timing
// ============================================

// Audio timing data (in seconds) - from actual TTS generation
const AUDIO_TIMING = [
  { start: 0, end: 3.6 },    // "How batteries are made. Raw materials..."
  { start: 3.6, end: 7.2 },  // "These materials are refined..."
  { start: 7.2, end: 10.8 }, // "The cathode and anode..."
  { start: 10.8, end: 14.4 },// "These coated foils..."
  { start: 14.4, end: 18.0 }, // "The cells are assembled..."
  { start: 18.0, end: 21.6 }, // "Fully charged..."
];

// Convert to frames (30 fps)
const FPS = 30;
const SLIDE_FRAMES = AUDIO_TIMING.map(t => Math.round((t.end - t.start) * FPS));
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Voiceover text per slide
const VOICEOVER = [
  "How batteries are made. Raw materials like lithium and cobalt are mined from the earth.",
  "These materials are refined into pure chemicals, mainly lithium carbonate.",
  "The cathode and anode are coated onto metal foils, copper for anode, aluminum for cathode.",
  "These coated foils are wound together with a separator and electrolyte.",
  "The cells are assembled and sealed in factories under strict quality control.",
  "Fully charged and ready to power your devices around the world."
];

const SLIDES = [
  { title: "HOW A BATTERY IS MADE", subtitle: VOICEOVER[0], color: "#E74C3C", background: "https://images.pexels.com/photos/33122148/pexels-photo-33122148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
  { title: "REFINING", subtitle: VOICEOVER[1], color: "#3498DB", background: "https://images.pexels.com/photos/35673093/pexels-photo-35673093.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
  { title: "COATING", subtitle: VOICEOVER[2], color: "#F39C12", background: "https://images.pexels.com/photos/698485/pexels-photo-698485.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
  { title: "ASSEMBLY", subtitle: VOICEOVER[3], color: "#9B59B6", background: "https://images.pexels.com/photos/36594160/pexels-photo-36594160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
  { title: "QUALITY CONTROL", subtitle: VOICEOVER[4], color: "#1ABC9C", background: "https://images.pexels.com/photos/36594160/pexels-photo-36594160.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
  { title: "FINISHED PRODUCT", subtitle: VOICEOVER[5], color: "#2ECC71", background: "https://images.pexels.com/photos/35673093/pexels-photo-35673093.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" },
];

// ============================================
// SINGLE SLIDE COMPONENT (handles its own timing)
// ============================================

interface SlideProps {
  slide: typeof SLIDES[0];
  audioStart: number;
  audioEnd: number;
  frameOffset: number;
}

const Slide: React.FC<SlideProps> = ({ slide, audioStart, audioEnd, frameOffset }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - frameOffset;
  const duration = Math.round((audioEnd - audioStart) * FPS);
  
  // Animations relative to this slide
  const titleOpacity = Math.min(1, localFrame / 20);
  const subOpacity = Math.min(1, (localFrame - 10) / 15);
  const subOut = Math.max(0, 1 - (localFrame - (duration - 15)) / 15);
  
  const scale = 1 + (frame / TOTAL_FRAMES) * 0.05;
  
  return (
    <>
      {/* Audio for this specific slide segment */}
      <Html5Audio
        src={staticFile("battery-combined.mp3")}
        trimBefore={Math.round(audioStart * FPS)}
        trimAfter={Math.round(audioEnd * FPS)}
        volume={1}
      />
      
      {/* Background */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${slide.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          transform: `scale(${scale})`,
          filter: "brightness(0.35)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
        }} />
      </div>
      
      {/* Title */}
      <div style={{ position: "absolute", top: 200, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10 }}>
        <h1 style={{ 
          color: slide.color, 
          fontSize: 56, 
          fontWeight: "bold", 
          fontFamily: "Arial, sans-serif", 
          margin: 0, 
          lineHeight: 1.1, 
          opacity: titleOpacity,
          textShadow: `0 0 30px ${slide.color}40, 0 3px 15px rgba(0,0,0,0.9)`,
        }}>
          {slide.title}
        </h1>
      </div>
      
      {/* Subtitle - synced with audio */}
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
          {slide.subtitle}
        </p>
      </div>
    </>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

const BatteryVideo = () => {
  const frame = useCurrentFrame();
  
  // Calculate which slide is active
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) {
      currentSlideIndex = i;
      break;
    }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Render each slide in a Sequence */}
      {SLIDES.map((slide, i) => {
        const offset = AUDIO_TIMING.slice(0, i).reduce((a, b) => a + Math.round((b.end - b.start) * FPS), 0);
        return (
          <Sequence key={i} from={offset} durationInFrames={SLIDE_FRAMES[i]}>
            <Slide 
              slide={slide} 
              audioStart={AUDIO_TIMING[i].start}
              audioEnd={AUDIO_TIMING[i].end}
              frameOffset={offset}
            />
          </Sequence>
        );
      })}
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{ height: 10, background: "rgba(255,255,255,0.15)", borderRadius: 5, overflow: "hidden" }}>
          <div style={{ 
            width: `${(frame / TOTAL_FRAMES) * 100}%`, 
            height: "100%", 
            background: `linear-gradient(90deg, ${SLIDES[currentSlideIndex].color}, ${SLIDES[currentSlideIndex].color}CC)`,
            boxShadow: `0 0 15px ${SLIDES[currentSlideIndex].color}`,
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
    fps={FPS}
    width={1080} 
    height={1920} 
    component={BatteryVideo} 
  />
);

registerRoot(BatteryVideoComposition);