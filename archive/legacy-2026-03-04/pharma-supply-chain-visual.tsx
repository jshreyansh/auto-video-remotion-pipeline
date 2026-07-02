/**
 * Pharma Supply Chain - Educational Video WITH PROPER SYNC
 * 8 slides • Word-count based timing • Portrait mode
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const SLIDE_COUNT = 8;

// Frame allocation based on word count in each narration segment (~40s audio)
const SLIDE_FRAMES = [176, 151, 164, 164, 164, 100, 113, 167];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 1353

const TITLES = [
  "PHARMA SUPPLY CHAIN",
  "RESEARCH & DEVELOPMENT",
  "MANUFACTURING",
  "QUALITY CONTROL",
  "DISTRIBUTION CENTERS",
  "WHOLESALE & LOGISTICS",
  "PHARMACIES & HOSPITALS",
  "PATIENT & FDA"
];

// Subtitle text exactly matching the TTS narration
const SUBTITLES = [
  "The pharmaceutical supply chain delivers medicine from factory to patient. Here's how it works.",
  "Drug discovery and research. Companies spend billions developing new treatments over years.",
  "Manufacturing in specialized facilities. Strict quality controls ensure every batch meets safety standards.",
  "Quality control teams test each batch. This guarantees purity before medicine reaches patients.",
  "Distribution centers store and ship nationwide. Cold chain logistics keep temperature-sensitive drugs effective.",
  "Wholesale distributors connect manufacturers to hospitals and pharmacies.",
  "Pharmacists dispense to patients and counsel on proper usage.",
  "The FDA regulates the entire supply chain. Traceability ensures safety and fights counterfeits."
];

const PharmaSupplyChain: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Calculate current slide based on cumulative frame offsets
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

  // Animations - subtitle shows for most of the slide duration
  const fadeIn = interpolate(slideFrame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(slideFrame, [duration - 20, duration], [1, 0], { extrapolateRight: "clamp" });
  
  // Subtitle appears after a brief delay so voiceover can start first
  const subtitleIn = interpolate(slideFrame, [10, 40], [0, 1], { extrapolateRight: "clamp" });
  const subtitleOut = interpolate(slideFrame, [duration - 30, duration - 10], [1, 0], { extrapolateRight: "clamp" });
  
  const opacity = fadeIn * fadeOut;
  const subtitleOpacity = subtitleIn * subtitleOut;

  const renderDiagram = () => {
    switch(currentSlide) {
      case 0: return <SupplyChainDiagram />;
      case 1: return <FlaskDiagram />;
      case 2: return <FactoryDiagram />;
      case 3: return <QualityCheckDiagram />;
      case 4: return <WarehouseDiagram />;
      case 5: return <LogisticsDiagram />;
      case 6: return <PharmacyDiagram />;
      case 7: return <RegulationDiagram />;
      default: return null;
    }
  };

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden" }}>
      {/* Gradient background */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)" }} />

      {/* Grid background */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0.08 }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{ position: "absolute", left: `${i * 5}%`, width: 1, height: "100%", background: "#fff" }} />
        ))}
        {[...Array(20)].map((_, i) => (
          <div key={i} style={{ position: "absolute", top: `${i * 5}%`, width: "100%", height: 1, background: "#fff" }} />
        ))}
      </div>

      {/* Title */}
      <div style={{ position: "absolute", top: 40, left: 30, right: 30, fontSize: 42, color: "#ff6b35", fontFamily: "Geist, sans-serif", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", opacity: fadeIn, zIndex: 20 }}>
        {TITLES[currentSlide]}
      </div>

      {/* Slide indicator */}
      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 18, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_COUNT}
      </div>

      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 4, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: "#ff6b35", zIndex: 30 }} />

      {/* VISUAL DIAGRAM */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 850, height: 680, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 5, opacity: fadeIn }}>
        {renderDiagram()}
      </div>

      {/* Subtitle - synced to slide */}
      <div style={{ position: "absolute", bottom: 120, left: "50%", transform: "translateX(-50%)", opacity: subtitleOpacity, backgroundColor: "rgba(0,0,0,0.85)", padding: "27px 41px", borderRadius: 16, maxWidth: "90%", zIndex: 30 }}>
        <span style={{ fontSize: 34, color: "#fff", fontFamily: "Geist, sans-serif", textAlign: "center", lineHeight: 1.4 }}>
          {SUBTITLES[currentSlide]}
        </span>
      </div>
    </div>
  );
};

// ============== VISUAL COMPONENTS ==============

const SupplyChainDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Box icon="🔬" label="R&D" />
      <Arrow />
      <Box icon="🏭" label="Mfg" />
      <Arrow />
      <Box icon="✅" label="QC" />
      <Arrow />
      <Box icon="📦" label="Dist" />
      <Arrow />
      <Box icon="💊" label="Rx" />
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Box icon="🚚" label="Ship" />
      <Arrow />
      <Box icon="🏥" label="Hosp" />
      <Arrow />
      <Box icon="👤" label="Patient" />
    </div>
  </div>
);

const Box: React.FC<{icon: string, label: string}> = ({ icon, label }) => (
  <div style={{ width: 136, height: 136, background: "rgba(255,107,53,0.2)", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "3px solid #ff6b35" }}>
    <span style={{ fontSize: 48 }}>{icon}</span>
    <span style={{ fontSize: 18, color: "#fff", marginTop: 8 }}>{label}</span>
  </div>
);

const Arrow: React.FC = () => <span style={{ fontSize: 32, color: "#ff6b35" }}>→</span>;

const FlaskDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 170, height: 255, background: "linear-gradient(180deg, #00bcd4 0%, #006064 100%)", borderRadius: "0 0 60px 60px", position: "relative" }}>
      <div style={{ position: "absolute", top: 50, left: 30, right: 30, height: 120, background: "rgba(255,255,255,0.3)", borderRadius: "0 0 30px 30px" }}>
        <div style={{ position: "absolute", top: 15, left: 15, width: 15, height: 30, background: "#fff", borderRadius: 8 }} />
        <div style={{ position: "absolute", top: 30, left: 40, width: 12, height: 45, background: "#fff", borderRadius: 6 }} />
        <div style={{ position: "absolute", top: 20, left: 60, width: 18, height: 40, background: "#fff", borderRadius: 9 }} />
      </div>
      <div style={{ position: "absolute", top: -30, left: 45, width: 80, height: 30, background: "#00bcd4", borderRadius: "6 6 0 0" }} />
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ fontSize: 48 }}>💰</span>
        <span style={{ color: "#fff", fontSize: 22 }}>$10B+</span>
        <span style={{ color: "#888", fontSize: 16 }}>Investment</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <span style={{ fontSize: 48 }}>⏱️</span>
        <span style={{ color: "#fff", fontSize: 22 }}>10+ yrs</span>
        <span style={{ color: "#888", fontSize: 16 }}>Timeline</span>
      </div>
    </div>
  </div>
);

const FactoryDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
      <Building width={136} height={170} color="#ff6b35" />
      <Building width={170} height={238} color="#ff6b35" />
      <Building width={136} height={170} color="#ff6b35" />
    </div>
    <div style={{ display: "flex", gap: 60, marginTop: 20 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 48 }}>🏭</span><div style={{ color: "#fff", fontSize: 20 }}>GMP Facilities</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 48 }}>👷</span><div style={{ color: "#fff", fontSize: 20 }}>Strict Controls</div></div>
    </div>
  </div>
);

const Building: React.FC<{width: number, height: number, color: string}> = ({ width, height, color }) => (
  <div style={{ width, height, background: color, borderRadius: "6px 6px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
      {[...Array(6)].map((_, i) => <div key={i} style={{ width: 18, height: 24, background: "rgba(0,0,0,0.3)", borderRadius: 4 }} />)}
    </div>
  </div>
);

const QualityCheckDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 306, height: 306, borderRadius: "50%", background: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)", display: "flex", alignItems: "center", justifyContent: "center", border: "12px solid #81c784" }}>
      <span style={{ fontSize: 136, color: "#fff" }}>✓</span>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🧪</span><div style={{ color: "#fff", fontSize: 20 }}>Purity</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>⚖️</span><div style={{ color: "#fff", fontSize: 20 }}>Potency</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🔒</span><div style={{ color: "#fff", fontSize: 20 }}>Safety</div></div>
    </div>
  </div>
);

const WarehouseDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{ width: 102, height: 85, background: i < 4 ? "#ff6b35" : "#ff8a65", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 36 }}>📦</span>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>❄️</span><div style={{ color: "#fff", fontSize: 20 }}>Cold Chain</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📍</span><div style={{ color: "#fff", fontSize: 20 }}>Tracking</div></div>
    </div>
  </div>
);

const LogisticsDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ width: 204, height: 136, background: "#ff6b35", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 64 }}>🚚</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <span style={{ color: "#fff", fontSize: 24 }}>Regional Delivery</span>
        <div style={{ display: "flex", gap: 12 }}>
          <span style={{ padding: "8px 20px", background: "rgba(255,107,53,0.3)", borderRadius: 8, color: "#ff6b35", fontSize: 18 }}>Zone 1</span>
          <span style={{ padding: "8px 20px", background: "rgba(255,107,53,0.3)", borderRadius: 8, color: "#ff6b35", fontSize: 18 }}>Zone 2</span>
        </div>
      </div>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📊</span><div style={{ color: "#fff", fontSize: 20 }}>Inventory</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🗺️</span><div style={{ color: "#fff", fontSize: 20 }}>Route Opt</div></div>
    </div>
  </div>
);

const PharmacyDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 30 }}>
      <div style={{ width: 170, height: 204, background: "#fff", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 30, height: 90, background: "#f44336", borderRadius: 6 }} />
          <div style={{ width: 90, height: 30, background: "#f44336", borderRadius: 6, position: "absolute", marginTop: 30 }} />
          <div style={{ width: 30, height: 90, background: "#f44336", borderRadius: 6 }} />
        </div>
        <span style={{ color: "#333", fontSize: 16, marginTop: 80 }}>HOSPITAL</span>
      </div>
      <div style={{ width: 136, height: 170, background: "#fff", borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 24, height: 75, background: "#f44336", borderRadius: 6 }} />
          <div style={{ width: 75, height: 24, background: "#f44336", borderRadius: 6, position: "absolute", marginTop: 25 }} />
          <div style={{ width: 24, height: 75, background: "#f44336", borderRadius: 6 }} />
        </div>
        <span style={{ color: "#333", fontSize: 14, marginTop: 60 }}>PHARMACY</span>
      </div>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>💊</span><div style={{ color: "#fff", fontSize: 20 }}>Dispense</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>💬</span><div style={{ color: "#fff", fontSize: 20 }}>Counsel</div></div>
    </div>
  </div>
);

const RegulationDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 306, height: 306, position: "relative" }}>
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, #2196f3 0%, #1565c0 100%)", clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 100, color: "#fff" }}>⭐</span>
      </div>
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📋</span><div style={{ color: "#fff", fontSize: 20 }}>Traceability</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🔍</span><div style={{ color: "#fff", fontSize: 20 }}>Anti-Counterfeit</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>⛓️</span><div style={{ color: "#fff", fontSize: 20 }}>Blockchain</div></div>
    </div>
  </div>
);

registerRoot(() => (
  <Composition
    id="PharmaSupplyChain"
    component={PharmaSupplyChain}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));