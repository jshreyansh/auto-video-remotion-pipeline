/**
 * One Piece Chapter 1130 - PROPER VERSION
 * Slower, bigger, zoomed in, skips irrelevant pages
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

// 8 pages, 5 seconds each (was 10 pages at 3 seconds)
const PAGE_COUNT = 8;
const FRAMES_PER_PAGE = 150;
const THEME = { primary: "#ff6b35", background: "#0a0a0a", text: "#ffffff" };

// Images: skip pages 1 and 3, use pages 2,4,5,6,7,8,9,10
const pageIndices = [1, 3, 4, 5, 6, 7, 8, 9]; // 0-indexed (page 2, 4, 5, 6, 7, 8, 9, 10)

// Import images - these will be replaced with actual base64 data
const getImage = (index: number): string => {
  // Placeholder - will be filled by the build script
  return `page-${index}`;
};

const TITLES = [
  "Island Mystery",
  "Exploring the Island", 
  "Ancient Ruins",
  "Secret Revealed",
  "50 Years Ago",
  "The Truth",
  "Enemy Appears",
  "New Journey"
];

const SUBTITLES = [
  "Luffy arrives at a mysterious island...",
  "The crew explores the unknown land",
  "They discover ancient ruins!",
  "What secret lies within?",
  "The past is revealed...",
  "The shocking truth!",
  "A powerful enemy appears!",
  "The adventure continues..."
];

const OnePiecePro: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  const pageIndex = Math.min(Math.floor(frame / FRAMES_PER_PAGE), PAGE_COUNT - 1);
  const pageFrame = frame - pageIndex * FRAMES_PER_PAGE;
  
  // Slower animations
  const fadeIn = interpolate(pageFrame, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  const scale = 1 + interpolate(pageFrame, [0, FRAMES_PER_PAGE], [0.3, 1.5], { extrapolateRight: "clamp" });
  const subtitle = interpolate(pageFrame, [70, 110], [0, 1], { extrapolateRight: "clamp" });
  
  // Calculate which page to show
  const actualPage = pageIndices[pageIndex];
  
  return (
    <div style={{ width, height, backgroundColor: THEME.background, position: "relative", overflow: "hidden" }}>
      {/* Animated background */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(ellipse at 30% 20%, rgba(255,107,53,0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(0,255,136,0.08) 0%, transparent 50%), linear-gradient(180deg, #0a0a0a 0%, #111118 100%)" }} />
      
      {/* Title */}
      <div style={{ position: "absolute", top: 20, left: 30, fontSize: 28, color: THEME.primary, fontFamily: "Geist, sans-serif", letterSpacing: "0.15em", textTransform: "uppercase", opacity: fadeIn }}>
        {TITLES[pageIndex]}
      </div>
      
      {/* Page indicator */}
      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 16, color: "rgba(255,255,255,0.4)", fontFamily: "Geist, sans-serif" }}>
        Page {pageIndex + 1}/{PAGE_COUNT}
      </div>
      
      {/* Bigger manga - 50% larger */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) scale(${scale})`, opacity: fadeIn, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img 
          src={`/manga/pages/page-${String(actualPage + 1).padStart(3, '0')}.png`} 
          alt={`Page ${actualPage + 1}`} 
          style={{ 
            width: width * 1.35,
            height: "auto", 
            objectFit: "contain", 
            borderRadius: 12, 
            boxShadow: "0 25px 80px rgba(0,0,0,0.7)" 
          }} 
        />
      </div>
      
      {/* Bigger subtitle with more padding */}
      <div style={{ 
        position: "absolute", 
        bottom: 100,
        left: "50%", 
        transform: `translateX(-50%) scale(${subtitle})`, 
        opacity: subtitle, 
        backgroundColor: "rgba(0,0,0,0.9)", 
        padding: "24px 48px",
        borderRadius: 20, 
        fontSize: 32,
        color: THEME.text, 
        fontFamily: "Geist, sans-serif", 
        maxWidth: "90%", 
        textAlign: "center", 
        border: "2px solid rgba(255,107,53,0.6)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
      }}>
        {SUBTITLES[pageIndex]}
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition 
    id="OnePiecePro" 
    component={OnePiecePro} 
    durationInFrames={PAGE_COUNT * FRAMES_PER_PAGE} 
    fps={30} 
    width={1080} 
    height={1920} 
  />
));