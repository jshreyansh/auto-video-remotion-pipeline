/**
 * How QR Code Works - ContentForge v3.0
 * 34 seconds (matching audio duration)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

// Frame timing - total 1020 frames (~34s at 30fps) - audio is 43s = 1300 frames
const SLIDE_FRAMES = [160, 190, 210, 200, 210, 190, 140];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with subtitles matching voiceover
const SLIDES = [
  { title: "WHAT IS A QR CODE?", subtitle: "Quick Response. A machine-readable code made of black squares on a white background.", color: "#00ff88" },
  { title: "HOW IT STORES DATA", subtitle: "Data is stored in both the pattern of squares and the error correction codes built into it.", color: "#ff00ff" },
  { title: "THE THREE MAIN PARTS", subtitle: "Position markers tell the scanner where the code begins. Data follows a specific grid pattern.", color: "#3498db" },
  { title: "ERROR CORRECTION", subtitle: "QR codes can recover up to 30% of damaged data. That's why you can still scan a scratched code.", color: "#ff6600" },
  { title: "TYPES OF DATA", subtitle: "QR codes can store URLs, text, contact info, WiFi credentials, and even cryptocurrency addresses.", color: "#ffff00" },
  { title: "WHY IT'S SO FAST", subtitle: "Unlike barcodes scanned one by one, QR codes are read all at once from a 2D matrix.", color: "#00ff88" },
  { title: "THE MAGIC", subtitle: "It transforms physical objects into digital doors. Scan a square, open a world.", color: "#ff00ff" },
];

const ICONS = ["📱", "🔲", "🎯", "🛡️", "💾", "⚡", "✨"];

// GlassCard - v3.0 standard
const GlassCard = ({ children, glowColor = "#00ff88" }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 40,
  }}>
    {children}
  </div>
);

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, #00ff88, #00cc66)`, boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

// QR Code visual component
const QRPattern = ({ color }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.05) * 0.1 + 0.9;
  
  return (
    <div style={{
      width: 300,
      height: 300,
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gridTemplateRows: "repeat(7, 1fr)",
      gap: 2,
      transform: `scale(${pulse})`,
      opacity: 0.9,
    }}>
      {/* Corner markers */}
      {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
        const isCorner = (r < 3 && c < 3) || (r < 3 && c > 3) || (r > 3 && c < 3);
        const isBorder = (r === 0 || r === 6 || c === 0 || c === 6) && (r < 3 || r > 3) && (c < 3 || c > 3);
        const isFilled = isCorner || (r === 3 && c === 3);
        return (
          <div key={`${r}-${c}`} style={{
            background: isFilled ? color : isBorder ? color : "transparent",
            opacity: isFilled ? 1 : 0.5,
          }} />
        );
      }))}
    </div>
  );
};

const QRCodeVideo = () => {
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
  
  const currentSlide = SLIDES[currentSlideIndex];
  const slideLocalFrame = frame - frameOffset;
  const slideDuration = SLIDE_FRAMES[currentSlideIndex];
  
  // Animations
  const titleOpacity = Math.min(1, slideLocalFrame / 30);
  const subOpacity = Math.min(1, (slideLocalFrame - 15) / 25);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 20)) / 20);
  const iconOpacity = Math.min(1, slideLocalFrame / 15);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background gradient */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}15 0%, transparent 50%)`,
      }} />
      
      {/* Main visual container */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: 1000,
        height: 800,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 5,
      }}>
        {/* QR Pattern visual */}
        <div style={{ marginBottom: 30, opacity: iconOpacity }}>
          <QRPattern color={currentSlide.color} />
        </div>
        
        {/* Title - GlassCard */}
        <GlassCard glowColor={currentSlide.color}>
          <h1 style={{
            color: currentSlide.color,
            fontSize: 52,
            fontWeight: "bold",
            fontFamily: "Arial",
            textAlign: "center",
            margin: 0,
            lineHeight: 1.2,
            textShadow: `0 0 40px ${currentSlide.color}40`,
            opacity: titleOpacity,
          }}>
            {currentSlide.title}
          </h1>
        </GlassCard>
      </div>
      
      {/* Subtitle - GlassCard at bottom */}
      <div style={{ 
        position: "absolute", 
        bottom: 120, 
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subOpacity * subOut, 
        zIndex: 30,
        maxWidth: 900,
      }}>
        <GlassCard>
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const QRCode = () => (
  <Composition
    id="QRCode"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={QRCodeVideo}
  />
);

registerRoot(QRCode);
export default QRCode;