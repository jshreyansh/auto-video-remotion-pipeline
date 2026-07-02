/**
 * US vs Iran Tensions - ContentForge v3.2
 * Ongoing conflict analysis
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

// Total duration: ~32 seconds at 30fps = 960 frames (with 1 sec gaps)
const SLIDE_FRAMES = [90, 130, 150, 140, 130, 120, 110, 90];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Content with subtitles
const SLIDES = [
  { 
    title: "US VS IRAN", 
    subtitle: "US vs Iran. The escalating tensions in the Middle East.",
    color: "#ff4444",
    visualType: "CONCEPT",
    visualData: { icon: "⚔️", concept: "Geopolitical Crisis" }
  },
  { 
    title: "THE ROOT CAUSE", 
    subtitle: "Nuclear program sanctions, regional influence, and decades of mutual distrust.",
    color: "#ffaa00",
    visualType: "PROCESS",
    visualData: { steps: ["Nuclear Program", "Sanctions", "Regional Power", "Trust Deficit"] }
  },
  { 
    title: "MILITARY PRESENCE", 
    subtitle: "US maintains carrier groups and bases across the Gulf. Iran responds with proxies.",
    color: "#ff6b6b",
    visualType: "COMPARISON",
    visualData: { left: "US Forces", right: "Iran Proxies", leftVal: "Air & Sea", rightVal: "Ground" }
  },
  { 
    title: "SANCTIONS WAR", 
    subtitle: "Economic warfare strangling Iran's economy. Oil exports crippled. Currency collapsed.",
    color: "#ffd93d",
    visualType: "TIMELINE",
    visualData: { phases: ["Oil Ban", "Banking Block", "Asset Freeze", "Trade Cutoff"] }
  },
  { 
    title: "REGIONAL ALLIES", 
    subtitle: "Israel and Saudi Arabia side with US. Iran backed by Iraq, Syria, Lebanon, Yemen.",
    color: "#6bcb77",
    visualType: "CLUSTER",
    visualData: { icons: ["🇮🇱", "🇸🇦", "🇮🇶", "🇸🇾", "🇱🇧", "🇾🇪"] }
  },
  { 
    title: "ESCALATION CYCLE", 
    subtitle: "Each attack demands response. Tit-for-tat retaliation keeping both sides on edge.",
    color: "#ff4444",
    visualType: "FLOW",
    visualData: { input: "Provocation", process: "Retaliation", output: "Escalation" }
  },
  { 
    title: "OIL MARKET IMPACT", 
    subtitle: "Any conflict threatens global oil supply. Prices spike on speculation.",
    color: "#4d96ff",
    visualType: "CONCEPT",
    visualData: { icon: "🛢️", concept: "Energy Crisis" }
  },
  { 
    title: "THE STAKES", 
    subtitle: "Full-scale war means global recession. Diplomacy or disaster.",
    color: "#a855f7",
    visualType: "CONCEPT",
    visualData: { icon: "🌍", concept: "Global Stakes" }
  },
];

// Engine Components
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
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #ff4444, #ff0000)", boxShadow: "0 0 20px #ff4444", borderRadius: 4 }} />
  </div>
);

// Visual Components
const ConceptBox = ({ icon, concept, color, progress }) => {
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
      <GlassCard glowColor="#ff4444">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{left}</div>
          <div style={{ fontSize: 48, color: "#ff4444", fontWeight: "bold" }}>{leftVal}</div>
        </div>
      </GlassCard>
      <div style={{ fontSize: 40, color: "#fff" }}>vs</div>
      <GlassCard glowColor="#ffaa00">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{right}</div>
          <div style={{ fontSize: 48, color: "#ffaa00", fontWeight: "bold" }}>{rightVal}</div>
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
      <GlassCard glowColor="#ff4444" style={{ padding: 30 }}>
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
      gap: 30,
      flexWrap: "wrap",
      justifyContent: "center",
      maxWidth: 600,
    }}>
      {icons.map((icon, i) => (
        <div key={i} style={{ fontSize: 60 }}>{icon}</div>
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

const USIranVideo = () => {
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
      
      {/* Main content container - title at top */}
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
        
        {/* Visual component - in middle */}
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

export const USIran = () => (
  <Composition
    id="USIran"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={USIranVideo}
  />
);

registerRoot(USIran);
export default USIran;
