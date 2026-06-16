/**
 * ContentForge - How Binary Search Works
 * Algorithm explained simply
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion";

const FPS = 30;

// ~33 seconds total, 5 slides
const AUDIO_TIMING = [
  { start: 0, end: 6.6 },
  { start: 6.6, end: 13.2 },
  { start: 13.2, end: 19.8 },
  { start: 19.8, end: 26.4 },
  { start: 26.4, end: 33.0 },
];

const SLIDE_FRAMES = AUDIO_TIMING.map(t => Math.round((t.end - t.start) * FPS));
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const VOICEOVER = [
  "Binary Search. The algorithm that finds a target in a sorted list by repeatedly dividing the search interval in half. It's like guessing a number between 1 and 100 in the fewest tries.",
  "Here's how it works. Start with the entire range. Find the middle element. If it equals your target, done. If target is smaller, search the left half. If larger, search the right half.",
  "Repeat this process. Each step cuts the possibilities in half. That's why it's called binary. From 100 items, you find any number in just 7 guesses max. From a million, only 20.",
  "The algorithm runs in logarithmic time. Big O of log n. Compare that to linear search which checks each item one by one. Binary search is exponentially faster.",
  "Binary search powers everything from database queries to app store search. It's one of the most important algorithms in computer science. Master it, and you'll think in halves."
];

const SLIDES = [
  { 
    title: "WHAT IS BINARY SEARCH?", 
    subtitle: VOICEOVER[0], 
    color: "#3498DB", 
    background: "https://images.pexels.com/photos/5474025/pexels-photo-5474025.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "HOW IT WORKS", 
    subtitle: VOICEOVER[1], 
    color: "#9B59B6", 
    background: "https://images.pexels.com/photos/4144768/pexels-photo-4144768.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "CUT IN HALF", 
    subtitle: VOICEOVER[2], 
    color: "#E74C3C", 
    background: "https://images.pexels.com/photos/5412234/pexels-photo-5412234.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "LOGARITHMIC TIME", 
    subtitle: VOICEOVER[3], 
    color: "#27AE60", 
    background: "https://images.pexels.com/photos/5474025/pexels-photo-5474025.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "REAL WORLD USE", 
    subtitle: VOICEOVER[4], 
    color: "#F39C12", 
    background: "https://images.pexels.com/photos/4144768/pexels-photo-4144768.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
];

const Slide: React.FC<{ slide: typeof SLIDES[0]; timing: typeof AUDIO_TIMING[0]; index: number }> = ({ slide, timing, index }) => {
  const frame = useCurrentFrame();
  
  const titleOpacity = Math.min(1, frame / 15);
  const subOpacity = Math.min(1, (frame - 8) / 15);
  
  return (
    <>
      <Html5Audio
        src={staticFile("binary-combined.mp3")}
        trimBefore={Math.round(timing.start * FPS)}
        trimAfter={Math.round(timing.end * FPS)}
      />
      
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${slide.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.35)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
        }} />
      </div>
      
      <div style={{ position: "absolute", top: 160, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10, opacity: titleOpacity }}>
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
      
      <div style={{ position: "absolute", bottom: 140, left: "50%", transform: "translateX(-50%)", width: 850, textAlign: "center", zIndex: 10, opacity: subOpacity }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 24, 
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

const BinarySearchVideo = () => {
  const frame = useCurrentFrame();
  
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) { currentSlideIndex = i; break; }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {SLIDES.map((slide, i) => {
        const offset = AUDIO_TIMING.slice(0, i).reduce((a, b) => a + Math.round((b.end - b.start) * FPS), 0);
        return (
          <Sequence key={i} from={offset} durationInFrames={SLIDE_FRAMES[i]}>
            <Slide slide={slide} timing={AUDIO_TIMING[i]} index={i} />
          </Sequence>
        );
      })}
      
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

export const BinarySearchVideoComposition = () => (
  <Composition 
    id="BinarySearchVideo" 
    durationInFrames={TOTAL_FRAMES} 
    fps={FPS}
    width={1080} 
    height={1920} 
    component={BinarySearchVideo} 
  />
);

registerRoot(BinarySearchVideoComposition);