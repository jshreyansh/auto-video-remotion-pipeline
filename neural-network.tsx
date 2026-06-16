/**
 * Neural Networks Explained - ContentForge v2.1
 * Synced with voiceover (34s = 1020 frames)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

// Match audio duration: 34s at 30fps = 1020 frames
// Distribute across 7 slides
const SLIDE_FRAMES = [120, 150, 160, 150, 160, 150, 130];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with subtitles timed to voiceover
const SLIDES = [
  { title: "NEURAL NETWORKS", subtitle: "Neural Networks. How machines learn like humans.", color: "#00ff88" },
  { title: "INSPIRED BY THE BRAIN", subtitle: "Neural networks mimic how our brains process information.", color: "#ff00ff" },
  { title: "THREE LAYERS", subtitle: "Input receives data. Hidden layers process patterns. Output delivers results.", color: "#3498db" },
  { title: "HOW IT LEARNS", subtitle: "Forward pass makes a prediction. Error is calculated. Backpropagation adjusts weights.", color: "#ff6600" },
  { title: "TRAINING DATA", subtitle: "The more quality data, the better the network learns patterns.", color: "#ffff00" },
  { title: "WEIGHTS & BIASES", subtitle: "These are the parameters the network adjusts during training.", color: "#00ff88" },
  { title: "THE MAGIC", subtitle: "They learn from data without being explicitly programmed. That's the power.", color: "#ff00ff" },
];

const ICONS = ["🧠", "⚡", "🔄", "🎯", "📊", "⚙️", "✨"];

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
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #00ff88, #00cc66)", boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

const NeuralNetworkVideo = () => {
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
  
  const titleOpacity = Math.min(1, slideLocalFrame / 30);
  const subOpacity = Math.min(1, (slideLocalFrame - 15) / 25);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 20)) / 20);
  const iconOpacity = Math.min(1, slideLocalFrame / 15);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}15 0%, transparent 50%)`,
      }} />
      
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
        <div style={{ fontSize: 100, marginBottom: 40, opacity: iconOpacity, transform: `scale(${iconOpacity})` }}>
          {ICONS[currentSlideIndex]}
        </div>
        
        <GlassCard glowColor={currentSlide.color}>
          <h1 style={{
            color: currentSlide.color,
            fontSize: 56,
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
      
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const NeuralNetwork = () => (
  <Composition
    id="NeuralNetwork"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={NeuralNetworkVideo}
  />
);

registerRoot(NeuralNetwork);
export default NeuralNetwork;