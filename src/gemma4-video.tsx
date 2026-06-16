/**
 * Gemma 4 - ContentForge Video (v3.6)
 * Google's most intelligent open models
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, interpolate, spring, useVideoConfig } from "remotion";
import { Engine } from "./components/engine";

// Frame timing - from audio durations
const SLIDE_FRAMES = [114, 108, 99, 174, 129]; // ~3.8s, 3.6s, 3.3s, 5.8s, 4.3s at 30fps
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content slides
const SLIDES = [
  { 
    title: "GEMMA 4", 
    subtitle: "Meet Gemma 4, Google's most intelligent open models, built from Gemini 3 research and technology.",
    color: "#4285f4",
    visualType: "CONCEPT",
    visualData: { icon: "🚀", concept: "Next-Gen Open Models", description: "From Gemini research" },
    bgImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
  },
  { 
    title: "EFFICIENCY", 
    subtitle: "Maximum compute and memory efficiency. A new level of intelligence for mobile and IoT devices.",
    color: "#34a853",
    visualType: "CONCEPT",
    visualData: { icon: "⚡", concept: "Mobile-First AI", description: "Run locally anywhere" },
    bgImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800"
  },
  { 
    title: "INTELLIGENCE", 
    subtitle: "Unprecedented intelligence-per-parameter. Frontier intelligence on personal computers.",
    color: "#fbbc04",
    visualType: "CONCEPT",
    visualData: { icon: "🧠", concept: "More Per Param", description: " frontier AI, on your PC" },
    bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800"
  },
  { 
    title: "AGENTIC WORKFLOWS", 
    subtitle: "Build autonomous agents that plan, navigate apps, and complete tasks on your behalf, with native support for function calling.",
    color: "#ea4335",
    visualType: "CONCEPT",
    visualData: { icon: "🤖", concept: "Autonomous Agents", description: "Native function calling" },
    bgImage: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800"
  },
  { 
    title: "MULTIMODAL", 
    subtitle: "Develop applications with strong audio and visual understanding for rich multimodal support.",
    color: "#9c27b0",
    visualType: "CONCEPT",
    visualData: { icon: "👁️", concept: "See & Hear", description: "Audio + Visual AI" },
    bgImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800"
  },
];

// ImageBackground Component
const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.4, children }) => {
  const isRemoteUrl = localImage && (localImage.startsWith('http://') || localImage.startsWith('https://'));
  
  return (
    <AbsoluteFill>
      {isRemoteUrl ? (
        <div style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${localImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: `brightness(${brightness})`,
        }} />
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`,
        }} />
      )}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)" }} />
      {children}
    </AbsoluteFill>
  );
};

// GlassCard Component
const GlassCard = ({ title, subtitle, color, icon }) => {
  return (
    <div style={{
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(20px)",
      borderRadius: 24,
      padding: "40px 50px",
      border: `1px solid ${color}40`,
      boxShadow: `0 25px 50px -12px ${color}30`,
      maxWidth: 800,
      textAlign: "center",
    }}>
      {icon && (
        <div style={{ fontSize: 64, marginBottom: 20 }}>{icon}</div>
      )}
      <h1 style={{
        fontSize: 72,
        fontWeight: 800,
        color: "white",
        margin: "0 0 20px 0",
        letterSpacing: "-2px",
        textShadow: `0 0 40px ${color}80`,
      }}>
        {title}
      </h1>
      <p style={{
        fontSize: 28,
        color: "rgba(255,255,255,0.85)",
        lineHeight: 1.5,
        margin: 0,
        maxWidth: 700,
      }}>
        {subtitle}
      </p>
    </div>
  );
};

// Progress Bar
const ProgressBar = ({ progress, color }) => {
  return (
    <div style={{
      position: "absolute",
      bottom: 40,
      left: 40,
      right: 40,
      height: 6,
      background: "rgba(255,255,255,0.1)",
      borderRadius: 3,
      overflow: "hidden",
    }}>
      <div style={{
        width: `${progress * 100}%`,
        height: "100%",
        background: `linear-gradient(90deg, ${color}, ${color}cc)`,
        borderRadius: 3,
      }} />
    </div>
  );
};

// Main Component
const Gemma4Video = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Find current slide
  let accumulatedFrames = 0;
  let currentSlideIndex = 0;
  let frameInSlide = 0;
  
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < accumulatedFrames + SLIDE_FRAMES[i]) {
      currentSlideIndex = i;
      frameInSlide = frame - accumulatedFrames;
      break;
    }
    accumulatedFrames += SLIDE_FRAMES[i];
  }
  
  const currentSlide = SLIDES[currentSlideIndex];
  const totalProgress = frame / TOTAL_FRAMES;
  const slideProgress = frameInSlide / SLIDE_FRAMES[currentSlideIndex];
  
  // Animation
  const scale = interpolate(slideProgress, [0, 0.2, 0.8, 1], [0.9, 1.02, 1.02, 0.98]);
  const opacity = interpolate(slideProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0.9]);
  
  return (
    <AbsoluteFill>
      <ImageBackground localImage={currentSlide.bgImage} brightness={0.4}>
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: 60,
          transform: `scale(${scale})`,
          opacity,
        }}>
          <GlassCard 
            title={currentSlide.title}
            subtitle={currentSlide.subtitle}
            color={currentSlide.color}
            icon={currentSlide.visualData?.icon}
          />
        </div>
        <ProgressBar progress={totalProgress} color={currentSlide.color} />
      </ImageBackground>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="Gemma4"
    component={Gemma4Video}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));
