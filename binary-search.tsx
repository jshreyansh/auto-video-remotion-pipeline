/**
 * Binary Search Explained - ContentForge v3.1
 * A visual guide to binary search algorithm
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill, spring, Sequence } from "remotion";

// Total duration: ~30 seconds at 30fps = 900 frames (with 1 sec gaps added)
const SLIDE_FRAMES = [90, 130, 150, 140, 130, 120, 110, 90];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with subtitles
const SLIDES = [
  { 
    title: "BINARY SEARCH", 
    subtitle: "Binary Search. The fastest way to find data in a sorted list.",
    color: "#00ff88",
    visualType: "CONCEPT",
    visualData: { icon: "🔍", concept: "Search Algorithm" },
    bgImage: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800"
  },
  { 
    title: "THE PROBLEM", 
    subtitle: "Linear search checks each item one by one. Slow for millions of items.",
    color: "#ff6b6b",
    visualType: "COMPARISON",
    visualData: { left: "Linear Search", right: "Binary Search", leftVal: "O(n)", rightVal: "O(log n)" },
    bgImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
  },
  { 
    title: "THE KEY REQUIREMENT", 
    subtitle: "The list must be sorted. That's the secret sauce.",
    color: "#ffd93d",
    visualType: "PROCESS",
    visualData: { steps: ["Unsorted → Shuffle", "Sorted → Order"] },
    bgImage: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800"
  },
  { 
    title: "HOW IT WORKS", 
    subtitle: "Find the middle. If target is smaller, search left. If larger, search right. Repeat.",
    color: "#6bcb77",
    visualType: "FLOW",
    visualData: { input: "Sorted Array", process: "Check Middle", output: "Found!" },
    bgImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800"
  },
  { 
    title: "DIVIDE & CONQUER", 
    subtitle: "Each step cuts the search space in half. That's the power.",
    color: "#4d96ff",
    visualType: "TIMELINE",
    visualData: { phases: ["1000 → 500", "500 → 250", "250 → 125", "125 → 1"] },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  },
  { 
    title: "TIME COMPLEXITY", 
    subtitle: "O log n. For 1 billion items, you need only 30 comparisons max.",
    color: "#a855f7",
    visualType: "CONCEPT",
    visualData: { icon: "⚡", concept: "O(log n)" },
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800"
  },
  { 
    title: "IMPLEMENTATION", 
    subtitle: "Use two pointers: left and right. Calculate mid. Adjust bounds until found.",
    color: "#f97316",
    visualType: "PROCESS",
    visualData: { steps: ["left = 0", "right = n-1", "mid = (l+r)/2", "adjust bounds"] },
    bgImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800"
  },
  { 
    title: "USE CASES", 
    subtitle: "Databases, search bars, sorted arrays. Anywhere fast lookup matters.",
    color: "#06b6d4",
    visualType: "CLUSTER",
    visualData: { icons: ["🗄️", "🔎", "📚", "📱"] },
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
  },
];

// Engine Components (simplified versions for this video)
const GlassCard = ({ children, glowColor = "#00ff88", style = {} }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 40,
    ...style,
  }}>
    {children}
  </div>
);

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #00ff88, #00cc66)", boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

// Visual Components
const ConceptBox = ({ icon, concept, color, progress, delay = 0 }) => {
  const scale = interpolate(progress, [0, 0.5, 1], [0.8, 1.05, 1]);
  const opacity = interpolate(progress, [0, 0.3], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
    }}>
      <div style={{ fontSize: 120 }}>{icon}</div>
      <GlassCard glowColor={color}>
        <span style={{ fontSize: 36, color: "#fff", fontWeight: 600 }}>{concept}</span>
      </GlassCard>
    </div>
  );
};

const ComparisonBox = ({ left, right, leftVal, rightVal, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 60,
      alignItems: "center",
    }}>
      <GlassCard glowColor="#ff6b6b">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{left}</div>
          <div style={{ fontSize: 48, color: "#ff6b6b", fontWeight: "bold" }}>{leftVal}</div>
        </div>
      </GlassCard>
      <div style={{ fontSize: 40, color: "#fff" }}>vs</div>
      <GlassCard glowColor="#00ff88">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{right}</div>
          <div style={{ fontSize: 48, color: "#00ff88", fontWeight: "bold" }}>{rightVal}</div>
        </div>
      </GlassCard>
    </div>
  );
};

const ProcessSteps = ({ steps, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 30,
    }}>
      {steps.map((step, i) => (
        <GlassCard key={i} glowColor={color} style={{ padding: 30 }}>
          <span style={{ fontSize: 28, color: "#fff", whiteSpace: "nowrap" }}>{step}</span>
        </GlassCard>
      ))}
    </div>
  );
};

const DataFlow = ({ input, process, output, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      alignItems: "center",
      gap: 20,
    }}>
      <GlassCard glowColor={color} style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{input}</span>
      </GlassCard>
      <div style={{ fontSize: 30, color: "#fff" }}>→</div>
      <GlassCard glowColor={color} style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{process}</span>
      </GlassCard>
      <div style={{ fontSize: 30, color: "#fff" }}>→</div>
      <GlassCard glowColor="#00ff88" style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{output}</span>
      </GlassCard>
    </div>
  );
};

const Timeline = ({ phases, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 15,
    }}>
      {phases.map((phase, i) => (
        <GlassCard key={i} glowColor={color} style={{ padding: 20, minWidth: 200 }}>
          <span style={{ fontSize: 28, color: "#fff" }}>{phase}</span>
        </GlassCard>
      ))}
    </div>
  );
};

const IconCluster = ({ icons, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 40,
    }}>
      {icons.map((icon, i) => (
        <div key={i} style={{ fontSize: 80 }}>{icon}</div>
      ))}
    </div>
  );
};

// Render Visual based on type
const RenderVisual = ({ type, data, color, progress }) => {
  switch (type) {
    case "CONCEPT":
      return <ConceptBox icon={data.icon} concept={data.concept} color={color} progress={progress} />;
    case "COMPARISON":
      return <ComparisonBox left={data.left} right={data.right} leftVal={data.leftVal} rightVal={data.rightVal} color={color} progress={progress} />;
    case "PROCESS":
      return <ProcessSteps steps={data.steps} color={color} progress={progress} />;
    case "FLOW":
      return <DataFlow input={data.input} process={data.process} output={data.output} color={color} progress={progress} />;
    case "TIMELINE":
      return <Timeline phases={data.phases} color={color} progress={progress} />;
    case "CLUSTER":
      return <IconCluster icons={data.icons} color={color} progress={progress} />;
    default:
      return null;
  }
};

const BinarySearchVideo = () => {
  const frame = useCurrentFrame();
  
  // Calculate current slide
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
  const progress = Math.min(1, slideLocalFrame / 60);
  const titleOpacity = Math.min(1, slideLocalFrame / 25);
  const subOpacity = Math.min(1, (slideLocalFrame - 20) / 30);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 25)) / 25);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Ambient background */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 60%)`,
      }} />
      
      {/* Grid pattern */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
        backgroundSize: "50px 50px",
      }} />
      
      {/* Main content container */}
      <div style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: "translateX(-50%)",
        width: 1000,
        height: 800,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 20,
        zIndex: 5,
      }}>
        {/* Title - at very top */}
        <div style={{ marginBottom: 60, opacity: titleOpacity }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color,
              fontSize: 56,
              fontWeight: "bold",
              fontFamily: "Arial, sans-serif",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.2,
              textShadow: `0 0 40px ${currentSlide.color}40`,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* Visual component - now below title */}
        <RenderVisual 
          type={currentSlide.visualType} 
          data={currentSlide.visualData} 
          color={currentSlide.color}
          progress={progress}
        />
      </div>
      
      {/* Subtitle at bottom */}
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

export const BinarySearch = () => (
  <Composition
    id="BinarySearch"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={BinarySearchVideo}
  />
);

registerRoot(BinarySearch);
export default BinarySearch;
