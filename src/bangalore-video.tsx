/**
 * ContentForge - Top 5 Weekend Things to Do in Bangalore
 * - Pexels images for each location
 * - Proper audio/subtitle sync
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion";

// ============================================
// DATA: 5 Places in Bangalore
// ============================================

const FPS = 30;

// Each segment ~6.8 seconds (34 sec audio / 5 slides)
const AUDIO_TIMING = [
  { start: 0, end: 6.8 },
  { start: 6.8, end: 13.6 },
  { start: 13.6, end: 20.4 },
  { start: 20.4, end: 27.2 },
  { start: 27.2, end: 34.0 },
];

const SLIDE_FRAMES = AUDIO_TIMING.map(t => Math.round((t.end - t.start) * FPS));
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const VOICEOVER = [
  "Start your weekend at Bangalore Palace. This Tudor-style marvel offers a glimpse into the royal past with its stunning architecture and vintage furniture.",
  "Next, head to Cubbon Park. Spread across 300 acres, it's perfect for a morning jog, a relaxing walk, or simply soaking in the green serenity.",
  "Visit Lalbagh Botanical Garden, home to over 1000 species of plants. Don't miss the iconic glass house and the beautiful flower displays.",
  "Explore MG Road, the heart of Bangalore. From shopping malls to local boutiques, it's the perfect blend of old and new Bangalore.",
  "End your weekend with a street food tour. Try local favorites like masala dosa, pongal, and the famous Bangalore bhel puri.",
];

const SLIDES = [
  { 
    title: "BANGALORE PALACE", 
    subtitle: VOICEOVER[0], 
    color: "#E74C3C", 
    background: "https://images.pexels.com/photos/23973679/pexels-photo-23973679.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "CUBBON PARK", 
    subtitle: VOICEOVER[1], 
    color: "#27AE60", 
    background: "https://images.pexels.com/photos/31585266/pexels-photo-31585266.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "LALBAGH GARDEN", 
    subtitle: VOICEOVER[2], 
    color: "#9B59B6", 
    background: "https://images.pexels.com/photos/20333195/pexels-photo-20333195.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "MG ROAD", 
    subtitle: VOICEOVER[3], 
    color: "#F39C12", 
    background: "https://images.pexels.com/photos/13284697/pexels-photo-13284697.png?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "STREET FOOD TOUR", 
    subtitle: VOICEOVER[4], 
    color: "#E67E22", 
    background: "https://images.pexels.com/photos/5321638/pexels-photo-5321638.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
];

// ============================================
// SLIDE COMPONENT
// ============================================

const Slide: React.FC<{ slide: typeof SLIDES[0]; timing: typeof AUDIO_TIMING[0]; index: number }> = ({ slide, timing, index }) => {
  const frame = useCurrentFrame();
  const duration = SLIDE_FRAMES[index];
  
  const titleOpacity = Math.min(1, frame / 15);
  const subOpacity = Math.min(1, (frame - 8) / 15);
  
  return (
    <>
      {/* Audio trimmed to this segment */}
      <Html5Audio
        src={staticFile("bangalore-combined.mp3")}
        trimBefore={Math.round(timing.start * FPS)}
        trimAfter={Math.round(timing.end * FPS)}
      />
      
      {/* Background */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${slide.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.4)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
        }} />
      </div>
      
      {/* Title */}
      <div style={{ 
        position: "absolute", 
        top: 180, 
        left: "50%", 
        transform: "translateX(-50%)", 
        width: 900, 
        textAlign: "center", 
        zIndex: 10,
        opacity: titleOpacity,
      }}>
        <h1 style={{ 
          color: slide.color, 
          fontSize: 52, 
          fontWeight: "bold", 
          fontFamily: "Arial, sans-serif", 
          margin: 0, 
          lineHeight: 1.1, 
          textShadow: `0 0 30px ${slide.color}40, 0 3px 15px rgba(0,0,0,0.9)`,
        }}>
          {slide.title}
        </h1>
      </div>
      
      {/* Subtitle */}
      <div style={{ 
        position: "absolute", 
        bottom: 140, 
        left: "50%", 
        transform: "translateX(-50%)", 
        width: 850, 
        textAlign: "center", 
        zIndex: 10,
        opacity: subOpacity,
      }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 26, 
          lineHeight: 1.35, 
          textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.5)",
          padding: "16px 30px",
          borderRadius: 16,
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

const BangaloreVideo = () => {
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
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Sequences */}
      {SLIDES.map((slide, i) => {
        const offset = AUDIO_TIMING.slice(0, i).reduce((a, b) => a + Math.round((b.end - b.start) * FPS), 0);
        return (
          <Sequence key={i} from={offset} durationInFrames={SLIDE_FRAMES[i]}>
            <Slide slide={slide} timing={AUDIO_TIMING[i]} index={i} />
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

export const BangaloreVideoComposition = () => (
  <Composition 
    id="BangaloreVideo" 
    durationInFrames={TOTAL_FRAMES} 
    fps={FPS}
    width={1080} 
    height={1920} 
    component={BangaloreVideo} 
  />
);

registerRoot(BangaloreVideoComposition);