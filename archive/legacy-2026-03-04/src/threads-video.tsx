/**
 * How Threads Work - ContentForge Video (v3.5)
 * Segment-based sync with exact frame matching
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// Frame timing - EXACT matches per-segment audio durations (measured)
// intro: 23, single: 199, multi: 240, cpu-cores: 273, race: 264, sync: 207
// Total: 1206 frames = 40.2s @ 30fps (matches audio exactly)
// Visual-heavy: slide 0 (PROCESS) gets min 90 frames
const SLIDE_FRAMES = [90, 199, 240, 273, 264, 207];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content: How Threads Work
const SLIDES = [
  { 
    title: "THREADS", 
    subtitle: "What is a thread?",
    color: "#3498db",
    visualType: "PROCESS",
    visualData: { 
      steps: ["Task 1", "Task 2", "Task 3"],
      labels: ["Single Thread", "Multi Thread", "Parallel"]
    },
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  { 
    title: "SINGLE THREADED", 
    subtitle: "In a single-threaded program, the CPU executes one task at a time. It finishes one completely before starting the next.",
    color: "#e74c3c",
    visualType: "CONCEPT",
    visualData: { icon: "🔄", concept: "One at a time", description: "Sequential execution" },
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
  },
  { 
    title: "MULTI-THREADED", 
    subtitle: "A multi-threaded program splits this into multiple threads. Each thread handles a different task, and the CPU switches between them, running them in parallel.",
    color: "#2ecc71",
    visualType: "CONCEPT",
    visualData: { icon: "⚡", concept: "Parallel execution", description: "Concurrent tasks" },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  },
  { 
    title: "CPU CORES", 
    subtitle: "The actual parallelism depends on CPU cores. One core can only run one thread at a time. But with multiple cores, multiple threads run truly simultaneously.",
    color: "#9b59b6",
    visualType: "CONCEPT",
    visualData: { icon: "🖥️", concept: "Hardware parallelism", description: "Cores determine true parallel" },
    bgImage: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800"
  },
  { 
    title: "RACE CONDITIONS", 
    subtitle: "Threads share the same memory. This creates risks. Two threads reading and writing the same variable simultaneously can cause inconsistent results, called a race condition.",
    color: "#f39c12",
    visualType: "CONCEPT",
    visualData: { icon: "⚠️", concept: "Shared memory risk", description: "Data inconsistency" },
    bgImage: "https://images.unsplash.com/photo-1504639725590-34d0984398bd?w=800"
  },
  { 
    title: "SYNCHRONIZATION", 
    subtitle: "To fix this, we use synchronization primitives like mutexes and locks. They ensure only one thread accesses shared data at a time.",
    color: "#1abc9c",
    visualType: "CONCEPT",
    visualData: { icon: "🔒", concept: "Mutexes & Locks", description: "Safe access" },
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

// Visual Renderer
const RenderVisual = ({ slideIndex, slide }) => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 10;

  switch (visualType) {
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

// Main Component
const ThreadsVideo = () => {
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
  
  const titleOpacity = Math.min(1, slideLocalFrame / 10);
  const subOpacity = Math.min(1, (slideLocalFrame - 5) / 15);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 10)) / 10);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <ImageBackground localImage={currentSlide.bgImage} brightness={0.3}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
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
        
        {/* VISUAL - IN MIDDLE */}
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