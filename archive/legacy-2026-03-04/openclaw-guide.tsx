/**
 * How to Use OpenClaw Effectively - Educational Video
 * 10 slides • Word-count timing • Portrait mode
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const SLIDE_COUNT = 10;

// Frame allocation based on word count (~73s audio)
const SLIDE_FRAMES = [201, 178, 257, 245, 245, 201, 189, 268, 178, 217];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 2179

const TITLES = [
  "OPENCLAW",
  "MESSAGING APPS",
  "50+ SKILLS",
  "NATURAL CONTROL",
  "MEMORY SYSTEM",
  "LOCAL & PRIVATE",
  "FOR DEVELOPERS",
  "GETTING STARTED",
  "BEST PRACTICES",
  "VOICE & IMAGES"
];

// Subtitle text exactly matching TTS
const SUBTITLES = [
  "OpenClaw is your personal AI system that runs locally on your Mac. Here's how to use it effectively.",
  "First, OpenClaw connects through Telegram, Discord, or Signal. Choose your preferred messaging app and start chatting.",
  "OpenClaw has access to over 50 skills. These include file management, code execution, web browsing, and integrations with GitHub, Gmail, LinkedIn, and more.",
  "Use natural language to control your computer. OpenClaw can read and write files, run shell commands, and manage your calendar and tasks.",
  "The memory system is powerful. OpenClaw remembers context across conversations and can search past discussions. This makes it great for ongoing projects.",
  "OpenClaw runs locally, meaning your data stays on your machine. This is more private than cloud-based AI assistants.",
  "For developers, OpenClaw provides terminal access and can run code, manage git repositories, and interact with APIs.",
  "To get started, just message OpenClaw naturally. Tell it what you need, whether it's drafting an email, researching a topic, or automating a task.",
  "The more context you provide, the better OpenClaw performs. Be specific about your goals and constraints.",
  "OpenClaw also supports voice interactions and can generate images. Explore the capabilities and make it your personal productivity assistant."
];

const OpenClawVideo: React.FC = () => {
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
      case 0: return <OpenClawLogo />;
      case 1: return <MessagingApps />;
      case 2: return <SkillsList />;
      case 3: return <NaturalControl />;
      case 4: return <MemorySystem />;
      case 5: return <LocalPrivate />;
      case 6: return <DeveloperTools />;
      case 7: return <GettingStarted />;
      case 8: return <BestPractices />;
      case 9: return <VoiceImages />;
      default: return null;
    }
  };

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)" }} />
      
      <div style={{ position: "absolute", top: 40, left: 30, right: 30, fontSize: 42, color: "#ff6b35", fontFamily: "Geist, sans-serif", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", opacity: fadeIn, zIndex: 20 }}>
        {TITLES[currentSlide]}
      </div>

      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 18, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_COUNT}
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 4, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: "#ff6b35", zIndex: 30 }} />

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

const OpenClawLogo: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
    <div style={{ width: 300, height: 300, borderRadius: "50%", background: "linear-gradient(135deg, #ff6b35 0%, #ff8a65 100%)", display: "flex", alignItems: "center", justifyContent: "center", border: "12px solid #fff" }}>
      <span style={{ fontSize: 140, color: "#fff" }}>🦇</span>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 48 }}>🖥️</span><div style={{ color: "#fff", fontSize: 20 }}>macOS</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 48 }}>🤖</span><div style={{ color: "#fff", fontSize: 20 }}>AI</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 48 }}>⚡</span><div style={{ color: "#fff", fontSize: 20 }}>Fast</div></div>
    </div>
  </div>
);

const MessagingApps: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
    <div style={{ display: "flex", gap: 40 }}>
      <AppBox icon="✈️" name="Telegram" color="#0088cc" />
      <AppBox icon="🎮" name="Discord" color="#5865f2" />
      <AppBox icon="📱" name="Signal" color="#3a76f0" />
    </div>
    <div style={{ color: "#fff", fontSize: 28, textAlign: "center" }}>Choose your preferred platform</div>
  </div>
);

const AppBox: React.FC<{icon: string, name: string, color: string}> = ({ icon, name, color }) => (
  <div style={{ width: 136, height: 136, background: color, borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 48 }}>{icon}</span>
    <span style={{ fontSize: 18, color: "#fff", marginTop: 8 }}>{name}</span>
  </div>
);

const SkillsList: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {["📁 Files", "💻 Code", "🌐 Web", "📧 Email", "📝 Tasks", "🔧 Git", "📊 Data", "🖼️ Images"].map((skill, i) => (
        <div key={i} style={{ width: 120, height: 70, background: i < 4 ? "#ff6b35" : "#ff8a65", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 16, color: "#fff" }}>{skill}</span>
        </div>
      ))}
    </div>
    <div style={{ color: "#ff6b35", fontSize: 28, fontWeight: "bold" }}>50+ Skills Available</div>
  </div>
);

const NaturalControl: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ width: 300, height: 150, background: "rgba(255,255,255,0.1)", borderRadius: 12, padding: 20 }}>
        <span style={{ color: "#fff", fontSize: 22 }}>"Read my files and summarize them"</span>
      </div>
    </div>
    <div style={{ display: "flex", gap: 40 }}>
      <IconBox icon="📂" label="Read" />
      <IconBox icon="✏️" label="Write" />
      <IconBox icon="⚡" label="Execute" />
    </div>
  </div>
);

const IconBox: React.FC<{icon: string, label: string}> = ({ icon, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <span style={{ fontSize: 48 }}>{icon}</span>
    <span style={{ color: "#fff", fontSize: 20 }}>{label}</span>
  </div>
);

const MemorySystem: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 400, height: 200, background: "linear-gradient(135deg, #2196f3 0%, #1565c0 100%)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 80, color: "#fff" }}>🧠</span>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>💾</span><div style={{ color: "#fff", fontSize: 20 }}>Context</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🔍</span><div style={{ color: "#fff", fontSize: 20 }}>Search</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📚</span><div style={{ color: "#fff", fontSize: 20 }}>Memory</div></div>
    </div>
  </div>
);

const LocalPrivate: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
      <div style={{ width: 200, height: 200, borderRadius: "50%", background: "#4caf50", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 80, color: "#fff" }}>🔒</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ color: "#fff", fontSize: 28 }}>Your data stays local</div>
        <div style={{ color: "#888", fontSize: 20 }}>No cloud uploads</div>
        <div style={{ color: "#888", fontSize: 20 }}>Complete privacy</div>
      </div>
    </div>
  </div>
);

const DeveloperTools: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 30 }}>
      <DevBox icon="🖥️" label="Terminal" />
      <DevBox icon="📦" label="npm" />
      <DevBox icon="📝" label="Code" />
      <DevBox icon="🔀" label="Git" />
    </div>
    <div style={{ color: "#fff", fontSize: 24 }}>Full developer access</div>
  </div>
);

const DevBox: React.FC<{icon: string, label: string}> = ({ icon, label }) => (
  <div style={{ width: 120, height: 120, background: "#1a1a2e", borderRadius: 12, border: "2px solid #ff6b35", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 42 }}>{icon}</span>
    <span style={{ color: "#ff6b35", fontSize: 16, marginTop: 8 }}>{label}</span>
  </div>
);

const GettingStarted: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <StepBox num="1" text="Message OpenClaw" />
      <StepBox num="2" text="Tell it what you need" />
      <StepBox num="3" text="Get results instantly" />
    </div>
  </div>
);

const StepBox: React.FC<{num: string, text: string}> = ({ num, text }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
    <div style={{ width: 60, height: 60, background: "#ff6b35", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 28, color: "#fff", fontWeight: "bold" }}>{num}</span>
    </div>
    <span style={{ color: "#fff", fontSize: 24 }}>{text}</span>
  </div>
);

const BestPractices: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 30 }}>
      <TipBox icon="🎯" text="Be specific" />
      <TipBox icon="📋" text="Provide context" />
      <TipBox icon="🔄" text="Iterate" />
    </div>
  </div>
);

const TipBox: React.FC<{icon: string, text: string}> = ({ icon, text }) => (
  <div style={{ width: 150, height: 120, background: "rgba(255,107,53,0.2)", borderRadius: 12, border: "2px solid #ff6b35", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <span style={{ fontSize: 42 }}>{icon}</span>
    <span style={{ color: "#fff", fontSize: 18, marginTop: 8 }}>{text}</span>
  </div>
);

const VoiceImages: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 40 }}>
      <div style={{ width: 180, height: 180, borderRadius: "50%", background: "#9c27b0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 80, color: "#fff" }}>🎤</span>
      </div>
      <div style={{ width: 180, height: 180, borderRadius: "50%", background: "#e91e63", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 80, color: "#fff" }}>🖼️</span>
      </div>
    </div>
    <div style={{ color: "#fff", fontSize: 28 }}>Voice & Image Generation</div>
  </div>
);

registerRoot(() => (
  <Composition
    id="OpenClawGuide"
    component={OpenClawVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));