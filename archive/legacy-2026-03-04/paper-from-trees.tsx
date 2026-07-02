/**
 * How Paper is Made from Trees - Educational Video
 * 9 slides • Word-count timing • Portrait mode
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const SLIDE_COUNT = 9;

// Frame allocation based on word count (~59s audio)
const SLIDE_FRAMES = [215, 170, 224, 170, 215, 170, 179, 188, 237];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0); // 1768

const TITLES = [
  "PAPER FROM TREES",
  "THE FOREST",
  "DEBARKING",
  "CHIPPING",
  "PULPING",
  "BLEACHING",
  "PAPER MACHINE",
  "DRYING & ROLLING",
  "FINISHED PRODUCT"
];

const SUBTITLES = [
  "Paper is made from trees through a fascinating process that transforms raw wood into the pages we write on. Let's explore how this works.",
  "It starts in the forest. Trees are harvested specifically for paper production. Popular species include pine, spruce, and eucalyptus.",
  "The first step is debarking. Machines strip the bark from logs. This bark has no use in paper making and is often burned for energy.",
  "Next comes chipping. Logs are cut into small wood chips. These chips are then screened to ensure uniform size.",
  "The chips enter a pulping process. They are cooked in chemicals and heat to break down the wood fibers. This creates a soft pulp.",
  "The pulp is washed to remove chemicals. It's then bleached to achieve the white color we associate with paper.",
  "Now the pulp meets the paper machine. It's sprayed onto a moving wire screen. Water drains through, leaving fiber mat.",
  "The mat passes through heated rollers. These dry the sheet and compress it. This is where paper gets its smooth surface.",
  "Finally, the paper is wound onto large rolls. It's cut into sheets or rolls for different uses. From trees to paper in just a few hours."
];

const PaperVideo: React.FC = () => {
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
      case 0: return <IntroDiagram />;
      case 1: return <ForestDiagram />;
      case 2: return <DebarkingDiagram />;
      case 3: return <ChippingDiagram />;
      case 4: return <PulpingDiagram />;
      case 5: return <BleachingDiagram />;
      case 6: return <PaperMachineDiagram />;
      case 7: return <DryingDiagram />;
      case 8: return <FinishedDiagram />;
      default: return null;
    }
  };

  return (
    <div style={{ width, height, backgroundColor: "#0a0a0a", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)" }} />
      
      <div style={{ position: "absolute", top: 40, left: 30, right: 30, fontSize: 42, color: "#8b4513", fontFamily: "Geist, sans-serif", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", opacity: fadeIn, zIndex: 20 }}>
        {TITLES[currentSlide]}
      </div>

      <div style={{ position: "absolute", top: 20, right: 30, fontSize: 18, color: "rgba(255,255,255,0.5)", fontFamily: "Geist, sans-serif", zIndex: 20 }}>
        {currentSlide + 1}/{SLIDE_COUNT}
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 4, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: "#8b4513", zIndex: 30 }} />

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

const IntroDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <TreeIcon />
      <span style={{ fontSize: 60, color: "#fff" }}>→</span>
      <PaperIcon />
    </div>
    <div style={{ display: "flex", gap: 60 }}>
      <StatBox icon="🌲" value="100%" label="Trees" />
      <StatBox icon="📄" value="100%" label="Paper" />
      <StatBox icon="⏱️" value="~2hrs" label="Process" />
    </div>
  </div>
);

const TreeIcon: React.FC = () => (
  <div style={{ width: 150, height: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: 120, height: 120, background: "#228b22", borderRadius: "60px 60px 0 0" }} />
    <div style={{ width: 30, height: 80, background: "#8b4513" }} />
  </div>
);

const PaperIcon: React.FC = () => (
  <div style={{ width: 120, height: 160, background: "#fff", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
    <div style={{ width: 80, height: 100, border: "1px solid #ccc" }} />
  </div>
);

const StatBox: React.FC<{icon: string, value: string, label: string}> = ({ icon, value, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <span style={{ fontSize: 48 }}>{icon}</span>
    <span style={{ color: "#fff", fontSize: 24, fontWeight: "bold" }}>{value}</span>
    <span style={{ color: "#888", fontSize: 16 }}>{label}</span>
  </div>
);

const ForestDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 20 }}>
      {[1,2,3].map(i => (
        <div key={i} style={{ width: 100, height: 160, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 80, height: 80, background: ["#228b22", "#32cd32", "#228b22"][i-1], borderRadius: "40px 40px 0 0" }} />
          <div style={{ width: 20, height: 60, background: "#8b4513" }} />
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: 40 }}>
      <TreeType name="Pine" />
      <TreeType name="Spruce" />
      <TreeType name="Eucalyptus" />
    </div>
  </div>
);

const TreeType: React.FC<{name: string}> = ({ name }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
    <span style={{ fontSize: 32 }}>🌲</span>
    <span style={{ color: "#fff", fontSize: 16 }}>{name}</span>
  </div>
);

const DebarkingDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <LogIcon />
      <span style={{ fontSize: 60, color: "#fff" }}>→</span>
      <div style={{ width: 120, height: 120, background: "#8b4513", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 48 }}>🔪</span>
      </div>
      <span style={{ fontSize: 60, color: "#fff" }}>→</span>
      <CleanLog />
    </div>
    <div style={{ color: "#888", fontSize: 20 }}>Bark removed → burned for energy</div>
  </div>
);

const LogIcon: React.FC = () => (
  <div style={{ width: 100, height: 100, background: "#8b4513", borderRadius: "50%", border: "4px solid #654321", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 60, height: 60, background: "#654321", borderRadius: "50%" }} />
  </div>
);

const CleanLog: React.FC = () => (
  <div style={{ width: 100, height: 100, background: "#d2b48c", borderRadius: "50%", border: "4px solid #c4a484", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 60, height: 60, background: "#deb887", borderRadius: "50%" }} />
  </div>
);

const ChippingDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <LogIcon />
      <span style={{ fontSize: 48, color: "#fff" }}>→</span>
      <div style={{ width: 150, height: 100, background: "#333", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 36 }}>⚙️</span>
      </div>
      <span style={{ fontSize: 48, color: "#fff" }}>→</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
      {[...Array(10)].map((_, i) => (
        <div key={i} style={{ width: 30, height: 30, background: "#d2b48c", borderRadius: 4 }} />
      ))}
    </div>
    <div style={{ color: "#fff", fontSize: 20 }}>Wood chips screened for uniform size</div>
  </div>
);

const PulpingDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 250, height: 200, background: "linear-gradient(180deg, #d2b48c 0%, #8b4513 100%)", borderRadius: "0 0 30px 30px", position: "relative" }}>
      <div style={{ position: "absolute", top: 20, left: 30, right: 30, height: 100, background: "rgba(255,255,255,0.4)", borderRadius: "0 0 20px 20px" }}>
        <div style={{ position: "absolute", top: 10, left: 20, width: 8, height: 30, background: "#fff" }} />
        <div style={{ position: "absolute", top: 25, left: 40, width: 6, height: 40, background: "#fff" }} />
        <div style={{ position: "absolute", top: 15, left: 55, width: 10, height: 35, background: "#fff" }} />
        <div style={{ position: "absolute", top: 30, left: 75, width: 7, height: 25, background: "#fff" }} />
      </div>
      <div style={{ position: "absolute", top: -30, left: 80, width: 90, height: 30, background: "#654321", borderRadius: "4 4 0 0" }} />
    </div>
    <div style={{ display: "flex", gap: 40 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🧪</span><div style={{ color: "#fff", fontSize: 18 }}>Chemicals</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>🔥</span><div style={{ color: "#fff", fontSize: 18 }}>Heat</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>💧</span><div style={{ color: "#fff", fontSize: 18 }}>Steam</div></div>
    </div>
  </div>
);

const BleachingDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", gap: 30, alignItems: "center" }}>
      <ColorBox color="#8b4513" label="Brown" />
      <span style={{ fontSize: 40, color: "#fff" }}>→</span>
      <ColorBox color="#4169e1" label="Wash" />
      <span style={{ fontSize: 40, color: "#fff" }}>→</span>
      <ColorBox color="#fff" label="White" />
    </div>
    <div style={{ color: "#fff", fontSize: 24 }}>Chemicals removed → Paper is white</div>
  </div>
);

const ColorBox: React.FC<{color: string, label: string}> = ({ color, label }) => (
  <div style={{ width: 120, height: 120, background: color, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #333" }}>
    <span style={{ color: color === "#fff" ? "#333" : "#fff", fontSize: 18, fontWeight: "bold" }}>{label}</span>
  </div>
);

const PaperMachineDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 400, height: 150, background: "#333", borderRadius: 8, display: "flex", alignItems: "center", overflow: "hidden" }}>
      <div style={{ width: 100, height: "100%", background: "#d2b48c" }} />
      <div style={{ width: 200, height: "100%", background: "linear-gradient(90deg, #d2b48c, #fff)" }} />
      <div style={{ width: 100, height: "100%", background: "#fff" }} />
    </div>
    <div style={{ display: "flex", gap: 30 }}>
      <span style={{ fontSize: 36 }}>🚿</span>
      <span style={{ fontSize: 36 }}>💧</span>
      <span style={{ fontSize: 36 }}>🎯</span>
    </div>
    <div style={{ color: "#888", fontSize: 18 }}>Pulp spray → Water drain → Fiber mat</div>
  </div>
);

const DryingDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
      {[0,1,2,3].map(i => (
        <Roller key={i} />
      ))}
    </div>
    <div style={{ width: 400, height: 8, background: "#ff6b35", borderRadius: 4 }} />
    <div style={{ color: "#fff", fontSize: 22 }}>Heated rollers dry and compress</div>
  </div>
);

const Roller: React.FC = () => (
  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, #666 0%, #333 100%)", border: "3px solid #888", margin: "0 -10px" }} />
);

const FinishedDiagram: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
    <div style={{ width: 350, height: 250, background: "#fff", borderRadius: 8, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 20, left: 20, right: 20, height: 30, background: "#ddd" }} />
      <div style={{ position: "absolute", top: 70, left: 20, right: 20, height: 150, border: "1px solid #eee" }}>
        <div style={{ position: "absolute", top: 10, left: 10, width: "80%", height: 8, background: "#333" }} />
        <div style={{ position: "absolute", top: 30, left: 10, width: "60%", height: 8, background: "#333" }} />
        <div style={{ position: "absolute", top: 50, left: 10, width: "70%", height: 8, background: "#333" }} />
      </div>
    </div>
    <div style={{ display: "flex", gap: 40 }}>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📜</span><div style={{ color: "#fff", fontSize: 18 }}>Sheets</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📜</span><div style={{ color: "#fff", fontSize: 18 }}>Rolls</div></div>
      <div style={{ textAlign: "center" }}><span style={{ fontSize: 42 }}>📦</span><div style={{ color: "#fff", fontSize: 18 }}>Package</div></div>
    </div>
  </div>
);

registerRoot(() => (
  <Composition
    id="PaperFromTrees"
    component={PaperVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));