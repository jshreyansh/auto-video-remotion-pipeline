/**
 * Entrepreneurship - ContentForge v2.1 (Fixed)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, spring } from "remotion";

const SLIDE_FRAMES = [170, 230, 180, 110, 190, 160, 170, 150, 140, 170, 155];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const TITLES = [
  "ENTREPRENEURSHIP",
  "IT STARTS WITH A PROBLEM",
  "OBSERVATION",
  "SEE OPPORTUNITIES",
  "ITERATION",
  "JUST START",
  "EMBRACE FAILURE",
  "PERSISTENCE",
  "BUILD YOUR TEAM",
  "VALUE NOT VANITY",
  "ENJOY THE JOURNEY"
];

const SUBTITLES = [
  "Entrepreneurship is the art of creating something from nothing. It is about solving problems and building the future.",
  "It starts with a problem. The best entrepreneurs do not start with a product. They start with a pain point they want to solve.",
  "The first step is observation. Watch how people struggle. Find the friction in everyday life. That is your opportunity.",
  "Most people see problems. Entrepreneurs see opportunities. The difference is action.",
  "Building a business is about iteration. Your first idea will probably be wrong. That is fine. You will learn and adapt.",
  "The key is to start before you are ready. Do not wait for perfection. Launch, learn, and iterate.",
  "Failure is part of the process. Every successful entrepreneur has failed multiple times. It is how you learn.",
  "The only way to succeed is to keep going when others quit. Persistence beats talent.",
  "Surround yourself with people smarter than you. Build a team that complements your weaknesses.",
  "Focus on value, not vanity. Build something people actually need. Metrics that matter are retention and referral.",
  "Finally, enjoy the journey. Entrepreneurship is hard but rewarding. The lessons learned last a lifetime."
];

// v2.1 COMPONENTS - LARGER + SAFER

const GlassCard = ({ children, glowColor = "#ffa726" }) => (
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

// LARGER: 180x180 boxes, 64px icons, safe animations
const IconBox = ({ icon, label, index = 0 }) => {
  const frame = useCurrentFrame();
  const delay = index * 8;
  const adjustedFrame = Math.max(0, frame - delay);
  
  // SAFER: smaller scale (0.95-1.0)
  const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(adjustedFrame, [0, 20], [0.95, 1], { extrapolateRight: "clamp" });
  
  return (
    <div style={{ 
      width: 180, height: 180,  // LARGER
      background: "rgba(255,255,255,0.1)",
      borderRadius: 16,
      border: "2px solid #ffa72640",
      opacity, 
      transform: `scale(${scale})`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    }}>
      <span style={{ fontSize: 64 }}>{icon}</span>  {/* LARGER */}
      <span style={{ fontSize: 22, color: "#fff" }}>{label}</span>
    </div>
  );
};

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #ffa726, #ffcc80)", boxShadow: "0 0 20px #ffa726", borderRadius: 4 }} />
  </div>
);

const FloatingParticles = ({ count = 12 }) => {
  const frame = useCurrentFrame();
  return [...Array(count)].map((_, i) => {
    const y = interpolate(frame, [0, 300], [0, -150]);  // Smaller movement
    return <div key={i} style={{ position: "absolute", left: `${(i * 10) % 100}%`, top: `${(y + i * 50) % 100}%`, width: 4, height: 4, background: "rgba(255,167,38,0.3)", borderRadius: "50%" }} />;
  });
};

// LARGER visual components
const RocketIcon = () => (
  <div style={{ width: 250, height: 250, borderRadius: "50%", background: "linear-gradient(135deg, #ffa726, #ff8a00)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 100px #ffa72650" }}>
    <span style={{ fontSize: 120 }}>🚀</span>
  </div>
);

