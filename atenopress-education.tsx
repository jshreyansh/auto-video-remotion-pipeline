/**
 * Atenopress® — HCP Education Video (Doctor / Cardiologist audience)
 * Zydus Pharmaceuticals | Portrait 1080×1920 | 30fps | ~65s
 * 10 scenes | Professional layout: CINEMATIC / HERO_TOP / SPLIT_VERTICAL / PRODUCT_HERO
 * Audience: Doctor/HCP | Topics: Product Introduction, Mechanism of Action | Goal: New Launch
 */

import React from "react";
import {
  registerRoot,
  Composition,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Img,
  staticFile,
  OffthreadVideo,
  Sequence,
} from "remotion";

// ─── TIMING — auto-patched by make_atenopress.sh ──────────────────────────────
const SLIDE_FRAMES = [343, 371, 348, 362, 375, 430, 351, 439, 397, 443];

// ─── ASSETS — auto-patched by make_atenopress.sh ──────────────────────────────
const ASSET_PATHS: string[] = ["generated/atenopress-00.mp4", "generated/atenopress-01.png", "generated/atenopress-02.mp4", "generated/atenopress-03.png", "generated/atenopress-04.mp4", "generated/atenopress-05.png", "generated/atenopress-06.png", "generated/atenopress-07.png", "generated/atenopress-08.png", "generated/atenopress-09.png"];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);
const SLIDE_COUNT = SLIDE_FRAMES.length;
const FPS = 30;

// ─── LAYOUT SYSTEM ────────────────────────────────────────────────────────────
// CINEMATIC:      Full-bleed visual behind scene — elements float over the visual
// HERO_TOP:       Visual fills top 55%, structured elements fill bottom 45%
// SPLIT_VERTICAL: Visual fills left 60%, panel fills right 40%
// PRODUCT_HERO:   Dim full-bleed visual as context, product animation centered
const SLIDE_LAYOUTS = [
  "CINEMATIC",      // 0 — The Challenge          (video)
  "PRODUCT_HERO",   // 1 — Meet Atenopress®        (image)
  "CINEMATIC",      // 2 — Mechanism of Action     (video)
  "HERO_TOP",       // 3 — Cardioselectivity       (image)
  "SPLIT_VERTICAL", // 4 — Haemodynamic Cascade    (video)
  "HERO_TOP",       // 5 — Approved Indications    (image)
  "HERO_TOP",       // 6 — Dosing Protocol         (image)
  "HERO_TOP",       // 7 — Pharmacokinetics        (image)
  "HERO_TOP",       // 8 — Clinical Positioning    (image)
  "CINEMATIC",      // 9 — Trial Evidence          (image)
] as const;

// ─── CONTENT ──────────────────────────────────────────────────────────────────
const TITLES = [
  "THE CHALLENGE",
  "ATENOPRESS®",
  "MECHANISM OF ACTION",
  "CARDIOSELECTIVITY",
  "HAEMODYNAMIC CASCADE",
  "APPROVED INDICATIONS",
  "DOSING PROTOCOL",
  "PHARMACOKINETICS",
  "CLINICAL POSITIONING",
  "TRIAL EVIDENCE",
];

const SUBTITLES = [
  "Sympathetic overdrive. Elevated heart rate. Rising blood pressure. Cardiovascular patients need precise, sustained β1-blockade — targeted at the heart.",
  "Atenopress® by Zydus Pharmaceuticals. Atenolol 25, 50 & 100 mg. Cardioselective β1-blocker. Once daily. Trusted for over four decades.",
  "Atenolol competitively antagonises catecholamines at cardiac β1 receptors — reversibly blocking adrenaline binding. Reduced chronotropy, inotropy, and dromotropy.",
  "β1-cardioselective at therapeutic doses. Minimal β2 affinity — safer in mild obstructive airways disease or peripheral vascular concerns vs non-selective agents.",
  "↓HR × ↓SV → ↓CO → ↓BP. Juxtaglomerular β1 blockade suppresses renin, amplifying the antihypertensive effect via RAAS pathway suppression.",
  "Hypertension · Chronic Stable Angina · Post-MI Secondary Prevention · Supraventricular Tachyarrhythmias. Four indications, one well-characterised molecule.",
  "Initiate 25 mg once daily. Titrate every 2 weeks. Target resting HR 55–65 bpm — the key therapeutic endpoint. Maximum 100 mg/day.",
  "Hydrophilic. Minimal BBB penetration → low CNS side effects. Renally cleared unchanged. T½ 6–9 hours. Mandatory dose adjustment in CrCl < 35 mL/min.",
  "Cost-effective. Once daily. 40 years of safety evidence. Unmatched accessibility in Indian primary care. First-choice β-blocker for HTN & angina without HFrEF.",
  "ISIS-1: 16,027 post-MI patients. Early Atenolol significantly reduced vascular mortality at 7 days — cementing β-blockers as cornerstone post-MI therapy.",
];

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const BG = "#030810";
const BLUE = "#1a6bff";
const CYAN = "#00c9ff";
const GOLD = "#ffd700";
const GREEN = "#00e676";
const RED = "#ff4444";
const ORANGE = "#ff9100";
const WHITE = "#ffffff";
const MUTED = "rgba(255,255,255,0.55)";
const CARD_BG = "rgba(26,107,255,0.08)";
const BORDER = "rgba(0,201,255,0.25)";
const GOLD_BORDER = "rgba(255,215,0,0.28)";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

