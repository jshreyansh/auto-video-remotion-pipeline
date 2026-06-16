/**
 * One Piece Ch.1178 - Manga Video with Images + Voiceover
 * 12 pages • Dynamic timing based on panel density
 * Uses require() to bundle images
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

// Import all 12 images using require - this tells webpack to bundle them
const IMAGES = [
  require('./public/page_01.png'),
  require('./public/page_02.png'),
  require('./public/page_03.png'),
  require('./public/page_04.png'),
  require('./public/page_05.png'),
  require('./public/page_06.png'),
  require('./public/page_07.png'),
  require('./public/page_08.png'),
  require('./public/page_09.png'),
  require('./public/page_10.png'),
  require('./public/page_11.png'),
  require('./public/page_12.png'),
];

const PAGE_COUNT = 12;

// Dynamic durations based on panel density (synced to 35s audio)
// More panels = more time, synced to TTS narration
const PAGE_FRAMES = [68, 102, 85, 102, 68, 68, 68, 119, 102, 102, 102, 74];
const TOTAL_FRAMES = PAGE_FRAMES.reduce((a, b) => a + b, 0); // 1060

// Page titles
const TITLES = [
  "ONE PIECE Ch.1178",
  "The Mysterious Island",
  "Ancient Forest",
  "Ancient Laboratory",
  "Shocking Truth",
  "The Legacy",
  "Dark Secrets",
  "Epic Battle",
  "New Enemy",
  "Rising Threat",
  "The Aftermath",
  "To Be Continued..."
];

// Subtitle text - one line per page matching narration
const SUBTITLES = [
  "A mysterious island appears. The Straw Hats arrive at an unknown land filled with ancient secrets.",
  "The crew ventures into dense forests, encountering unexpected creatures and strange phenomena.",
  "Deep in the ancient ruins, they discover a laboratory from a thousand years ago.",
  "The discovery reveals shocking truths about the World Government and the ancient kingdom.",
  "Memories of a great war fifty years ago surface. The ancient kingdom left behind a powerful legacy.",
  "Dark secrets connect this place to the World Government's deepest lies.",
  "A powerful new enemy reveals themselves, threatening the Straw Hats.",
  "As the chapter ends, new questions arise. The adventure continues in the next chapter.",
  // Placeholders for additional pages
  "The mystery deepens as the Straw Hats uncover more secrets.",
  "Ancient technology远超现代科学.",
  "The truth about this island will改变一切.",
  "To be continued in Chapter 1179!"
];

const OnePiece1178Final: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find current page
  let cumulativeFrames = 0;
  let currentPage = 0;
  for (let i = 0; i < PAGE_FRAMES.length; i++) {
    if (frame < cumulativeFrames + PAGE_FRAMES[i]) {
      currentPage = i;
      break;
    }
    cumulativeFrames += PAGE_FRAMES[i];
  }

  const pageFrame = frame - cumulativeFrames;
  const duration = PAGE_FRAMES[currentPage];

  // Animations
  const fadeIn = interpolate(pageFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(pageFrame, [duration - 20, duration], [1, 0], { extrapolateRight: "clamp" });
  const subtitleIn = interpolate(pageFrame, [20, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(pageFrame, [duration - 35, duration - 15], [1, 0], { extrapolateRight: "clamp" });
  const opacity = fadeIn * fadeOut;

  return (
    <div style={{ width, height, backgroundColor: "#000", position: "relative", overflow: "hidden" }}>
      {/* Gradient background */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)" }} />

      {/* Title */}
      <div style={{ position: "absolute", top: 20, left: 30, fontSize: 18, color: "#ff6b35", fontFamily: "Geist, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase", opacity: fadeIn, zIndex: 20 }}>
        {TITLES[currentPage]}
      </div>

      {/* Page indicator */}
      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 14, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif", zIndex: 20 }}>
        {currentPage + 1}/{PAGE_COUNT}
      </div>

      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 3, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: "#ff6b35", zIndex: 30 }} />

      {/* Manga page - using bundled image via require */}
      <div style={{ 
        position: "absolute", 
        top: "50%", 
        left: "50%", 
        transform: "translate(-50%, -50%)",
        width: "100%", 
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 5 
      }}>
        <img 
          src={IMAGES[currentPage]}
          alt={`Page ${currentPage + 1}`}
          style={{ 
            maxWidth: "95%",
            maxHeight: "80%",
            objectFit: "contain",
            borderRadius: 8,
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            opacity: opacity
          }}
        />
      </div>

      {/* Subtitle overlay */}
      <div style={{ 
        position: "absolute", 
        bottom: 40,
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subtitleIn * subtitleOut, 
        backgroundColor: "rgba(0,0,0,0.85)", 
        padding: "12px 24px",
        borderRadius: 8,
        maxWidth: "90%",
        zIndex: 30
      }}>
        <span style={{ fontSize: 18, color: "#fff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
          {SUBTITLES[currentPage]}
        </span>
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="OnePiece1178Final"
    component={OnePiece1178Final}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));