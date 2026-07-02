import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const THEME = { primary: "#ff6b35", background: "#0a0a0a", text: "#ffffff" };
const PAGE_COUNT = 12;
const FRAMES_PER_PAGE = 140;
const TOTAL_FRAMES = PAGE_COUNT * FRAMES_PER_PAGE;

const TITLES = [
  "ONE PIECE Ch.1178",
  "Mysterious Island",
  "Ancient Secret",
  "The Truth",
  "Straw Hats United",
  "Epic Battle",
  "Clash of Powers",
  "Victory"
];

const SUBTITLES = [
  "The adventure continues as the Straw Hats discover a mysterious island with ancient secrets...",
  "An unexpected encounter changes everything! New friends or new enemies?",
  "Ancient technology revealed! The Void Century's secrets begin to unfold.",
  "The truth about the world government shocks everyone! What really happened 800 years ago?",
  "The crew must work together to face this new challenge. Teamwork makes the dream work!",
  "An epic battle ensues! Will our heroes be able to overcome this powerful foe?",
  "The clash of powers shakes the entire island! Who will come out on top?",
  "To be continued... Don't miss the next exciting episode!"
];

const OnePiece1178: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  
  const pageIndex = Math.min(Math.floor(frame / FRAMES_PER_PAGE), PAGE_COUNT - 1);
  const pageFrame = frame - pageIndex * FRAMES_PER_PAGE;
  const fadeIn = interpolate(pageFrame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const subtitleIn = interpolate(pageFrame, [40, 70], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(pageFrame, [FRAMES_PER_PAGE - 40, FRAMES_PER_PAGE - 10], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width, height, backgroundColor: THEME.background, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 100%)" }} />
      
      <div style={{ position: "absolute", top: 20, left: 30, fontSize: 20, color: THEME.primary, fontFamily: "Geist, sans-serif", letterSpacing: "0.1em", textTransform: "uppercase" }}>
        {TITLES[pageIndex]}
      </div>
      
      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 14, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif" }}>
        {pageIndex + 1}/{PAGE_COUNT}
      </div>
      
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
        <img 
          src={`manga_pages/page_${String(pageIndex + 1).padStart(2, '0')}.png`}
          alt={`Page ${pageIndex + 1}`}
          style={{ 
            width: width * 0.92, 
            height: "auto", 
            maxHeight: height * 0.85,
            objectFit: "contain",
            borderRadius: 8,
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
          }} 
        />
      </div>
      
      <div style={{ 
        position: "absolute", 
        bottom: 60,
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subtitleIn * subtitleOut, 
        backgroundColor: "rgba(0,0,0,0.85)", 
        padding: "14px 28px",
        borderRadius: 10, 
        fontSize: 20,
        color: "#ffffff", 
        fontFamily: "Geist, sans-serif", 
        textAlign: "center",
        maxWidth: "90%",
        zIndex: 10
      }}>
        {SUBTITLES[pageIndex]}
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition 
    id="OnePiece1178" 
    component={OnePiece1178} 
    durationInFrames={TOTAL_FRAMES} 
    fps={30} 
    width={1080} 
    height={1920} 
  />
));