function fadeInOut(sf: number, dur: number, inF = 18, outF = 18): number {
  const i = interpolate(sf, [0, inF], [0, 1], clamp);
  const o = interpolate(sf, [dur - outF, dur], [1, 0], clamp);
  return i * o;
}

function staggerOpacity(sf: number, index: number, gap = 12): number {
  return interpolate(sf, [index * gap, index * gap + 22], [0, 1], clamp);
}

function staggerY(sf: number, index: number, gap = 12, dist = 20): number {
  return interpolate(sf, [index * gap, index * gap + 22], [dist, 0], clamp);
}

// ─── VISUAL ASSET ─────────────────────────────────────────────────────────────
const VisualAsset: React.FC<{
  path: string;
  sf: number;
  maxOpacity?: number;
}> = ({ path, sf, maxOpacity = 1 }) => {
  if (!path) return null;
  const opacity = interpolate(sf, [0, 22], [0, maxOpacity], clamp);
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover" as const, opacity };
  if (path.endsWith(".mp4")) {
    return <OffthreadVideo src={staticFile(path)} style={style} muted />;
  }
  return <Img src={staticFile(path)} style={style} />;
};

// ─── SCENE COMPONENTS ─────────────────────────────────────────────────────────

// ── Scene 0: The Challenge ────────────────────────────────────────────────────
const ChallengeScene: React.FC<{ sf: number; dur: number }> = ({ sf }) => {
  const ecgProgress = interpolate(sf, [0, 80], [0, 1], clamp);
  const statsIn = interpolate(sf, [45, 75], [0, 1], clamp);
  const ctaIn = interpolate(sf, [90, 115], [0, 1], clamp);

  // Simplified ECG PQRST path
  const pts: [number, number][] = [
    [0,0],[20,0],[28,-6],[35,0],[44,0],
    [48,-55],[53,80],[58,-25],[65,0],[95,0],
    [103,-6],[110,0],[140,0],
  ];
  const visible = Math.max(1, Math.floor(ecgProgress * pts.length));
  const pathD = pts.slice(0, visible).reduce((acc, [x, y], i) =>
    acc + (i === 0 ? `M ${x * 5.2} ${100 + y * 1.6}` : ` L ${x * 5.2} ${100 + y * 1.6}`), "");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 42 }}>
      {/* ECG strip */}
      <div style={{
        width: 840, height: 140, position: "relative",
        background: "rgba(26,107,255,0.05)", border: `1px solid ${BORDER}`,
        borderRadius: 16, overflow: "hidden",
      }}>
        <svg width="840" height="140" viewBox="0 0 728 200">
          <path d={pathD} stroke={CYAN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
        <div style={{
          position: "absolute", top: 14, right: 22,
          fontSize: 26, fontWeight: 800, color: RED,
          opacity: statsIn,
        }}>♥ 112 bpm ↑</div>
      </div>

      {/* Vitals row */}
      <div style={{ display: "flex", gap: 24, opacity: statsIn }}>
        {[
          { label: "SYSTOLIC BP", value: "165", unit: "mmHg", color: RED },
          { label: "HEART RATE", value: "112", unit: "bpm", color: ORANGE },
          { label: "CATECHOLAMINES", value: "↑↑", unit: "surge", color: RED },
        ].map(({ label, value, unit, color }, i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [45 + i * 12, 45 + i * 12 + 22], [0, 1], clamp),
            width: 228, padding: "20px 18px",
            background: `${color}0c`, border: `1.5px solid ${color}44`, borderRadius: 18,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
          }}>
            <div style={{ fontSize: 13, color: MUTED, letterSpacing: "0.1em" }}>{label}</div>
            <div style={{ fontSize: 44, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 16, color: MUTED }}>{unit}</div>
          </div>
        ))}
      </div>

      <div style={{
        opacity: ctaIn,
        padding: "14px 30px",
        background: "rgba(255,68,68,0.08)", border: `1.5px solid rgba(255,68,68,0.4)`,
        borderRadius: 30, fontSize: 24, fontWeight: 700, color: RED,
      }}>
        Sympathetic Overdrive — Needs Targeted β1 Blockade
      </div>
    </div>
  );
};