const BigStat = ({ icon, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    <span style={{ fontSize: 80 }}>{icon}</span>
    <span style={{ fontSize: 28, color: "#fff", fontWeight: "bold" }}>{label}</span>
  </div>
);

const IterationBoxes = () => (
  <div style={{ display: "flex", gap: 20 }}>
    {[1,2,3].map(i => (
      <div key={i} style={{ width: 120, height: 80, borderRadius: 12, background: `rgba(255,167,38,${0.3 + i*0.2})`, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid #ffa726" }}>
        <span style={{ fontSize: 32, color: "#fff" }}>v{i}</span>
      </div>
    ))}
  </div>
);

const renderSlide = (slideIndex) => {
  switch(slideIndex) {
    case 0: return <RocketIcon />;
    case 1: return (
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 150, height: 150, borderRadius: 16, background: "#f44336", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 60 }}>😫</span>
        </div>
        <span style={{ fontSize: 50, color: "#fff" }}>→</span>
        <div style={{ width: 150, height: 150, borderRadius: 16, background: "#ffa726", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 60 }}>💡</span>
        </div>
      </div>
    );
    case 2: return (
      <div style={{ display: "flex", gap: 20 }}>
        <IconBox icon="👀" label="Observe" index={0} />
        <IconBox icon="🔍" label="Find" index={1} />
        <IconBox icon="🎯" label="Opportunity" index={2} />
      </div>
    );
    case 3: return <span style={{ fontSize: 120 }}>🎯</span>;
    case 4: return <IterationBoxes />;
    case 5: return <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><span style={{ fontSize: 120 }}>🏃</span><div style={{ display: "flex", gap: 20 }}><BigStat icon="🚀" label="Launch" /><BigStat icon="📚" label="Learn" /><BigStat icon="🔄" label="Iterate" /></div></div>;
    case 6: return <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><span style={{ fontSize: 120 }}>🔄</span><span style={{ fontSize: 28, color: "#fff" }}>Fail → Learn → Succeed</span></div>;
    case 7: return <div style={{ width: 220, height: 220, borderRadius: "50%", background: "linear-gradient(135deg, #ffa726, #ff8a00)", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: 100 }}>💪</span></div>;
    case 8: return (
      <div style={{ display: "flex", gap: 15 }}>
        {[1,2,3,4].map(i => (
          <div key={i} style={{ width: 90, height: 90, borderRadius: "50%", background: "#ffa726", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #ffcc80" }}>
            <span style={{ fontSize: 40 }}>🧑‍💼</span>
          </div>
        ))}
      </div>
    );
    case 9: return (
      <div style={{ display: "flex", gap: 50 }}>
        <BigStat icon="📈" label="Retention" />
        <BigStat icon="📣" label="Referral" />
      </div>
    );
    case 10: return <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}><span style={{ fontSize: 150 }}>🌟</span><span style={{ fontSize: 36, color: "#fff" }}>Enjoy the Journey</span></div>;
    default: return null;
  }
};

const EntrepreneurVideo = () => {
  const frame = useCurrentFrame();
  let cumulative = 0;
  let currentSlide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulative + SLIDE_FRAMES[i]) { currentSlide = i; break; }
    cumulative += SLIDE_FRAMES[i];
  }
  const slideFrame = frame - cumulative;
  const duration = SLIDE_FRAMES[currentSlide];
  
  // SAFER animations
  const entrance = interpolate(slideFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bounce = interpolate(slideFrame, [0, 20], [0.92, 1], { extrapolateRight: "clamp" });  // Gentler
  const float = interpolate(frame % 90, [0, 45, 90], [0, -5, 0]);  // Smaller
  const subIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width: 1080, height: 1920, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden", padding: 80 }}>  {/* 80px padding */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a140a 0%, #0a0a0a 100%)" }} />
      <FloatingParticles count={15} />
      
      {/* Title - LARGER 52px */}
      <div style={{ position: "absolute", top: 60, left: 80, right: 80, opacity: entrance, transform: `scale(${bounce})`, zIndex: 20 }}>
        <span style={{ fontSize: 52, color: "#ffa726", fontWeight: "bold", textAlign: "center", display: "block", letterSpacing: "0.05em" }}>{TITLES[currentSlide]}</span>
      </div>
      
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>{currentSlide + 1}/{SLIDE_FRAMES.length}</div>
      
      {/* Visual - LARGER container 1000x800 with overflow hidden */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 1000, height: 800, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: entrance, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${float}px)` }}>{renderSlide(currentSlide)}</div>
      </div>
      
      {/* Subtitle - LARGER 38px */}
      <div style={{ position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)", opacity: subIn * subOut, zIndex: 30 }}>
        <GlassCard><span style={{ fontSize: 38, color: "#fff", textAlign: "center", lineHeight: 1.4 }}>{SUBTITLES[currentSlide]}</span></GlassCard>
      </div>
      
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}><GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} /></div>
    </div>
  );
};

registerRoot(() => (
  <Composition id="Entrepreneurship" component={EntrepreneurVideo} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
));
