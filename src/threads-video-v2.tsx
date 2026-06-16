/**
 * How Threads Work - ContentForge Video (v3.6)
 * Per-segment audio + animated visual components
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, Audio } from "remotion";
import { Engine } from "./components/engine";

// Segment audio imports (per-segment TTS)
import introAudio from "./segments/01-intro.wav";
import singleAudio from "./segments/02-single.wav";
import multiAudio from "./segments/03-multi.wav";
import coresAudio from "./segments/04-cpu-cores.wav";
import raceAudio from "./segments/05-race-condition.wav";
import syncAudio from "./segments/06-sync.wav";

const SLIDE_AUDIOS = [introAudio, singleAudio, multiAudio, coresAudio, raceAudio, syncAudio];

// Frame timing - exact matches per-segment audio
const SLIDE_FRAMES = [90, 199, 240, 273, 264, 207];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with ANIMATED visual types
const SLIDES = [
  { 
    title: "THREADS", 
    subtitle: "What is a thread?",
    color: "#3498db",
    visualType: "THREAD_FLOW",
    visualData: { type: "single", threadCount: 1 },
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  { 
    title: "SINGLE THREADED", 
    subtitle: "In a single-threaded program, the CPU executes one task at a time. It finishes one completely before starting the next.",
    color: "#e74c3c",
    visualType: "THREAD_FLOW",
    visualData: { type: "single", threadCount: 1 },
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
  },
  { 
    title: "MULTI-THREADED", 
    subtitle: "A multi-threaded program splits this into multiple threads. Each thread handles a different task, and the CPU switches between them, running them in parallel.",
    color: "#2ecc71",
    visualType: "THREAD_FLOW",
    visualData: { type: "parallel", threadCount: 3 },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  },
  { 
    title: "CPU CORES", 
    subtitle: "The actual parallelism depends on CPU cores. One core can only run one thread at a time. But with multiple cores, multiple threads run truly simultaneously.",
    color: "#9b59b6",
    visualType: "CPU_CORES",
    visualData: { coreCount: 4, activeCores: [0, 1, 2, 3] },
    bgImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800"
  },
  { 
    title: "RACE CONDITIONS", 
    subtitle: "Threads share the same memory. This creates risks. Two threads reading and writing the same variable simultaneously can cause inconsistent results, called a race condition.",
    color: "#f39c12",
    visualType: "RACE_CONDITION",
    visualData: { showCollision: true },
    bgImage: "https://images.unsplash.com/photo-1504639725590-34d0984398bd?w=800"
  },
  { 
    title: "SYNCHRONIZATION", 
    subtitle: "To fix this, we use synchronization primitives like mutexes and locks. They ensure only one thread accesses shared data at a time.",
    color: "#1abc9c",
    visualType: "LOCK",
    visualData: { locked: true },
    bgImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800"
  },
];

// ImageBackground Component
const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.3, children }) => {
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
          background: fallbackPattern === "gradient" 
            ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
            : "#0a0a0a",
        }} />
      )}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.6)" }} />
      {children}
    </AbsoluteFill>
  );
};

// Visual Renderer - with PER-SEGMENT AUDIO
const RenderVisual = ({ slideIndex, slide }) => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 10;

  // Render animated component based on type
  switch (visualType) {
    case "THREAD_FLOW":
      return (
        <Engine.ThreadFlow
          type={visualData.type || "single"}
          threadCount={visualData.threadCount || 1}
          position={{ x: 500, y: 480 }}
          color={color}
          speed={1}
        />
      );
    case "CPU_CORES":
      return (
        <Engine.CPUCoreAnimation
          coreCount={visualData.coreCount || 4}
          activeCores={visualData.activeCores || [0]}
          position={{ x: 500, y: 480 }}
        />
      );
    case "RACE_CONDITION":
      return (
        <Engine.RaceConditionAnimation
          position={{ x: 500, y: 480 }}
          showCollision={visualData.showCollision || true}
        />
      );
    case "LOCK":
      return (
        <Engine.LockAnimation
          locked={visualData.locked !== undefined ? visualData.locked : true}
          position={{ x: 500, y: 480 }}
          color={color}
        />
      );
    case "CONCEPT":
      return (
        <Engine.ConceptBox
          concept={visualData.concept || "Concept"}
          icon={visualData.icon || "💡"}
          description={visualData.description}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    case "PROCESS":
      return (
        <Engine.ProcessSteps
          steps={visualData.steps || ["Step 1", "Step 2", "Step 3"]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );
    default:
      return <div style={{ fontSize: 100, opacity: 0.8 }}>{visualData?.icon || "📺"}</div>;
  }
};

// Standard Components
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

// Main Component with PER-SEGMENT AUDIO
const ThreadsVideo = () => {
  const frame = useCurrentFrame();
  
  // Determine current slide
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
  
  // Animation timing
  const titleOpacity = Math.min(1, slideLocalFrame / 10);
  const subOpacity = Math.min(1, (slideLocalFrame - 5) / 15);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 10)) / 10);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* PER-SEGMENT AUDIO - plays only during this slide */}
      <Audio src={SLIDE_AUDIOS[currentSlideIndex]} />
      
      <ImageBackground localImage={currentSlide.bgImage} brightness={0.3}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* TITLE - AT TOP */}
      <div style={{
        position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)",
        width: 1000, height: 800, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "flex-start", paddingTop: 20, zIndex: 5,
      }}>
        <div style={{ marginBottom: 60 }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color, fontSize: 48, fontWeight: "bold", fontFamily: "Arial",
              textAlign: "center", margin: 0, lineHeight: 1.2, opacity: titleOpacity,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* VISUAL - IN MIDDLE (animated) */}
        <div style={{
          position: "absolute", top: 560, left: "50%", transform: "translate(-50%, -50%)",
          width: 1000, height: 600, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <RenderVisual slideIndex={currentSlideIndex} slide={currentSlide} />
        </div>
      </div>
      
      {/* SUBTITLE - AT BOTTOM */}
      <div style={{ 
        position: "absolute", bottom: 120, left: "50%", transform: "translateX(-50%)", 
        opacity: subOpacity * subOut, zIndex: 30, maxWidth: 900,
      }}>
        <GlassCard>
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* PROGRESS BAR */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const ThreadsComposition = () => (
  <Composition
    id="ThreadsVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={ThreadsVideo}
  />
);

registerRoot(ThreadsComposition);