// ── Scene 1: Product Reveal ───────────────────────────────────────────────────
const AtenopressProduct: React.FC<{ sf: number }> = ({ sf }) => {
  const glow = interpolate(sf, [20, 70], [0, 1], clamp);
  const brandIn = interpolate(sf, [22, 50], [0, 1], clamp);
  const chipsIn = interpolate(sf, [55, 85], [0, 1], clamp);
  const strengths: [string, string, boolean][] = [
    ["25 mg", "Initiation\nElderly / Renal", false],
    ["50 mg", "Standard\nMaintenance", true],
    ["100 mg", "High Burden\nHigh CV Risk", false],
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
      <div style={{ display: "flex", gap: 20 }}>
        {strengths.map(([dose, sub, active], i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [i * 10, i * 10 + 22], [0, 1], clamp),
            transform: `translateY(${interpolate(sf, [i * 10, i * 10 + 22], [20, 0], clamp)}px)`,
            width: 196, padding: "22px 14px",
            background: active ? `rgba(0,201,255,0.1)` : CARD_BG,
            border: `${active ? 2 : 1.5}px solid ${active ? CYAN : BORDER}`,
            borderRadius: 22,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
            boxShadow: active ? `0 0 ${36 * glow}px rgba(0,201,255,0.28)` : "none",
            position: "relative",
          }}>
            {active && (
              <div style={{
                position: "absolute", top: -14,
                background: CYAN, color: BG, padding: "3px 16px",
                borderRadius: 18, fontSize: 13, fontWeight: 800, letterSpacing: "0.06em",
              }}>STANDARD DOSE</div>
            )}
            <div style={{
              fontSize: 48, fontWeight: 900, lineHeight: 1,
              color: active ? CYAN : WHITE,
            }}>{dose}</div>
            <div style={{ width: "80%", height: 1.5, background: active ? `${CYAN}44` : BORDER }} />
            <div style={{ fontSize: 16, color: MUTED, textAlign: "center", whiteSpace: "pre-line", lineHeight: 1.4 }}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{ opacity: brandIn, textAlign: "center" }}>
        <div style={{
          fontSize: 52, fontWeight: 900, color: CYAN, letterSpacing: "0.18em",
          textShadow: `0 0 ${42 * glow}px rgba(0,201,255,0.7)`, lineHeight: 1,
        }}>ATENOPRESS®</div>
        <div style={{
          fontSize: 18, fontWeight: 700, color: GOLD, letterSpacing: "0.14em", marginTop: 8,
          textShadow: `0 0 ${24 * glow}px rgba(255,215,0,0.5)`,
        }}>ZYDUS PHARMACEUTICALS</div>
      </div>

      <div style={{ display: "flex", gap: 12, opacity: chipsIn, flexWrap: "wrap", justifyContent: "center" }}>
        {["β1-Selective", "Once Daily", "Cardioprotective", "40yr Proven"].map((t, i) => (
          <div key={i} style={{
            padding: "10px 18px", background: CARD_BG,
            border: `1px solid ${BORDER}`, borderRadius: 24,
            fontSize: 17, color: CYAN, fontWeight: 600,
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

// ── Scene 2: Mechanism of Action ──────────────────────────────────────────────
const MoaScene: React.FC<{ sf: number }> = ({ sf }) => {
  const receptorIn = interpolate(sf, [0, 25], [0, 1], clamp);
  const blockIn = interpolate(sf, [28, 55], [0, 1], clamp);
  const effectsIn = interpolate(sf, [70, 100], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      {/* Receptor blocking diagram */}
      <div style={{ opacity: receptorIn, display: "flex", alignItems: "center", gap: 32 }}>
        {/* Catecholamine */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            background: "rgba(255,68,68,0.1)", border: `2px solid rgba(255,68,68,0.4)`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 34 }}>⚡</span>
          </div>
          <div style={{ fontSize: 15, color: RED, fontWeight: 600, textAlign: "center", lineHeight: 1.3 }}>
            Adrenaline /{"\n"}Noradrenaline
          </div>
        </div>

        {/* Arrow + block */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            opacity: blockIn,
            fontSize: 15, fontWeight: 800, color: CYAN,
            padding: "4px 12px", background: "rgba(0,201,255,0.1)",
            border: `1px solid ${BORDER}`, borderRadius: 14, letterSpacing: "0.04em",
          }}>ATENOLOL BLOCKS</div>
          <span style={{ fontSize: 34, color: CYAN }}>→</span>
          <span style={{ opacity: blockIn, fontSize: 34, color: RED, fontWeight: 900, lineHeight: 1 }}>✕</span>
        </div>

        {/* Receptor */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 96, height: 96, borderRadius: 20,
            background: "rgba(26,107,255,0.12)", border: `2.5px solid rgba(0,201,255,0.5)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: `0 0 ${30 * blockIn}px rgba(0,201,255,0.35)`,
          }}>
            <span style={{ fontSize: 42 }}>♥</span>
          </div>
          <div style={{ fontSize: 15, color: CYAN, fontWeight: 700 }}>β1 RECEPTOR</div>
          <div style={{ fontSize: 13, color: MUTED }}>SA Node · Myocardium</div>
        </div>
      </div>

      {/* Effect grid */}
      <div style={{
        opacity: effectsIn,
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: 780,
      }}>
        {[
          { arrow: "↓", label: "Heart Rate", sub: "Negative Chronotropy", color: CYAN },
          { arrow: "↓", label: "Contractility", sub: "Negative Inotropy", color: CYAN },
          { arrow: "↓", label: "AV Conduction", sub: "Negative Dromotropy", color: BLUE },
          { arrow: "↓", label: "Renin Release", sub: "RAAS Suppression → ↓BP", color: GREEN },
        ].map(({ arrow, label, sub, color }, i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [70 + i * 10, 70 + i * 10 + 22], [0, 1], clamp),
            display: "flex", alignItems: "center", gap: 14, padding: "16px 18px",
            background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 16,
          }}>
            <div style={{ fontSize: 36, fontWeight: 900, color, lineHeight: 1, flexShrink: 0 }}>{arrow}</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color }}>{label}</div>
              <div style={{ fontSize: 15, color: MUTED }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Scene 3: Cardioselectivity ────────────────────────────────────────────────
const SelectivityScene: React.FC<{ sf: number }> = ({ sf }) => {
  const barProgress = interpolate(sf, [20, 68], [0, 1], clamp);
  const noteIn = interpolate(sf, [75, 105], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 840 }}>
      {/* β1 bar */}
      <div style={{
        padding: "26px 24px",
        background: "rgba(0,230,118,0.05)", border: `1.5px solid rgba(0,230,118,0.3)`,
        borderRadius: 20, display: "flex", flexDirection: "column", gap: 14,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: GREEN }}>β1 Receptors</div>
            <div style={{ fontSize: 16, color: MUTED }}>SA Node · Myocardium · AV Node · Kidney JGA</div>
          </div>
          <div style={{
            padding: "6px 16px", background: "rgba(0,230,118,0.1)",
            border: `1px solid rgba(0,230,118,0.3)`, borderRadius: 22,
            fontSize: 16, fontWeight: 700, color: GREEN,
          }}>HIGH AFFINITY</div>
        </div>
        <div style={{ height: 16, background: "rgba(255,255,255,0.05)", borderRadius: 8 }}>
          <div style={{
            height: "100%", borderRadius: 8,
            background: `linear-gradient(90deg, ${GREEN}, #69f0ae)`,
            width: `${barProgress * 92}%`,
          }} />
        </div>
        <div style={{ fontSize: 38, fontWeight: 900, color: GREEN, lineHeight: 1 }}>92%</div>
      </div>

      {/* β2 bar */}
      <div style={{
        padding: "26px 24px",
        background: "rgba(255,145,0,0.04)", border: `1px solid rgba(255,145,0,0.25)`,
        borderRadius: 20, display: "flex", flexDirection: "column", gap: 14,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 24, fontWeight: 800, color: ORANGE }}>β2 Receptors</div>
            <div style={{ fontSize: 16, color: MUTED }}>Bronchi · Peripheral Vasculature · Uterus</div>
          </div>
          <div style={{
            padding: "6px 16px", background: "rgba(255,145,0,0.08)",
            border: `1px solid rgba(255,145,0,0.25)`, borderRadius: 22,
            fontSize: 16, fontWeight: 700, color: ORANGE,
          }}>MINIMAL AFFINITY</div>
        </div>
        <div style={{ height: 16, background: "rgba(255,255,255,0.05)", borderRadius: 8 }}>
          <div style={{
            height: "100%", borderRadius: 8,
            background: `linear-gradient(90deg, ${ORANGE}, #ffcc02)`,
            width: `${barProgress * 18}%`,
          }} />
        </div>
        <div style={{ fontSize: 38, fontWeight: 900, color: ORANGE, lineHeight: 1 }}>18%</div>
      </div>

      {/* Clinical note */}
      <div style={{
        opacity: noteIn,
        padding: "18px 24px",
        background: "rgba(0,201,255,0.05)", border: `1px solid ${BORDER}`, borderRadius: 18,
      }}>
        <span style={{ color: CYAN, fontWeight: 700 }}>Clinical edge:</span>
        <span style={{ color: WHITE, fontSize: 18 }}>
          {" "}Safer than non-selective agents in patients with{" "}
          <span style={{ color: CYAN }}>mild COPD, asthma, or peripheral vascular disease</span>
        </span>
      </div>
    </div>
  );
};

// ── Scene 4: Haemodynamic Cascade ─────────────────────────────────────────────
const HaemodynamicScene: React.FC<{ sf: number }> = ({ sf }) => {
  const steps = [
    { symbol: "↓", label: "Heart Rate", sub: "Negative Chronotropy", color: RED, delay: 0 },
    { symbol: "×", label: "Stroke Volume", sub: "Negative Inotropy", color: ORANGE, delay: 20 },
    { symbol: "=", label: "Cardiac Output", sub: "Net reduction", color: CYAN, delay: 40 },
    { symbol: "→", label: "Blood Pressure ↓", sub: "Sustained reduction", color: GREEN, delay: 62 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 370 }}>
      {steps.map(({ symbol, label, sub, color, delay }, i) => (
        <div key={i} style={{
          opacity: interpolate(sf, [delay, delay + 22], [0, 1], clamp),
          display: "flex", alignItems: "center", gap: 18, padding: "18px 22px",
          background: i === 3 ? `${color}0d` : CARD_BG,
          border: `${i === 3 ? 2 : 1}px solid ${i === 3 ? `${color}55` : BORDER}`,
          borderRadius: 18,
        }}>
          <div style={{ fontSize: 34, fontWeight: 900, color, width: 36, textAlign: "center" }}>{symbol}</div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color }}>{label}</div>
            <div style={{ fontSize: 15, color: MUTED }}>{sub}</div>
          </div>
        </div>
      ))}

      <div style={{
        opacity: interpolate(sf, [90, 115], [0, 1], clamp),
        padding: "14px 22px",
        background: "rgba(26,107,255,0.07)", border: `1px solid rgba(26,107,255,0.35)`,
        borderRadius: 16,
      }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: BLUE, letterSpacing: "0.1em", marginBottom: 5 }}>RAAS AMPLIFICATION</div>
        <div style={{ fontSize: 16, color: MUTED, lineHeight: 1.4 }}>
          ↓ Renin → ↓ Ang II → ↓ Aldosterone → Further sustained ↓ BP
        </div>
      </div>
    </div>
  );
};

