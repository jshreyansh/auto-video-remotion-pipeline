/**
 * How a Black Hole Works - ContentForge v2.0
 * 11 slides • Animation + Premium UI
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const SLIDE_FRAMES = [153, 212, 170, 178, 178, 187, 144, 153, 187, 178, 193];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 1933

const TITLES = [
  "BLACK HOLES",
  "IT STARTS WITH A STAR",
  "GRAVITY",
  "THE SINGULARITY",
  "EVENT HORIZON",
  "TIME DILATION",
  "HAWKING RADIATION",
  "SIZES",
  "COSMIC ENGINES",
  "MOST POWERFUL",
  "THE UNIVERSE"
];

const SUBTITLES = [
  "A black hole is one of the most mysterious objects in the universe. Let's understand how they work.",
  "It starts with a star. When a massive star runs out of fuel, it collapses under its own gravity. This creates an incredibly dense object.",
  "The gravity is so strong that nothing can escape. Not even light. This is why it's called a black hole.",
  "At the center is the singularity. An infinitely small point with infinite density. All the mass is crushed into this point.",
  "Around it is the event horizon. This is the point of no return. Cross this boundary and you can never escape.",
  "Nothing that crosses the event horizon can ever come back. Time actually slows down near the black hole from an outside perspective.",
  "But here's the strange part. Black holes aren't actually black. They glow with something called Hawking radiation.",
  "Black holes can range from tiny to supermassive. Some are millions of times more massive than our sun.",
  "When matter falls into a black hole, it heats up and creates bright jets of energy that we can see from Earth.",
  "Despite their name, black holes might be the most powerful engines in the universe. They shape galaxies and drive cosmic evolution.",
  "The study of black holes has taught us that reality is stranger than we ever imagined. The universe is full of wonders."
];

// V2.0 COMPONENTS (same as before)
const GlassCard = ({ children, glowColor = "#9c27b0" }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 32,
  }}>
    {children}
  </div>
);

const IconBox = ({ icon, label, index = 0 }) => {
  const frame = useCurrentFrame();
  const delay = index * 10;
  const adjustedFrame = Math.max(0, frame - delay);
  
  const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const scale = spring({ fps: 30, frame: adjustedFrame, config: { damping: 12, stiffness: 180 } });
  const y = interpolate(adjustedFrame, [0, 15], [30, 0]);
  
  return (
    <div style={{ 
      opacity, 
      transform: `scale(${scale}) translateY(${y}px)`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
    }}>
      <span style={{ fontSize: 56 }}>{icon}</span>
      <span style={{ fontSize: 20, color: "#fff" }}>{label}</span>
    </div>
  );
};

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{
      width: `${progress}%`,
      height: "100%",
      background: "linear-gradient(90deg, #9c27b0, #e1bee7)",
      boxShadow: "0 0 20px #9c27b0",
      borderRadius: 4,
    }} />
  </div>
);

const FloatingParticles = ({ count = 12, color = "rgba(156,39,176,0.3)" }) => {
  const frame = useCurrentFrame();
  return [...Array(count)].map((_, i) => {
    const y = interpolate(frame, [0, 300], [0, -200]);
    return (
      <div key={i} style={{
        position: "absolute",
        left: `${(i * 10) % 100}%`,
        top: `${(y + i * 50) % 100}%`,
        width: 4,
        height: 4,
        background: color,
        borderRadius: "50%",
      }} />
    );
  });
};

// BLACK HOLE VISUALS
const BlackHoleVisual = () => {
  const frame = useCurrentFrame();
  const pulse = interpolate(frame % 60, [0, 30, 60], [1, 1.1, 1]);
  const rotate = frame % 360;
  
  return (
    <div style={{ position: "relative", width: 300, height: 300 }}>
      {/* Accretion disk */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        width: 280, height: 280,
        borderRadius: "50%",
        background: "conic-gradient(from 0deg, #ff6b35, #ffd700, #ff6b35)",
        animation: "spin 2s linear infinite",
        transform: "translate(-50%, -50%)",
        opacity: 0.8,
      }} />
      {/* Event horizon */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        width: 120 * pulse, height: 120 * pulse,
        borderRadius: "50%",
        background: "#000",
        transform: "translate(-50%, -50%)",
        boxShadow: "0 0 40px #000",
      }} />
    </div>
  );
};

