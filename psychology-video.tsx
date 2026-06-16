/**
 * Why Some People Have No Close Friends - Psychology Video
 * 9 slides • Word-count timing • Portrait mode
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const SLIDE_COUNT = 9;

// Frame allocation based on word count (~77s audio)
const SLIDE_FRAMES = [268, 237, 258, 227, 299, 247, 299, 175, 314];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 2324

const TITLES = [
  "THE PUZZLE",
  "NEED FOR COGNITION",
  "SMALL TALK TORTURE",
  "PATTERN RECOGNITION",
  "THE SCRIPT PROBLEM",
  "DEEP CONVERSATIONS",
  "WRONG EXPECTATIONS",
  "QUALITY OVER QUANTITY",
  "THE REAL PROBLEM"
];

const SUBTITLES = [
  "Why do some people have no close friends? Psychology has a surprising answer. It's not about being socially incompetent. It's about how their brain is wired.",
  "These people have something called high need for cognition. They're driven to think deeply about complex topics. Their brains crave meaning and substance.",
  "When stuck in small talk about weather or commutes, their brain essentially checks out. There's nothing to chew on. Surface-level conversation feels like cognitive torture.",
  "They also have strong pattern recognition. They pick up on tone, subtext, and unspoken dynamics. Their brain maps conversations looking for meaning.",
  "The problem? Small talk runs on scripts. After a while, the brain catalogs the formula and starts looking for an exit. It's like watching the same episode on repeat.",
  "Here's the interesting part. Research shows people who have deeper conversations report higher life satisfaction. The happiest participants had twice as many substantive conversations.",
  "One big trap is assuming nobody else wants depth. But research shows people actually prefer deep conversations after having them. The barrier isn't lack of skill, it's wrong expectations.",
  "They don't need more friends. They need the right ones. Quality matters more than quantity in friendships.",
  "The real problem isn't skill. It's fit. The social environment doesn't match how their brain works. Put them in a philosophy seminar or late-night conversation, and they'll connect just fine."
];

const PsychologyVideo: React.FC = () => {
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

  const fadeIn = interpolate(slideFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(slideFrame, [duration - 20, duration], [1, 0], { extrapolateRight: "clamp" });
  const subtitleIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });
  const opacity = fadeIn * fadeOut;
  const subtitleOpacity = subtitleIn * subtitleOut;

  const renderDiagram = () => {
    switch(currentSlide) {
      case 0: return <PuzzleDiagram />;
      case 1: return <CognitionDiagram />;
      case 2: return <SmallTalkDiagram />;
      case 3: return <PatternDiagram />;
      case 4: return <ScriptDiagram />;
      case 5: return <DeepConvDiagram />;
      case 6: return <ExpectationDiagram />;
      case 7: return <QualityDiagram />;
      case 8: return <FitDiagram />;
      default: return null;
    }
  };

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)" }} />
      
      <div style={{ position: "absolute", top: 40, left: 30, right: 30, fontSize: 42, color: "#9c27b0", fontFamily: "Geist, sans-serif", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", opacity: fadeIn, zIndex: 20 }}>
        {TITLES[currentSlide]}
      </div>

      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 18, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_COUNT}
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 4, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: "#9c27b0", zIndex: 30 }} />

      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 850, height: 680, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: fadeIn }}>
        {renderDiagram()}
      </div>

      <div style={{ position: "absolute", bottom: 120, left: "50%", transform: "translateX(-50%)", opacity: subtitleOpacity, backgroundColor: "rgba(0,0,0,0.85)", padding: "27px 41px", borderRadius: 16, maxWidth: "90%", zIndex: 30 }}>
        <span style={{ fontSize: 34, color: "#fff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
          {SUBTITLES[currentSlide]}
        </span>
      </div>
    </div>
  );
};

// ============== VISUAL COMPONENTS ==============

const PuzzleDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
    <div style={{ width: 250, height: 250, background: "linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "12px solid #e1bee7" }}>
      <span style={{ fontSize: 100, color: "#fff" }}>❓</span>
    </div>
    <div style={{ display: "flex", gap: 40 }}>
      <StatBox icon="👤" label="No Friends" />
      <span style={{ fontSize: 40, color: "#fff" }}>≠</span>
      <StatBox icon="🤪" label="Incompetent" />
    </div>
    <div style={{ color: "#e1bee7", fontSize: 24 }}>It's about how the brain is wired</div>
  </div>
);

const StatBox: React.FC<{icon: string, label: string}> = ({ icon, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <span style={{ fontSize: 48 }}>{icon}</span>
    <span style={{ color: "#fff", fontSize: 20 }}>{label}</span>
  </div>
);

const CognitionDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <BrainIcon />
      <span style={{ fontSize: 60, color: "#fff" }}>→</span>
      <div style={{ width: 150, height: 150, background: "#9c27b0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 60 }}>🧠</span>
      </div>
    </div>
    <div style={{ display: "flex", gap: 30 }}>
      <TraitBox text="Need for Cognition" />
      <TraitBox text="Deep Thinking" />
      <TraitBox text="Meaning Seeking" />
    </div>
  </div>
);

const BrainIcon: React.FC = () => (
  <div style={{ width: 150, height: 150, background: "#e1bee7", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 80 }}>🧠</span>
  </div>
);

const TraitBox: React.FC<{text: string}> = ({ text }) => (
  <div style={{ padding: "15px 20px", background: "rgba(156,39,176,0.3)", borderRadius: 8, border: "2px solid #9c27b0" }}>
    <span style={{ color: "#fff", fontSize: 18 }}>{text}</span>
  </div>
);

const SmallTalkDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <TalkBubble text="How's the weather?" />
      <TalkBubble text="Nice day today" />
      <TalkBubble text="How was your commute?" />
      <TalkBubble text="Any plans for weekend?" />
    </div>
    <div style={{ width: 200, height: 80, background: "#f44336", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 32, color: "#fff", fontWeight: "bold" }}>😵 Cognitive Torture</span>
    </div>
  </div>
);

const TalkBubble: React.FC<{text: string}> = ({ text }) => (
  <div style={{ padding: "12px 24px", background: "rgba(255,255,255,0.1)", borderRadius: 20, alignSelf: "flex-start", marginLeft: 40 }}>
    <span style={{ color: "#aaa", fontSize: 18 }}>{text}</span>
  </div>
);

const PatternDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 300, height: 200, background: "#1a1a2e", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
        {[...Array(15)].map((_, i) => (
          <div key={i} style={{ width: 30, height: 30, background: ["#9c27b0", "#e1bee7", "#7b1fa2", "#ba68c8", "#4a148c"][i%5], borderRadius: 4 }} />
        ))}
      </div>
    </div>
    <div style={{ color: "#fff", fontSize: 24 }}>Pattern Recognition Active</div>
    <div style={{ display: "flex", gap: 30 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 36 }}>🎯</span><div style={{ color: "#aaa", fontSize: 16 }}>Tone</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 36 }}>💬</span><div style={{ color: "#aaa", fontSize: 16 }}>Subtext</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 36 }}>🔍</span><div style={{ color: "#aaa", fontSize: 16 }}>Dynamics</div></div>
    </div>
  </div>
);

const ScriptDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 20 }}>
      <LoopBox n={1} />
      <LoopBox n={2} />
      <LoopBox n={3} />
    </div>
    <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>Small Talk = Same Episode on Repeat</div>
    <div style={{ padding: "15px 30px", background: "#f44336", borderRadius: 8 }}>
      <span style={{ fontSize: 24, color: "#fff" }}>Brain Looking for Exit 🚪</span>
    </div>
  </div>
);

const LoopBox: React.FC<{n: number}> = ({ n }) => (
  <div style={{ width: 100, height: 100, borderRadius: "50%", background: "#9c27b0", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 40, color: "#fff" }}>{n}</span>
  </div>
);

const DeepConvDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 40 }}>
      <GraphBox value="2x" label="More Deep" color="#4caf50" />
      <GraphBox value="1/3" label="Less Small Talk" color="#f44336" />
    </div>
    <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>Happier People = More Meaningful Conversations</div>
    <div style={{ fontSize: 18, color: "#888" }}>Research: Matthias Mehl, University of Arizona</div>
  </div>
);

const GraphBox: React.FC<{value: string, label: string, color: string}> = ({ value, label, color }) => (
  <div style={{ width: 150, height: 120, background: "rgba(0,0,0,0.3)", borderRadius: 12, border: `3px solid ${color}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 42, color, fontWeight: "bold" }}>{value}</span>
    <span style={{ color: "#fff", fontSize: 16 }}>{label}</span>
  </div>
);

const ExpectationDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <WrongExpect />
      <span style={{ fontSize: 40, color: "#fff" }}>→</span>
      <RightResult />
    </div>
    <div style={{ color: "#fff", fontSize: 24 }}>Before: Expected Awkward | After: Felt Happier</div>
    <div style={{ color: "#e1bee7", fontSize: 20 }}>People actually prefer deep conversations after having them</div>
  </div>
);

const WrongExpect: React.FC = () => (
  <div style={{ width: 150, height: 150, background: "#f44336", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 48 }}>😰</span>
  </div>
);

const RightResult: React.FC = () => (
  <div style={{ width: 150, height: 150, background: "#4caf50", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 48 }}>😊</span>
  </div>
);

const QualityDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <ManyDots />
      <span style={{ fontSize: 40, color: "#fff" }}>≠</span>
      <FewQuality />
    </div>
    <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>Quality &gt; Quantity</div>
    <div style={{ padding: "15px 30px", background: "rgba(156,39,176,0.3)", borderRadius: 8 }}>
      <span style={{ color: "#fff", fontSize: 20 }}>Need right friends, not more friends</span>
    </div>
  </div>
);

const ManyDots: React.FC = () => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
    {[...Array(16)].map((_, i) => (
      <div key={i} style={{ width: 20, height: 20, background: "#666", borderRadius: "50%" }} />
    ))}
  </div>
);

const FewQuality: React.FC = () => (
  <div style={{ display: "flex", gap: 8 }}>
    {[...Array(3)].map((_, i) => (
      <div key={i} style={{ width: 40, height: 40, background: "#9c27b0", borderRadius: "50%", border: "3px solid #e1bee7" }} />
    ))}
  </div>
);

const FitDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 20 }}>
      <EnvBox icon="🍸" label="Cocktail Party" status="❌" />
      <EnvBox icon="📚" label="Book Club" status="✅" />
      <EnvBox icon="🌙" label="Late Night" status="✅" />
    </div>
    <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>Right Environment = Real Connection</div>
    <div style={{ color: "#e1bee7", fontSize: 20 }}>Problem isn't skill. It's fit.</div>
  </div>
);

const EnvBox: React.FC<{icon: string, label: string, status: string}> = ({ icon, label, status }) => (
  <div style={{ width: 130, height: 130, background: "rgba(0,0,0,0.3)", borderRadius: 12, border: status === "✅" ? "3px solid #4caf50" : "3px solid #f44336", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 40 }}>{icon}</span>
    <span style={{ color: "#fff", fontSize: 14, marginTop: 8 }}>{label}</span>
    <span style={{ fontSize: 24, marginTop: 4 }}>{status}</span>
  </div>
);

registerRoot(() => (
  <Composition
    id="PsychologyVideo"
    component={PsychologyVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));