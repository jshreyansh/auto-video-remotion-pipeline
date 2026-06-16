/**
 * Why Working Longer Isn't Working - ContentForge v2.0
 * 10 slides • Animation + Premium UI
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const SLIDE_FRAMES = [131, 212, 283, 263, 172, 222, 202, 141, 253, 107];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 1986

const TITLES = [
  "THE 9-TO-5 IS DEAD",
  "THE OLD EQUATION",
  "THE PROBLEM",
  "STUDIES SHOW",
  "EFFICIENCY NOT HOURS",
  "REST IS PRODUCTIVITY",
  "WORK SMARTER",
  "COMPANIES WINNING",
  "THE NEW METRIC",
  "NEW RULES"
];

const SUBTITLES = [
  "Why working longer isn't working anymore. The 9-to-5 is dead, and here's why.",
  "The old equation was simple. More hours equals more work. More work equals success. But that equation no longer adds up.",
  "Here's the problem. Working longer hours doesn't mean you're being more productive. In fact, it's usually the opposite. Your brain gets tired, your creativity drops, and mistakes increase.",
  "Studies show that after about 50 hours per week, productivity actually declines sharply. And after 55 hours, you're not getting any additional work done at all.",
  "The real issue is efficiency, not hours. The most successful people don't work more. They work smarter.",
  "They're focused on results, not time spent at a desk. They know that rest is productivity. Sleep boosts creativity. Breaks improve focus.",
  "The future of work isn't about grinding longer. It's about working smarter with better tools, better processes, and better rest.",
  "The companies winning today understand this. They prioritize output over hours, outcomes over presence.",
  "So here's the truth. The era of equating busyness with success is over. The new metric is impact per hour, not hours at the desk.",
  "Work smarter, not longer. That's the new rules of productivity."
];

// V2.0 COMPONENTS

const GlassCard = ({ children, glowColor = "#ff6b35" }) => (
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
  const scale = spring({ frame: adjustedFrame, fps: 30, config: { damping: 12, stiffness: 180 } });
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
      background: "linear-gradient(90deg, #ff6b35, #ff8a65)",
      boxShadow: "0 0 20px #ff6b35",
      borderRadius: 4,
    }} />
  </div>
);

const FloatingParticles = ({ count = 12 }) => {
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
        background: "rgba(255,255,255,0.1)",
        borderRadius: "50%",
      }} />
    );
  });
};

// DIAGRAMS FOR EACH SLIDE
const renderSlideContent = (slideIndex) => {
  switch(slideIndex) {
    case 0: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <div style={{ width: 250, height: 250, borderRadius: "50%", background: "linear-gradient(135deg, #ff6b35, #ff8a65)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 80px #ff6b3550" }}>
          <span style={{ fontSize: 100, color: "#fff" }}>⏰</span>
        </div>
        <div style={{ display: "flex", gap: 20 }}>
          <IconBox icon="📉" label="Productivity" index={0} />
          <IconBox icon="📈" label="Declining" index={1} />
        </div>
      </div>
    );
    case 1: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <BoxWithGlow value="Hours" color="#ff6b35" />
          <span style={{ fontSize: 48, color: "#fff" }}>=</span>
          <BoxWithGlow value="Success" color="#4caf50" />
        </div>
        <div style={{ color: "#888", fontSize: 22, textAlign: "center" }}>The old formula no longer works</div>
      </div>
    );
    case 2: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <ProblemIcons />
        <div style={{ color: "#fff", fontSize: 24 }}>Brain gets tired → Creativity drops → Mistakes increase</div>
      </div>
    );
    case 3: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <GraphVisual />
        <div style={{ display: "flex", gap: 40 }}>
          <StatBox value="50" label="Hours" sub="Productivity drops" />
          <StatBox value="55" label="Hours" sub="Zero output" />
        </div>
      </div>
    );
    case 4: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 80 }}>🎯</div>
        <div style={{ fontSize: 32, color: "#fff", textAlign: "center" }}>Efficiency, not hours</div>
        <div style={{ display: "flex", gap: 20 }}>
          <IconBox icon="🧠" label="Smart" index={0} />
          <IconBox icon="⚡" label="Fast" index={1} />
          <IconBox icon="📊" label="Results" index={2} />
        </div>
      </div>
    );
    case 5: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <IconBox icon="😴" label="Sleep" index={0} />
          <IconBox icon="💡" label="Creativity" index={1} />
          <IconBox icon="🎯" label="Focus" index={2} />
        </div>
        <div style={{ color: "#4caf50", fontSize: 28, fontWeight: "bold" }}>Rest = Productivity</div>
      </div>
    );
    case 6: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 80 }}>🔧</div>
        <div style={{ fontSize: 28, color: "#fff", textAlign: "center" }}>
          Better tools + Better processes + Better rest
        </div>
      </div>
    );
    case 7: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <TrophyIcon />
        <div style={{ color: "#fff", fontSize: 24, textAlign: "center" }}>Output over hours, Outcomes over presence</div>
      </div>
    );
    case 8: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <MetricBox />
        <div style={{ color: "#ff6b35", fontSize: 28 }}>Impact per hour, not hours at desk</div>
      </div>
    );
    case 9: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <FinalMessage />
        <IconBox icon="⚡" label="Work Smarter" index={0} />
      </div>
    );
    default: return null;
  }
};

const BoxWithGlow = ({ value, color }) => (
  <div style={{
    width: 160, height: 160,
    background: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    border: `3px solid ${color}`,
    boxShadow: `0 0 40px ${color}40`,
    display: "flex", alignItems: "center", justifyContent: "center",
  }}>
    <span style={{ fontSize: 24, color: "#fff", fontWeight: "bold" }}>{value}</span>
  </div>
);

const ProblemIcons = () => (
  <div style={{ display: "flex", gap: 30 }}>
    <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#f44336", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 48 }}>🧠</span>
    </div>
    <span style={{ fontSize: 40, color: "#fff" }}>→</span>
    <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#ff9800", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 48 }}>📉</span>
    </div>
    <span style={{ fontSize: 40, color: "#fff" }}>→</span>
    <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#f44336", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 48 }}>❌</span>
    </div>
  </div>
);

const GraphVisual = () => (
  <div style={{ width: 400, height: 200, position: "relative" }}>
    <svg width="400" height="200">
      <line x1="0" y1="180" x2="400" y2="180" stroke="#fff" strokeWidth="2" />
      <line x1="0" y1="180" x2="0" y2="0" stroke="#fff" strokeWidth="2" />
      <path d="M0,180 Q100,170 150,100 T300,40 L400,20" fill="none" stroke="#ff6b35" strokeWidth="4" />
      <line x1="200" y1="40" x2="200" y2="180" stroke="#f44336" strokeWidth="2" strokeDasharray="10,5" />
      <line x1="280" y1="40" x2="280" y2="180" stroke="#f44336" strokeWidth="2" strokeDasharray="10,5" />
    </svg>
  </div>
);

const StatBox = ({ value, label, sub }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <span style={{ fontSize: 48, color: "#ff6b35", fontWeight: "bold" }}>{value}</span>
    <span style={{ fontSize: 20, color: "#fff" }}>{label}</span>
    <span style={{ fontSize: 16, color: "#888" }}>{sub}</span>
  </div>
);

const TrophyIcon = () => (
  <div style={{ width: 200, height: 200, background: "linear-gradient(135deg, #ffd700, #ff8c00)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 60px #ffd70050" }}>
    <span style={{ fontSize: 100 }}>🏆</span>
  </div>
);

const MetricBox = () => (
  <div style={{ width: 350, height: 200, background: "rgba(255,107,53,0.2)", borderRadius: 16, border: "3px solid #ff6b35", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <div style={{ fontSize: 48, color: "#fff", fontWeight: "bold" }}>IMPACT</div>
    <div style={{ fontSize: 48, color: "#ff6b35", fontWeight: "bold" }}>per hour</div>
    <div style={{ fontSize: 24, color: "#888" }}>NOT</div>
    <div style={{ fontSize: 24, color: "#888" }}>hours at desk</div>
  </div>
);

const FinalMessage = () => (
  <div style={{ display: "flex", gap: 20 }}>
    <div style={{ padding: "20px 40px", background: "#ff6b35", borderRadius: 12 }}>
      <span style={{ fontSize: 36, color: "#fff", fontWeight: "bold" }}>WORK</span>
    </div>
    <div style={{ padding: "20px 40px", background: "#4caf50", borderRadius: 12 }}>
      <span style={{ fontSize: 36, color: "#fff", fontWeight: "bold" }}>SMARTER</span>
    </div>
  </div>
);

// MAIN COMPONENT
const WorkVideo: React.FC = () => {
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

  // Animations
  const entrance = interpolate(slideFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bounce = spring({ frame: slideFrame, fps: 30, config: { damping: 12, stiffness: 180 } });
  const float = interpolate(frame % 90, [0, 45, 90], [0, -8, 0]);
  const subtitleIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden", padding: 60 }}>
      {/* Animated gradient background */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)" }} />
      
      {/* Floating particles */}
      <FloatingParticles count={12} />
      
      {/* Title with bounce */}
      <div style={{ position: "absolute", top: 50, left: 60, right: 60, opacity: entrance, transform: `scale(${bounce})`, zIndex: 20 }}>
        <span style={{ fontSize: 48, color: "#ff6b35", fontWeight: "bold", textAlign: "center", display: "block", letterSpacing: "0.05em" }}>
          {TITLES[currentSlide]}
        </span>
      </div>

      {/* Slide indicator */}
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 18, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_FRAMES.length}
      </div>

      {/* Visual area with float */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) translateY(${float}px)`, width: 900, height: 720, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: entrance }}>
        {renderSlideContent(currentSlide)}
      </div>

      {/* Subtitle glass card */}
      <div style={{ position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)", opacity: subtitleIn * subtitleOut, zIndex: 30 }}>
        <GlassCard>
          <span style={{ fontSize: 36, color: "#fff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
            {SUBTITLES[currentSlide]}
          </span>
        </GlassCard>
      </div>

      {/* Glow progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="WorkSmarter"
    component={WorkVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));