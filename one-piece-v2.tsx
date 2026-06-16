import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const PAGE_COUNT = 10;
const FRAMES_PER_PAGE = 90;
const THEME = { primary: "#ff6b35", background: "#0a0a0a", text: "#ffffff" };

const OnePieceV2: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const pageIndex = Math.min(Math.floor(frame / FRAMES_PER_PAGE), PAGE_COUNT - 1);
  const pageFrame = frame - pageIndex * FRAMES_PER_PAGE;
  
  const fadeIn = interpolate(pageFrame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  const scale = 1 + interpolate(pageFrame, [0, FRAMES_PER_PAGE], [0, 0.05], { extrapolateRight: "clamp" });
  const subtitle = interpolate(pageFrame, [40, 60], [0, 1], { extrapolateRight: "clamp" });
  
  const titles = ["Chapter 1130", "Island Mystery", "Exploration", "Ancient Ruins", "Secret Revealed", "Flashback", "The Truth", "Enemy", "New Journey", "To Be Continued"];
  const subtitles = [
    "One Piece Chapter 1130",
    "A mysterious island appears...",
    "Luffy and crew explore",
    "Ancient secrets uncovered",
    "What happened 50 years ago?",
    "The history is revealed",
    "The island's dark past",
    "A powerful enemy appears",
    "Adventure continues!",
    "Next chapter soon!"
  ];
  
  return (
    <div style={{ width, height, backgroundColor: THEME.background, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(ellipse at 30% 20%, rgba(255,107,53,0.1) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(0,255,136,0.08) 0%, transparent 50%), linear-gradient(180deg, #0a0a0a 0%, #111118 100%)" }} />
      <div style={{ position: "absolute", top: 25, left: 40, fontSize: 20, color: THEME.primary, fontFamily: "Geist, sans-serif", letterSpacing: "0.15em", textTransform: "uppercase", opacity: fadeIn }}>{titles[pageIndex]}</div>
      <div style={{ position: "absolute", top: 25, right: 40, fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "Geist, sans-serif" }}>Page {pageIndex + 1}/{PAGE_COUNT}</div>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) scale(${scale})`, opacity: fadeIn }}>
        <img src={`/manga/pages_v2/page-${String(pageIndex + 1).padStart(3, '0')}.png`} style={{ maxWidth: "92%", maxHeight: "85vh", objectFit: "contain", borderRadius: 8, boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }} />
      </div>
      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: `translateX(-50%) scale(${subtitle})`, opacity: subtitle, backgroundColor: "rgba(0,0,0,0.85)", padding: "12px 28px", borderRadius: 10, fontSize: 20, color: THEME.text, fontFamily: "Geist, sans-serif", maxWidth: "80%", textAlign: "center", border: "1px solid rgba(255,255,255,0.1)" }}>{subtitles[pageIndex]}</div>
    </div>
  );
};

registerRoot(() => <Composition id="OnePiece1130V2" component={OnePieceV2} durationInFrames={PAGE_COUNT * FRAMES_PER_PAGE} fps={30} width={1080} height={1920} />);
