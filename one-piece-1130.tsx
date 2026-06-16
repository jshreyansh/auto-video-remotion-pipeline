/**
 * One Piece Chapter 1130 - Manga Video
 * 
 * Takes extracted manga pages and creates an animated video
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const PAGE_COUNT = 10;
const FRAMES_PER_PAGE = 90; // 3 seconds per page

const THEME = {
  primary: "#00ff88",
  background: "#0a0a0a",
  text: "#ffffff",
  accent: "#ff6b35",
};

const MangaPage: React.FC<{
  pageIndex: number;
  imagePath: string;
  title?: string;
  subtitle?: string;
}> = ({ pageIndex, imagePath, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  // Page-specific animations
  const pageFrame = frame - pageIndex * FRAMES_PER_PAGE;
  
  // Fade in
  const fadeIn = interpolate(pageFrame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  
  // Slight zoom
  const scale = 1 + interpolate(pageFrame, [0, FRAMES_PER_PAGE], [0, 0.05], { extrapolateRight: "clamp" });
  
  // Subtitle appearance
  const subtitleDelay = interpolate(pageFrame, [40, 60], [0, 1], { extrapolateRight: "clamp" });
  
  // Page turn effect near end
  const pageTurn = interpolate(pageFrame, [FRAMES_PER_PAGE - 20, FRAMES_PER_PAGE], [0, 0.1], { extrapolateRight: "clamp" });
  
  return (
    <div style={{ width, height, backgroundColor: THEME.background, position: "relative", overflow: "hidden" }}>
      {/* Animated background */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: `
          radial-gradient(ellipse at 30% 20%, rgba(0,255,136,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 80%, rgba(255,107,53,0.06) 0%, transparent 50%),
          linear-gradient(180deg, #0a0a0a 0%, #111118 100%)
        `,
      }} />
      
      {/* Page title */}
      {title && (
        <div style={{
          position: "absolute",
          top: 25,
          left: 40,
          fontSize: 20,
          color: THEME.primary,
          fontFamily: "Geist, sans-serif",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          opacity: fadeIn,
        }}>
          {title}
        </div>
      )}
      
      {/* Page number */}
      <div style={{
        position: "absolute",
        top: 25,
        right: 40,
        fontSize: 14,
        color: "rgba(255,255,255,0.4)",
        fontFamily: "Geist, sans-serif",
      }}>
        Page {pageIndex + 1}/{PAGE_COUNT}
      </div>
      
      {/* Main manga page */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: fadeIn,
        maxWidth: "92%",
        maxHeight: "85%",
      }}>
        <img
          src={imagePath}
          alt={`One Piece Page ${pageIndex + 1}`}
          style={{
            width: "auto",
            height: "auto",
            maxWidth: "100%",
            maxHeight: "85vh",
            objectFit: "contain",
            borderRadius: 8,
            boxShadow: `0 ${10 + pageFrame * 0.05}px ${30 + pageFrame * 0.1}px rgba(0,0,0,0.5)`,
          }}
        />
      </div>
      
      {/* Page turn effect */}
      <div style={{
        position: "absolute",
        top: 0,
        right: 0,
        width: "15%",
        height: "100%",
        background: `linear-gradient(to right, transparent, rgba(0,0,0,${pageTurn * 5}))`,
        opacity: pageTurn * 10,
      }} />
      
      {/* Subtitle at bottom */}
      {subtitle && (
        <div style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: `translateX(-50%) scale(${subtitleDelay})`,
          opacity: subtitleDelay,
          backgroundColor: "rgba(0,0,0,0.85)",
          padding: "12px 28px",
          borderRadius: 10,
          fontSize: 20,
          color: THEME.text,
          fontFamily: "Geist, sans-serif",
          maxWidth: "80%",
          textAlign: "center",
          border: "1px solid rgba(255,255,255,0.1)",
        }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};

const OnePieceVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  
  // Determine which page to show
  const pageIndex = Math.min(Math.floor(frame / FRAMES_PER_PAGE), PAGE_COUNT - 1);
  const pageFrame = frame % FRAMES_PER_PAGE;
  
  // Page titles
  const pageTitles = [
    "Chapter 1130",
    "The Mystery Island",
    "Exploring the Island",
    "Discovery",
    "Ancient Secret",
    "Flashback",
    "The Truth",
    "Confrontation",
    "Resolution",
    "To Be Continued...",
  ];
  
  // Page subtitles
  const pageSubtitles = [
    "One Piece Chapter 1130 - English Dub",
    "Luffy and crew arrive at a mysterious island...",
    "What secrets does this island hold?",
    "They discover ancient ruins!",
    "An ancient kingdom was here...",
    "50 years ago...",
    "The true history revealed!",
    "Who was behind it all?",
    "A new adventure begins...",
    "Next chapter coming soon!",
  ];
  
  return (
    <MangaPage
      pageIndex={pageIndex}
      imagePath={`/manga/pages/page-${String(pageIndex + 1).padStart(3, '0')}.png`}
      title={pageTitles[pageIndex]}
      subtitle={pageSubtitles[pageIndex]}
    />
  );
};

// ============================================
// REGISTER
// ============================================

registerRoot(() => (
  <Composition
    id="OnePiece1130"
    component={OnePieceVideo}
    durationInFrames={PAGE_COUNT * FRAMES_PER_PAGE}
    fps={30}
    width={1080}
    height={1920}
  />
));