const renderSlideContent = (slideIndex) => {
  switch(slideIndex) {
    case 0: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <BlackHoleVisual />
        <div style={{ color: "#9c27b0", fontSize: 24 }}>Cosmic Mystery</div>
      </div>
    );
    case 1: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <StarCollapse />
        <IconBox icon="⭐" label="Massive Star" index={0} />
      </div>
    );
    case 2: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <GravityVisual />
        <div style={{ color: "#fff", fontSize: 24, textAlign: "center" }}>Nothing escapes - Not even light</div>
      </div>
    );
    case 3: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <SingularityVisual />
        <div style={{ color: "#e1bee7", fontSize: 20, textAlign: "center" }}>Infinite density in a point</div>
      </div>
    );
    case 4: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <EventHorizon />
        <div style={{ color: "#ff6b35", fontSize: 28, fontWeight: "bold" }}>Point of No Return</div>
      </div>
    );
    case 5: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <ClockVisual />
        <div style={{ color: "#fff", fontSize: 22, textAlign: "center" }}>Time slows down near black hole</div>
      </div>
    );
    case 6: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 100 }}>💫</div>
        <div style={{ color: "#9c27b0", fontSize: 32, fontWeight: "bold" }}>Hawking Radiation</div>
        <div style={{ color: "#888", fontSize: 20 }}>Black holes actually glow!</div>
      </div>
    );
    case 7: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <SizeComparison />
      </div>
    );
    case 8: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <AccretionDisk />
        <div style={{ color: "#fff", fontSize: 22, textAlign: "center" }}>Matter heats up → visible jets</div>
      </div>
    );
    case 9: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <PowerVisual />
        <div style={{ color: "#9c27b0", fontSize: 28, fontWeight: "bold" }}>Most Powerful Engines</div>
      </div>
    );
    case 10: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={{ fontSize: 100 }}>🌌</div>
        <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>The Universe is Full of Wonders</div>
        <IconBox icon="🔭" label="Keep Exploring" index={0} />
      </div>
    );
    default: return null;
  }
};