// ── Scene 5: Indications ──────────────────────────────────────────────────────
const IndicationsScene: React.FC<{ sf: number }> = ({ sf }) => {
  const indications = [
    { icon: "🫀", label: "HYPERTENSION", detail: "First-line monotherapy or combination", color: CYAN },
    { icon: "💔", label: "STABLE ANGINA", detail: "Reduces myocardial O₂ demand → fewer episodes", color: ORANGE },
    { icon: "🏥", label: "POST-MI", detail: "Secondary prevention · ~15% mortality reduction", color: GREEN },
    { icon: "⚡", label: "SVT / SINUS TACHYCARDIA", detail: "AV nodal rate control", color: BLUE },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 860 }}>
      {indications.map(({ icon, label, detail, color }, i) => (
        <div key={i} style={{
          opacity: staggerOpacity(sf, i, 14),
          transform: `translateX(${interpolate(sf, [i * 14, i * 14 + 24], [-28, 0], clamp)}px)`,
          display: "flex", alignItems: "center", gap: 22, padding: "22px 26px",
          background: `${color}07`, border: `1.5px solid ${color}33`, borderRadius: 20,
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: `${color}11`, border: `2px solid ${color}33`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <span style={{ fontSize: 30 }}>{icon}</span>
          </div>
          <div>
            <div style={{ fontSize: 21, fontWeight: 800, color, letterSpacing: "0.05em" }}>{label}</div>
            <div style={{ fontSize: 18, color: MUTED }}>{detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ── Scene 6: Dosing Protocol ──────────────────────────────────────────────────
const DosingScene: React.FC<{ sf: number }> = ({ sf }) => {
  const glowPulse = interpolate(sf % 40, [0, 20, 40], [1, 1.07, 1]);
  const doses: [string, string, string, boolean][] = [
    ["25 mg", "Initiation", "Elderly · CrCl < 35 · Step-up start", false],
    ["50 mg", "Maintenance", "Most adults · Stable monotherapy", true],
    ["100 mg", "High Burden", "Inadequate control · High CV risk", false],
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div style={{ display: "flex", gap: 18 }}>
        {doses.map(([dose, label, detail, active], i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [i * 12, i * 12 + 22], [0, 1], clamp),
            transform: `translateY(${interpolate(sf, [i * 12, i * 12 + 22], [22, 0], clamp)}px)`,
            width: 232, padding: "24px 16px",
            background: active ? "rgba(0,201,255,0.09)" : CARD_BG,
            border: `${active ? 2 : 1}px solid ${active ? CYAN : BORDER}`,
            borderRadius: 22,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
            boxShadow: active ? `0 0 ${32 * interpolate(sf, [0, 50], [0, 1], clamp)}px rgba(0,201,255,0.22)` : "none",
            position: "relative",
          }}>
            {active && (
              <div style={{
                position: "absolute", top: -14,
                background: CYAN, color: BG, padding: "3px 16px",
                borderRadius: 18, fontSize: 13, fontWeight: 800,
              }}>STANDARD</div>
            )}
            <div style={{ fontSize: 48, fontWeight: 900, color: active ? CYAN : WHITE, lineHeight: 1 }}>{dose}</div>
            <div style={{ fontSize: 19, fontWeight: 700, color: active ? CYAN : MUTED }}>{label}</div>
            <div style={{ fontSize: 15, color: MUTED, textAlign: "center" }}>{detail}</div>
          </div>
        ))}
      </div>

      <div style={{
        opacity: interpolate(sf, [55, 80], [0, 1], clamp),
        padding: "15px 26px",
        background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 18,
        display: "flex", alignItems: "center", gap: 14,
      }}>
        <span style={{ fontSize: 26 }}>📅</span>
        <div style={{ fontSize: 18, color: MUTED }}>
          Titrate at{" "}
          <span style={{ color: CYAN, fontWeight: 700 }}>2-week intervals</span>
          {" "}· Target HR:{" "}
          <span style={{ color: GREEN, fontWeight: 700 }}>55–65 bpm</span>
        </div>
      </div>

      <div style={{
        opacity: interpolate(sf, [85, 110], [0, 1], clamp),
        transform: `scale(${glowPulse})`,
        padding: "13px 28px",
        background: "rgba(255,68,68,0.07)", border: `1.5px solid rgba(255,68,68,0.4)`,
        borderRadius: 28, display: "flex", alignItems: "center", gap: 12,
      }}>
        <span style={{ fontSize: 24 }}>⚠️</span>
        <div style={{ fontSize: 17, fontWeight: 700, color: RED }}>
          Never stop abruptly — taper over 1–2 weeks
        </div>
      </div>
    </div>
  );
};

// ── Scene 7: Pharmacokinetics ──────────────────────────────────────────────────
const PKScene: React.FC<{ sf: number }> = ({ sf }) => {
  const props = [
    { icon: "💧", label: "Hydrophilic", detail: "Minimal BBB penetration → low rates of nightmares, depression, fatigue", color: CYAN },
    { icon: "🫘", label: "Renal Clearance", detail: "Excreted unchanged · Dose adjustment in CrCl < 35 mL/min", color: ORANGE },
    { icon: "⏱️", label: "T½ 6–9 hours", detail: "Once-daily dosing achieves 24-hour haemodynamic cover", color: GREEN },
    { icon: "🔬", label: "Bioavailability ~45%", detail: "Tmax 2–4h · Low protein binding < 5% · Consistent absorption", color: BLUE },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 860 }}>
      {props.map(({ icon, label, detail, color }, i) => (
        <div key={i} style={{
          opacity: staggerOpacity(sf, i, 14),
          transform: `translateY(${staggerY(sf, i, 14, 20)}px)`,
          display: "flex", alignItems: "center", gap: 22, padding: "20px 24px",
          background: `${color}06`, border: `1px solid ${color}28`, borderRadius: 18,
        }}>
          <div style={{
            width: 58, height: 58, borderRadius: 16,
            background: `${color}0f`, border: `2px solid ${color}28`,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <span style={{ fontSize: 26 }}>{icon}</span>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, color }}>{label}</div>
            <div style={{ fontSize: 17, color: MUTED, lineHeight: 1.4 }}>{detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ── Scene 8: Clinical Positioning ─────────────────────────────────────────────
const PositioningScene: React.FC<{ sf: number }> = ({ sf }) => {
  const winIn = interpolate(sf, [0, 22], [0, 1], clamp);
  const tableIn = interpolate(sf, [22, 60], [0, 1], clamp);

  const rows = [
    { param: "β1 Selectivity", ateno: "✅ High", metro: "✅ High", biso: "✅ Highest" },
    { param: "CNS Side Effects", ateno: "✅ Minimal", metro: "⚠️ Moderate", biso: "⚠️ Low-Mod" },
    { param: "Clearance Route", ateno: "⚠️ Renal", metro: "✅ Hepatic", biso: "✅ Mixed" },
    { param: "HF RCT Evidence", ateno: "⚠️ Limited", metro: "✅ MERIT-HF", biso: "✅ CIBIS-II" },
    { param: "Cost / Access", ateno: "✅✅ Best", metro: "✅ Good", biso: "⚠️ Higher" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 860 }}>
      <div style={{
        opacity: winIn,
        padding: "18px 24px",
        background: "rgba(255,215,0,0.05)", border: `1.5px solid ${GOLD_BORDER}`, borderRadius: 18,
      }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: GOLD, marginBottom: 7 }}>
          WHERE ATENOPRESS® WINS
        </div>
        <div style={{ fontSize: 18, color: WHITE, lineHeight: 1.45 }}>
          Hypertension + Angina <span style={{ color: MUTED }}>without HFrEF or CKD stage 3+</span> ·{" "}
          <span style={{ color: GOLD }}>Unbeatable cost-effectiveness for Indian primary care & cardiology</span>
        </div>
      </div>

      <div style={{ opacity: tableIn }}>
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 1.2fr 1.2fr 1.2fr",
          gap: "1px", background: BORDER, borderRadius: 16, overflow: "hidden",
        }}>
          {["PARAMETER", "ATENOPRESS®", "METOPROLOL", "BISOPROLOL"].map((h, i) => (
            <div key={i} style={{
              padding: "11px 14px",
              background: i === 1 ? "rgba(0,201,255,0.14)" : `rgba(3,8,16,0.9)`,
              fontSize: 13, fontWeight: 800,
              color: i === 1 ? CYAN : MUTED, letterSpacing: "0.05em",
            }}>{h}</div>
          ))}
          {rows.map(({ param, ateno, metro, biso }, ri) => (
            <React.Fragment key={ri}>
              {[param, ateno, metro, biso].map((val, ci) => (
                <div key={ci} style={{
                  padding: "11px 14px",
                  background: ci === 1
                    ? "rgba(0,201,255,0.07)"
                    : ri % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent",
                  fontSize: 15,
                  color: ci === 0 ? MUTED
                    : ci === 1 ? (val.includes("✅✅") ? GOLD : val.includes("✅") ? GREEN : ORANGE)
                    : val.includes("✅") ? "rgba(255,255,255,0.55)" : MUTED,
                  fontWeight: ci === 1 ? 700 : 400,
                }}>{val}</div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Scene 9: Trial Evidence ────────────────────────────────────────────────────
const EvidenceScene: React.FC<{ sf: number }> = ({ sf }) => {
  const trialIn = interpolate(sf, [0, 28], [0, 1], clamp);
  const barsIn = interpolate(sf, [28, 80], [0, 1], clamp);
  const pearlIn = interpolate(sf, [90, 120], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
      <div style={{
        opacity: trialIn,
        padding: "20px 42px",
        background: "rgba(255,215,0,0.07)", border: `2px solid ${GOLD_BORDER}`,
        borderRadius: 24, textAlign: "center",
      }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: GOLD, letterSpacing: "0.12em" }}>ISIS-1 TRIAL</div>
        <div style={{ fontSize: 17, color: MUTED, marginTop: 6 }}>
          16,027 patients · Post-MI · Atenolol vs Control · 1986
        </div>
      </div>

      <div style={{ display: "flex", gap: 32, alignItems: "flex-end", opacity: barsIn }}>
        {[
          { group: "Atenolol", value: 85, color: GREEN },
          { group: "Control", value: 100, color: RED },
        ].map(({ group, value, color }, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: 130 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color }}>{group}</div>
            <div style={{
              width: 72, height: 130, background: "rgba(255,255,255,0.04)",
              border: `1px solid ${BORDER}`, borderRadius: "6px 6px 0 0", overflow: "hidden",
              display: "flex", alignItems: "flex-end",
            }}>
              <div style={{
                width: "100%", height: `${barsIn * value}%`,
                background: `linear-gradient(180deg, ${color}, ${color}77)`,
                borderRadius: "4px 4px 0 0",
              }} />
            </div>
          </div>
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, paddingBottom: 24 }}>
          <div style={{ fontSize: 48, fontWeight: 900, color: GREEN, lineHeight: 1 }}>~15%</div>
          <div style={{ fontSize: 16, color: MUTED, lineHeight: 1.4 }}>
            Relative reduction{"\n"}in vascular mortality
          </div>
          <div style={{ fontSize: 13, color: MUTED }}>at 7 days · p {"<"} 0.01</div>
        </div>
      </div>

      <div style={{
        opacity: pearlIn,
        padding: "18px 28px",
        background: "rgba(0,230,118,0.07)", border: `1.5px solid rgba(0,230,118,0.28)`,
        borderRadius: 20, display: "flex", alignItems: "center", gap: 16,
      }}>
        <span style={{ fontSize: 28 }}>💎</span>
        <div style={{ fontSize: 18, color: WHITE, lineHeight: 1.45 }}>
          <span style={{ color: GREEN, fontWeight: 700 }}>Clinical Pearl:</span>{" "}
          Target resting HR 55–65 bpm predicts benefit more than BP alone in angina and post-MI patients.
        </div>
      </div>
    </div>
  );
};

// ─── MAIN VIDEO ───────────────────────────────────────────────────────────────
const AtenopressVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  let cumulative = 0;
  let slide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulative + SLIDE_FRAMES[i]) { slide = i; break; }
    cumulative += SLIDE_FRAMES[i];
  }
  const sf = frame - cumulative;
  const dur = SLIDE_FRAMES[slide];
  const layout = SLIDE_LAYOUTS[slide];
  const assetPath = ASSET_PATHS[slide] || "";

  const titleOpacity = fadeInOut(sf, dur, 16, 16);
  const subIn = interpolate(sf, [14, 40], [0, 1], clamp);
  const subOut = interpolate(sf, [dur - 28, dur - 10], [1, 0], clamp);
  const subtitleOpacity = subIn * subOut;

  const scenes = [
    <ChallengeScene sf={sf} dur={dur} />,
    <AtenopressProduct sf={sf} />,
    <MoaScene sf={sf} />,
    <SelectivityScene sf={sf} />,
    <HaemodynamicScene sf={sf} />,
    <IndicationsScene sf={sf} />,
    <DosingScene sf={sf} />,
    <PKScene sf={sf} />,
    <PositioningScene sf={sf} />,
    <EvidenceScene sf={sf} />,
  ];

  return (
    <div style={{
      width, height, background: BG, position: "relative", overflow: "hidden",
      fontFamily: "Geist, system-ui, -apple-system, sans-serif",
    }}>

      {/* ── LAYER 1: Subtle grid (z:0) ───────────────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.022, pointerEvents: "none", zIndex: 0 }}>
        {[...Array(22)].map((_, i) => (
          <div key={`v${i}`} style={{ position: "absolute", left: `${(i / 21) * 100}%`, width: 1, height: "100%", background: WHITE }} />
        ))}
        {[...Array(44)].map((_, i) => (
          <div key={`h${i}`} style={{ position: "absolute", top: `${(i / 43) * 100}%`, width: "100%", height: 1, background: WHITE }} />
        ))}
      </div>

      {/* ── LAYER 2: Generated visual — layout-specific (z:5) ────────────────── */}

      {layout === "CINEMATIC" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <VisualAsset path={assetPath} sf={sf} />
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 380,
              background: "linear-gradient(rgba(3,8,16,0.9) 0%, rgba(3,8,16,0.45) 60%, transparent 100%)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 460,
              background: "linear-gradient(transparent 0%, rgba(3,8,16,0.82) 50%, rgba(3,8,16,0.97) 100%)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse 72% 50% at 50% 50%, transparent 52%, rgba(3,8,16,0.48) 100%)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {layout === "HERO_TOP" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "55%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 310,
              background: "linear-gradient(rgba(3,8,16,0.82), transparent)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 210,
              background: "linear-gradient(transparent, rgba(3,8,16,0.98))",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {layout === "SPLIT_VERTICAL" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, width: "60%", height: "100%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            <div style={{
              position: "absolute", top: 0, right: 0, width: 170, height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(3,8,16,0.97))",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 290,
              background: "linear-gradient(rgba(3,8,16,0.76), transparent)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {layout === "PRODUCT_HERO" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.3, overflow: "hidden" }}>
              <VisualAsset path={assetPath} sf={sf} />
            </div>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,16,0.35) 28%, rgba(3,8,16,0.92) 100%)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {/* ── LAYER 3: Ambient blue glow (z:6) ─────────────────────────────────── */}
      <div style={{
        position: "absolute", top: -280, left: "50%", transform: "translateX(-50%)",
        width: 1100, height: 1100, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(26,107,255,0.055) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 6,
      }} />

      {/* ── LAYER 4: Header row (z:20) ────────────────────────────────────────── */}
      <div style={{
        position: "absolute", top: 48, left: 0, right: 0,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 42px", zIndex: 20,
      }}>
        <div style={{
          padding: "8px 20px",
          background: "rgba(255,215,0,0.07)", border: `1px solid ${GOLD_BORDER}`,
          borderRadius: 28, fontSize: 17, color: GOLD, letterSpacing: "0.12em", fontWeight: 700,
        }}>ATENOPRESS® · ZYDUS</div>
        <div style={{
          padding: "7px 16px",
          background: CARD_BG, border: `1px solid ${BORDER}`,
          borderRadius: 22, fontSize: 15, color: MUTED,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          <span style={{ color: `${CYAN}66`, fontSize: 12 }}>●</span> HCP · Cardiology
        </div>
        <div style={{ fontSize: 18, color: MUTED }}>
          {slide + 1} <span style={{ color: `${CYAN}40` }}>/</span> {SLIDE_COUNT}
        </div>
      </div>

      {/* ── LAYER 5: Section title (z:20) ────────────────────────────────────── */}
      <div style={{
        position: "absolute", left: 0, right: 0,
        top: layout === "HERO_TOP" ? "53%" : 132,
        textAlign: "center", zIndex: 20, opacity: titleOpacity,
        ...(layout === "HERO_TOP" && { transform: "translateY(-50%)" }),
      }}>
        <div style={{
          fontSize: 36, fontWeight: 800, color: CYAN,
          letterSpacing: "0.14em", textTransform: "uppercase",
        }}>
          {TITLES[slide]}
        </div>
        <div style={{
          width: 80, height: 3,
          background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)`,
          margin: "10px auto 0",
        }} />
      </div>

      {/* ── LAYER 6: Scene content (z:10) ─────────────────────────────────────── */}

      {layout === "CINEMATIC" && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -46%)",
          width: 920, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {scenes[slide]}
        </div>
      )}

      {layout === "HERO_TOP" && (
        <div style={{
          position: "absolute",
          top: "57%", bottom: "13%",
          left: "50%", transform: "translateX(-50%)",
          width: 920, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
        }}>
          {scenes[slide]}
        </div>
      )}

      {layout === "SPLIT_VERTICAL" && (
        <div style={{
          position: "absolute",
          top: 0, left: "60%",
          width: "40%", height: "100%",
          zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "160px 16px 200px",
        }}>
          {scenes[slide]}
        </div>
      )}

      {layout === "PRODUCT_HERO" && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -48%)",
          width: 920, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* ── LAYER 7: Subtitle caption box (z:30) ─────────────────────────────── */}
      <div style={{
        position: "absolute", bottom: 72, left: 36, right: 36,
        opacity: subtitleOpacity, zIndex: 30,
      }}>
        <div style={{
          background: "rgba(3,8,16,0.93)", border: `1px solid ${BORDER}`,
          backdropFilter: "blur(18px)", padding: "24px 32px", borderRadius: 22,
        }}>
          <div style={{ fontSize: 30, color: WHITE, lineHeight: 1.45, textAlign: "center" }}>
            {SUBTITLES[slide]}
          </div>
        </div>
      </div>

      {/* ── LAYER 8: Progress bar (z:40) ─────────────────────────────────────── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, height: 5,
        width: `${(frame / TOTAL_FRAMES) * 100}%`,
        background: `linear-gradient(90deg, ${BLUE}, ${CYAN}, ${GOLD})`,
        zIndex: 40,
      }} />
    </div>
  );
};

// ─── REGISTRATION ─────────────────────────────────────────────────────────────
registerRoot(() => (
  <Composition
    id="AtenopressEducation"
    component={AtenopressVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
));
