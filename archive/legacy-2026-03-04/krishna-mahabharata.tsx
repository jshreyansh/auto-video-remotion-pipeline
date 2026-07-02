/**
 * Krishna & Mahabharata - ContentForge v2.1
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, spring } from "remotion";

const SLIDE_FRAMES = [201, 210, 249, 172, 172, 143, 143, 162, 153, 140];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const TITLES = [
  "MAHABHARATA",
  "THE CHARIOTEER",
  "BHAGAVAD GITA",
  "DIVINE GUIDANCE",
  "DHARMA",
  "DHARMA ESTABLISHED",
  "COSMIC DESIGN",
  "VISWARUPA",
  "COSMIC ORDER",
  "DIVINE PURPOSE"
];

const SUBTITLES = [
  "The Mahabharata is not just a war. It is a divine play directed by Lord Krishna, the supreme personality of Godhead.",
  "Krishna did not fight in the war. He chose to be the charioteer. But his role was far greater than any warrior.",
  "Before the war, Krishna gave Arjuna the divine knowledge of the Bhagavad Gita. He revealed the nature of the self, the soul, and the ultimate truth.",
  "Krishna directed every moment of the war from his chariot. He guided Arjuna's decisions, his arrows, his strategy.",
  "When Arjuna was confused about his duty, Krishna taught him about dharma. About action without attachment to results.",
  "Krishna used the war to establish dharma. To show that righteousness always prevails over adharma.",
  "Each warrior's fate was already written. Krishna simply directed the play according to cosmic design.",
  "When Arjuna needed clarity, Krishna showed him his universal form. The viswarupa, with countless mouths and eyes.",
  "The battle was not about winning. It was about establishing cosmic order and teaching eternal lessons.",
  "Krishna's direction ensured that righteousness was established. That is the divine purpose of Mahabharata."
];

// v2.1 COMPONENTS - Divine Purple/Gold theme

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
  const delay = index * 8;
  const adjustedFrame = Math.max(0, frame - delay);
  const opacity = interpolate(adjustedFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(adjustedFrame, [0, 20], [0.95, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: 180, height: 180, background: "rgba(255,255,255,0.1)", borderRadius: 16, border: "2px solid #9c27b040", opacity, transform: `scale(${scale})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
      <span style={{ fontSize: 64 }}>{icon}</span>
      <span style={{ fontSize: 22, color: "#fff" }}>{label}</span>
    </div>
  );
};

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #9c27b0, #e1bee7)", boxShadow: "0 0 20px #9c27b0", borderRadius: 4 }} />
  </div>
);

const FloatingParticles = ({ count = 12 }) => {
  const frame = useCurrentFrame();
  return [...Array(count)].map((_, i) => {
    const y = interpolate(frame, [0, 300], [0, -150]);
    return <div key={i} style={{ position: "absolute", left: `${(i * 10) % 100}%`, top: `${(y + i * 50) % 100}%`, width: 4, height: 4, background: "rgba(156,39,176,0.3)", borderRadius: "50%" }} />;
  });
};

// Visual components
const KrishnaChariot = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
    <div style={{ width: 250, height: 250, borderRadius: "50%", background: "linear-gradient(135deg, #9c27b0, #ffd700)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 100px #9c27b050" }}>
      <span style={{ fontSize: 120 }}>�️</span>
    </div>
  </div>
);

const GitaVisual = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
    <div style={{ width: 200, height: 280, background: "#ff6f00", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", border: "4px solid #ffd700" }}>
      <span style={{ fontSize: 80, color: "#fff" }}>📜</span>
    </div>
    <span style={{ fontSize: 28, color: "#ffd700" }}>BHAGAVAD GITA</span>
  </div>
);

const DharmaSymbol = () => (
  <div style={{ width: 200, height: 200, borderRadius: "50%", background: "linear-gradient(135deg, #ffd700, #9c27b0)", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 100 }}>☸️</span>
  </div>
);

const CosmicVisual = () => (
  <div style={{ position: "relative", width: 300, height: 300 }}>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 100, height: 100, borderRadius: "50%", background: "#ffd700" }} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(i => (
      <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 200, height: 200, borderRadius: "50%", border: "2px solid #9c27b040", transform: `translate(-50%, -50%) rotate(${i}deg)` }} />
    ))}
  </div>
);

const Viswaroopa = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
    <span style={{ fontSize: 150 }}>🌟</span>
    <span style={{ fontSize: 32, color: "#e1bee7" }}>VISWARUPA</span>
    <span style={{ fontSize: 20, color: "#9c27b0" }}>Universal Form</span>
  </div>
);

const renderSlide = (slideIndex) => {
  switch(slideIndex) {
    case 0: return <KrishnaChariot />;
    case 1: return (
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 150, height: 150, borderRadius: 16, background: "#9c27b0", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 60 }}>�️</span>
        </div>
        <span style={{ fontSize: 50 }}>→</span>
        <div style={{ width: 150, height: 150, borderRadius: 16, background: "#ffd700", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 60 }}>⚔️</span>
        </div>
      </div>
    );
    case 2: return <GitaVisual />;
    case 3: return (
      <div style={{ display: "flex", gap: 20 }}>
        <IconBox icon="🎯" label="Guide" index={0} />
        <IconBox icon="🏹" label="Arrows" index={1} />
        <IconBox icon="🧭" label="Strategy" index={2} />
      </div>
    );
    case 4: return <DharmaSymbol />;
    case 5: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 120 }}>⚖️</span>
        <span style={{ fontSize: 28, color: "#fff" }}>Dharma Prevails</span>
      </div>
    );
    case 6: return <CosmicVisual />;
    case 7: return <Viswaroopa />;
    case 8: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 120 }}>🌌</span>
        <span style={{ fontSize: 28, color: "#fff" }}>Cosmic Order</span>
      </div>
    );
    case 9: return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 150 }}>�️</span>
        <span style={{ fontSize: 32, color: "#ffd700" }}>Krishna's Purpose</span>
      </div>
    );
    default: return null;
  }
};

const KrishnaVideo = () => {
  const frame = useCurrentFrame();
  let cumulative = 0;
  let currentSlide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulative + SLIDE_FRAMES[i]) { currentSlide = i; break; }
    cumulative += SLIDE_FRAMES[i];
  }
  const slideFrame = frame - cumulative;
  const duration = SLIDE_FRAMES[currentSlide];
  const entrance = interpolate(slideFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const bounce = interpolate(slideFrame, [0, 20], [0.92, 1], { extrapolateRight: "clamp" });
  const float = interpolate(frame % 90, [0, 45, 90], [0, -5, 0]);
  const subIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width: 1080, height: 1920, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden", padding: 80 }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a0a2e 0%, #0a0a0a 100%)" }} />
      <FloatingParticles count={15} />
      <div style={{ position: "absolute", top: 60, left: 80, right: 80, opacity: entrance, transform: `scale(${bounce})`, zIndex: 20 }}>
        <span style={{ fontSize: 52, color: "#9c27b0", fontWeight: "bold", textAlign: "center", display: "block", letterSpacing: "0.05em" }}>{TITLES[currentSlide]}</span>
      </div>
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>{currentSlide + 1}/{SLIDE_FRAMES.length}</div>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 1000, height: 800, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: entrance, overflow: "hidden" }}>
        <div style={{ transform: `translateY(${float}px)` }}>{renderSlide(currentSlide)}</div>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: "50%", transform: "translateX(-50%)", opacity: subIn * subOut, zIndex: 30 }}>
        <GlassCard><span style={{ fontSize: 38, color: "#fff", textAlign: "center", lineHeight: 1.4 }}>{SUBTITLES[currentSlide]}</span></GlassCard>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}><GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} /></div>
    </div>
  );
};

registerRoot(() => (
  <Composition id="KrishnaMahabharata" component={KrishnaVideo} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
));