const StarCollapse = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
    <div style={{ width: 150, height: 150, borderRadius: "50%", background: "linear-gradient(135deg, #ffd700, #ff6b35)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 60 }}>⭐</span>
    </div>
    <span style={{ fontSize: 40, color: "#fff" }}>→</span>
    <div style={{ width: 80, height: 80, borderRadius: "50%", background: "#000", border: "3px solid #9c27b0" }} />
  </div>
);

const GravityVisual = () => (
  <div style={{ width: 300, height: 200, position: "relative" }}>
    <svg width="300" height="200" viewBox="0 0 300 200">
      <defs>
        <radialGradient id="gravityGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9c27b0" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="100" rx="100" ry="80" fill="url(#gravityGrad)" />
      <line x1="50" y1="50" x2="150" y2="100" stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />
      <line x1="250" y1="50" x2="150" y2="100" stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />
      <line x1="50" y1="150" x2="150" y2="100" stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />
      <line x1="250" y1="150" x2="150" y2="100" stroke="#fff" strokeWidth="2" strokeDasharray="5,5" />
    </svg>
  </div>
);

const SingularityVisual = () => (
  <div style={{ width: 200, height: 200, borderRadius: "50%", background: "#000", border: "3px solid #e1bee7", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 60px #9c27b0" }}>
    <span style={{ fontSize: 14, color: "#e1bee7" }}>∞</span>
  </div>
);

const EventHorizon = () => (
  <div style={{ width: 280, height: 280, borderRadius: "50%", background: "conic-gradient(from 0deg, transparent, #9c27b0, transparent)", animation: "spin 3s linear infinite", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 150, height: 150, borderRadius: "50%", background: "#000" }} />
  </div>
);

const ClockVisual = () => (
  <div style={{ display: "flex", gap: 40 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 100, height: 100, borderRadius: "50%", border: "4px solid #fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 40 }}>🕐</span>
      </div>
      <span style={{ color: "#fff", fontSize: 18 }}>Far away</span>
      <span style={{ color: "#888", fontSize: 14 }}>Fast time</span>
    </div>
    <span style={{ fontSize: 40, color: "#fff", alignSelf: "center" }}>→</span>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 100, height: 100, borderRadius: "50%", border: "4px solid #9c27b0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 40 }}>🕒</span>
      </div>
      <span style={{ color: "#fff", fontSize: 18 }}>Near black hole</span>
      <span style={{ color: "#888", fontSize: 14 }}>Slow time</span>
    </div>
  </div>
);

const SizeComparison = () => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 30 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#9c27b0" }} />
      <span style={{ color: "#888", fontSize: 14 }}>Small</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#9c27b0" }} />
      <span style={{ color: "#888", fontSize: 14 }}>Medium</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 120, height: 120, borderRadius: "50%", background: "linear-gradient(135deg, #9c27b0, #e1bee7)" }} />
      <span style={{ color: "#fff", fontSize: 16, fontWeight: "bold" }}>Supermassive</span>
      <span style={{ color: "#888", fontSize: 14 }}>Millions of suns</span>
    </div>
  </div>
);

const AccretionDisk = () => (
  <div style={{ width: 300, height: 200, position: "relative" }}>
    <div style={{ position: "absolute", top: 50, left: 50, width: 200, height: 100, borderRadius: "50%", background: "linear-gradient(90deg, #ff6b35, #ffd700, #ff6b35)", opacity: 0.8 }} />
    <div style={{ position: "absolute", top: 0, left: 140, width: 20, height: 80, background: "linear-gradient(to top, #fff, transparent)" }} />
    <div style={{ position: "absolute", top: 120, left: 140, width: 20, height: 80, background: "linear-gradient(to bottom, #fff, transparent)" }} />
  </div>
);

const PowerVisual = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
    <div style={{ display: "flex", gap: 30 }}>
      <IconBox icon="🌌" label="Shapes Galaxies" index={0} />
      <IconBox icon="⚡" label="Drives Evolution" index={1} />
    </div>
  </div>
);

// MAIN COMPONENT
const BlackHoleVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  let cumulativeFrames = 0;
  let currentSlide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulativeFrames + SLIDE_FRAMES[i]) {
      currentSlide = i;
      break;
    }
    cumulativeFrames += SLIDE_FRAMES[i];
  }

  const slideFrame = frame - cumulativeFrames;
  const duration = SLIDE_FRAMES[currentSlide];

  const entrance = interpolate(slideFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bounce = spring({ fps: 30, frame: slideFrame, config: { damping: 12, stiffness: 180 } });
  const float = interpolate(frame % 90, [0, 45, 90], [0, -8, 0]);
  const subtitleIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden", padding: 60 }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a0a2e 0%, #0a0a0a 100%)" }} />
      <FloatingParticles count={15} color="rgba(156,39,176,0.4)" />
      
      <div style={{ position: "absolute", top: 50, left: 60, right: 60, opacity: entrance, transform: `scale(${bounce})`, zIndex: 20 }}>
        <span style={{ fontSize: 48, color: "#9c27b0", fontWeight: "bold", textAlign: "center", display: "block", letterSpacing: "0.05em" }}>
          {TITLES[currentSlide]}
        </span>
      </div>

      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 18, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_FRAMES.length}
      </div>

      <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) translateY(${float}px)`, width: 900, height: 720, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: entrance }}>
        {renderSlideContent(currentSlide)}
      </div>

      <div style={{ position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)", opacity: subtitleIn * subtitleOut, zIndex: 30 }}>
        <GlassCard>
          <span style={{ fontSize: 36, color: "#fff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
            {SUBTITLES[currentSlide]}
          </span>
        </GlassCard>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="BlackHole"
    component={BlackHoleVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));