/**
 * One Piece Ch.1177 - Manga Video with Images + Voiceover
 * 16 pages • Dynamic timing based on panel density
 * Uses require() to bundle images
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

// Import all 16 images using require - webpack bundles them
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
  require('./public/page_13.png'),
  require('./public/page_14.png'),
  require('./public/page_15.png'),
  require('./public/page_16.png'),
];

const PAGE_COUNT = 16;

// Dynamic durations based on panel density (synced to 42.8s audio)
const PAGE_FRAMES = [94, 94, 94, 94, 75, 75, 75, 75, 75, 94, 75, 75, 75, 75, 75, 64];
const TOTAL_FRAMES = PAGE_FRAMES.reduce((a, b) => a + b, 0); // 1284

// Page titles
const TITLES = [
  "ONE PIECE Ch.1177",
  "New Allies",
  "Ancient Secrets",
  "The Truth",
  "Tested Bonds",
  "Epic Battle",
  "New Alliance",
  "Rising Stakes",
  "The War Begins",
  "Shocking Revelation",
  "Crew United",
  "Facing Odds",
  "Friendship Power",
  "The Aftermath",
  "Unanswered Questions",
  "To Be Continued..."
];

// Subtitle text - one per page matching narration
const SUBTITLES = [
  "Chapter 1177 continues the thrilling adventure. The Straw Hat Pirates face new challenges on their journey.",
  "The crew encounters mysterious new allies and dangerous enemies. Each member proves their worth.",
  "Ancient secrets begin to surface as the journey unfolds. The mystery of the Void Century continues.",
  "New revelations shock the crew to their core. The truth about the world government is darker.",
  "Bonds are tested as the stakes grow higher. Trust and friendship become their greatest weapons.",
  "Epic battles rage across the seas. Luffy pushes his limits to protect his crew.",
  "New allies join the fight against a common enemy. The war for the future begins here.",
  "As the chapter concludes, questions remain unanswered. The adventure continues.",
  "The crew faces their toughest challenge yet. Every member must give their all.",
  "Secrets from the past come to light. Nothing is as it seems in this world.",
  "Alliances are formed and broken. The stakes have never been higher.",
  "The final moments leave readers on a cliffhanger. Next chapter promises more action.",
  "Friendship and trust guide the Straw Hats. Their bond is unbreakable.",
  "New enemies emerge from the shadows. The fight is far from over.",
  "The truth about the One Piece draws closer. Every revelation changes everything.",
  "To be continued in Chapter 1178!"
];

const MangaVideo: React.FC = () => {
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

      {/* Manga page - fill screen without letterboxing */}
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
        zIndex: 5,
        overflow: "hidden"
      }}>
        <img 
          src={IMAGES[currentPage]}
          alt={`Page ${currentPage + 1}`}
          style={{ 
            width: "100%",
            height: "100%",
            objectFit: "cover",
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
    id="OnePiece1177"
    component={MangaVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));