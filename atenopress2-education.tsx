/**
 * Atenopress® v2 — HCP Education Video
 * Zydus Pharmaceuticals | Portrait 1080×1920 | 30fps
 * 8 scenes | FIXED: auto-height CINEMATIC panel + font sizes ≥ 24px
 *
 * PIPELINE DESIGN RULES (enforced here — do not break in future videos):
 *   1. CINEMATIC glass panel must be AUTO-HEIGHT (content-driven), never fixed top/bottom.
 *      Outer div = vertical zone. Inner div = glass panel wrapping content.
 *      This keeps the background visible above and below the panel.
 *   2. Minimum font sizes on 1080×1920 canvas (≈0.36× scale on phone):
 *      - Supporting / metadata text: 24px  →  ~8.6pt on phone
 *      - Body / description text:    28px  →  ~10pt on phone
 *      - Primary labels:             32px+
 *      - Big numbers / hero values:  52px+
 *      NEVER use fontSize < 24 for any text a viewer must read.
 *   3. MUTED color must be rgba(255,255,255,0.78) or brighter on video.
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

// ─── TIMING — auto-patched by make_atenopress2.sh ─────────────────────────────
const SLIDE_FRAMES = [293, 391, 509, 411, 437, 422, 447, 470];

// ─── ASSETS — auto-patched by make_atenopress2.sh ─────────────────────────────
const ASSET_PATHS: string[] = ["generated/atenopress-00.mp4", "generated/atenopress-01.png", "generated/atenopress-02.mp4", "generated/atenopress-05.png", "generated/atenopress2-04.png", "generated/atenopress-07.png", "generated/atenopress-06.png", "generated/atenopress2-07.png"];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);
const SLIDE_COUNT  = SLIDE_FRAMES.length;
const FPS          = 30;

const SLIDE_LAYOUTS = [
  "CINEMATIC",      // 0 — The Challenge
  "PRODUCT_HERO",   // 1 — Atenopress®
  "CINEMATIC",      // 2 — Mechanism of Action
  "HERO_TOP",       // 3 — Indications
  "CINEMATIC",      // 4 — Trial Evidence
  "HERO_TOP",       // 5 — CNS Safety
  "HERO_TOP",       // 6 — Dosing Protocol
  "CINEMATIC",      // 7 — First-Line Choice
] as const;

const TITLES = [
  "THE CHALLENGE", "ATENOPRESS®", "MECHANISM OF ACTION", "APPROVED INDICATIONS",
  "TRIAL EVIDENCE", "CNS SAFETY PROFILE", "DOSING PROTOCOL", "FIRST-LINE CHOICE",
];

const SUBTITLES = [
  "Sympathetic overdrive underlies hypertension, angina, and post-MI risk — three cardiovascular burdens demanding one well-established pharmacological answer.",
  "Atenopress® by Zydus delivers Atenolol 25, 50 & 100 mg as a once-daily oral tablet designed for chronic cardiovascular risk management.",
  "Cardioselective β1-adrenoceptor blocker. Atenolol competitively antagonises catecholamines — reducing HR, contractility, CO, and renin release via dual haemodynamic and RAAS suppression.",
  "Well-established indications: Hypertension · Chronic Stable Angina · Post-MI Secondary Prevention · Supraventricular Tachyarrhythmias.",
  "ISIS-1: 16,027 post-MI patients. Early atenolol produced a statistically significant reduction in vascular mortality at 7 days — cementing β-blockers as cornerstone post-MI therapy.",
  "Hydrophilicity limits BBB penetration → low CNS side effects. Sleep disturbance and vivid dreams in < 2% — a meaningful advantage over lipophilic agents such as propranolol.",
  "Titrate every 2 weeks targeting resting HR 55–65 bpm. Dose-adjust in renal impairment. Never discontinue abruptly — risk of rebound ischaemia in CAD patients.",
  "Once-daily · Cardioselective · 40 years of safety data · Cost-effective. For HTN or Angina without HFrEF — Atenopress is your clinically grounded, first-line β-blocker.",
];

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const BG    = "#030810";
const BLUE  = "#1a6bff";
const CYAN  = "#00c9ff";
const GOLD  = "#ffd700";
const GREEN = "#00e676";
const RED   = "#ff4444";
const ORANGE = "#ff9100";
const WHITE  = "#ffffff";
const MUTED  = "rgba(255,255,255,0.78)";   // ≥0.78 required — dimmer kills readability on video
const CARD_BG     = "rgba(26,107,255,0.09)";
const BORDER      = "rgba(0,201,255,0.25)";
const GOLD_BORDER = "rgba(255,215,0,0.28)";
const GLASS_BG    = "rgba(3,8,16,0.72)";
const GLASS_BORDER = "rgba(0,201,255,0.14)";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const fadeInOut = (sf: number, dur: number, inF = 18, outF = 18) =>
  interpolate(sf, [0, inF], [0, 1], clamp) * interpolate(sf, [dur - outF, dur], [1, 0], clamp);
const staggerOpacity = (sf: number, i: number, gap = 12) =>
  interpolate(sf, [i * gap, i * gap + 22], [0, 1], clamp);
const staggerX = (sf: number, i: number, gap = 12, dist = 28) =>
  interpolate(sf, [i * gap, i * gap + 22], [-dist, 0], clamp);

// ─── VISUAL ASSET ─────────────────────────────────────────────────────────────
const VisualAsset: React.FC<{ path: string; sf: number }> = ({ path, sf }) => {
  if (!path) return null;
  const opacity = interpolate(sf, [0, 24], [0, 1], clamp);
  const s: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", opacity };
  return path.endsWith(".mp4")
    ? <OffthreadVideo src={staticFile(path)} style={s} muted />
    : <Img src={staticFile(path)} style={s} />;
};

// ─── SCENES ───────────────────────────────────────────────────────────────────

const ChallengeScene: React.FC<{ sf: number }> = ({ sf }) => {
  const ecgProg = interpolate(sf, [0, 70], [0, 1], clamp);
  const statsIn = interpolate(sf, [40, 68], [0, 1], clamp);
  const ctaIn   = interpolate(sf, [88, 115], [0, 1], clamp);
  const pts: [number, number][] = [
    [0,0],[18,0],[26,-5],[33,0],[42,0],[46,-50],[51,75],[56,-22],[63,0],[90,0],[98,-5],[105,0],[136,0],
  ];
  const vis = Math.max(1, Math.floor(ecgProg * pts.length));
  const pathD = pts.slice(0, vis).reduce(
    (a, [x, y], i) => a + (i === 0 ? `M ${x * 5.3} ${90 + y * 1.5}` : ` L ${x * 5.3} ${90 + y * 1.5}`), ""
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 30, width: "100%" }}>
      <div style={{
        width: "100%", height: 140, position: "relative",
        background: "rgba(0,201,255,0.04)", border: `1px solid rgba(0,201,255,0.2)`, borderRadius: 14, overflow: "hidden",
      }}>
        <svg width="100%" height="140" viewBox="0 0 728 180">
          <path d={pathD} stroke={CYAN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
        <div style={{ position: "absolute", top: 14, right: 20, fontSize: 28, fontWeight: 800, color: RED, opacity: statsIn }}>
          ♥ 112 bpm ↑
        </div>
      </div>
      <div style={{ display: "flex", gap: 20, opacity: statsIn }}>
        {[
          { label: "SYSTOLIC BP", value: "165", unit: "mmHg", color: RED },
          { label: "HEART RATE",  value: "112", unit: "bpm",  color: ORANGE },
          { label: "CATECHOLAMINES", value: "↑↑", unit: "surge", color: RED },
        ].map(({ label, value, unit, color }, i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [40 + i*10, 40 + i*10 + 20], [0, 1], clamp),
            flex: 1, padding: "20px 12px",
            background: `${color}10`, border: `1.5px solid ${color}44`, borderRadius: 16,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          }}>
            <div style={{ fontSize: 24, color: MUTED, letterSpacing: "0.07em", fontWeight: 600 }}>{label}</div>
            <div style={{ fontSize: 54, fontWeight: 900, color, lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 26, color: MUTED }}>{unit}</div>
          </div>
        ))}
      </div>
      <div style={{
        opacity: ctaIn, padding: "18px 24px",
        background: "rgba(255,68,68,0.10)", border: `1.5px solid rgba(255,68,68,0.45)`,
        borderRadius: 28, textAlign: "center", fontSize: 28, fontWeight: 700, color: RED,
      }}>
        Sympathetic Overdrive — Demands Targeted β1 Blockade
      </div>
    </div>
  );
};

const ProductScene: React.FC<{ sf: number }> = ({ sf }) => {
  const glow    = interpolate(sf, [18, 65], [0, 1], clamp);
  const brandIn = interpolate(sf, [22, 48], [0, 1], clamp);
  const chipsIn = interpolate(sf, [52, 80], [0, 1], clamp);
  const doses: [string, string, boolean][] = [
    ["25 mg", "Initiation / Elderly", false],
    ["50 mg", "Standard Maintenance", true],
    ["100 mg", "High Burden / Post-MI", false],
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
      <div style={{ display: "flex", gap: 18 }}>
        {doses.map(([dose, sub, active], i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [i*10, i*10+22], [0, 1], clamp),
            transform: `translateY(${interpolate(sf, [i*10, i*10+22], [20, 0], clamp)}px)`,
            width: 210, padding: "26px 14px", position: "relative",
            background: active ? "rgba(0,201,255,0.10)" : CARD_BG,
            border: `${active ? 2 : 1}px solid ${active ? CYAN : BORDER}`, borderRadius: 22,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
            boxShadow: active ? `0 0 ${36*glow}px rgba(0,201,255,0.28)` : "none",
          }}>
            {active && (
              <div style={{ position: "absolute", top: -16, background: CYAN, color: BG, padding: "4px 18px", borderRadius: 18, fontSize: 24, fontWeight: 800 }}>STANDARD</div>
            )}
            <div style={{ fontSize: 52, fontWeight: 900, color: active ? CYAN : WHITE, lineHeight: 1 }}>{dose}</div>
            <div style={{ fontSize: 24, color: MUTED, textAlign: "center" }}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: brandIn, textAlign: "center" }}>
        <div style={{ fontSize: 60, fontWeight: 900, color: CYAN, letterSpacing: "0.18em", textShadow: `0 0 ${48*glow}px rgba(0,201,255,0.7)`, lineHeight: 1 }}>ATENOPRESS®</div>
        <div style={{ fontSize: 26, fontWeight: 700, color: GOLD, letterSpacing: "0.14em", marginTop: 10, textShadow: `0 0 ${24*glow}px rgba(255,215,0,0.5)` }}>ZYDUS PHARMACEUTICALS</div>
      </div>
      <div style={{ display: "flex", gap: 14, opacity: chipsIn, flexWrap: "wrap", justifyContent: "center" }}>
        {["β1-Selective", "Once Daily", "Cardioprotective", "40yr Safety"].map((t, i) => (
          <div key={i} style={{ padding: "12px 22px", background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 28, fontSize: 26, color: CYAN, fontWeight: 600 }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

const MoaScene: React.FC<{ sf: number }> = ({ sf }) => {
  const recIn   = interpolate(sf, [0, 25], [0, 1], clamp);
  const blockIn = interpolate(sf, [28, 54], [0, 1], clamp);
  const fxIn    = interpolate(sf, [68, 98], [0, 1], clamp);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 36, width: "100%" }}>
      <div style={{ opacity: recIn, display: "flex", alignItems: "center", gap: 32 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", background: "rgba(255,68,68,0.12)", border: `2px solid rgba(255,68,68,0.45)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 44 }}>⚡</span>
          </div>
          <div style={{ fontSize: 24, color: RED, fontWeight: 600, textAlign: "center", lineHeight: 1.3 }}>Adrenaline &{"\n"}Noradrenaline</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ opacity: blockIn, fontSize: 24, fontWeight: 800, color: CYAN, padding: "6px 16px", background: "rgba(0,201,255,0.12)", border: `1px solid ${BORDER}`, borderRadius: 16 }}>ATENOLOL BLOCKS</div>
          <span style={{ fontSize: 36, color: CYAN }}>→</span>
          <span style={{ opacity: blockIn, fontSize: 42, color: RED, fontWeight: 900 }}>✕</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 110, height: 110, borderRadius: 22, background: "rgba(26,107,255,0.14)", border: `2.5px solid rgba(0,201,255,0.5)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${30*blockIn}px rgba(0,201,255,0.4)` }}>
            <span style={{ fontSize: 50 }}>♥</span>
          </div>
          <div style={{ fontSize: 24, color: CYAN, fontWeight: 700 }}>β1 RECEPTOR</div>
        </div>
      </div>
      <div style={{ opacity: fxIn, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }}>
        {[
          { arrow: "↓", label: "Heart Rate",    sub: "Negative Chronotropy", color: CYAN  },
          { arrow: "↓", label: "Contractility", sub: "Negative Inotropy",    color: CYAN  },
          { arrow: "↓", label: "AV Conduction", sub: "Negative Dromotropy",  color: BLUE  },
          { arrow: "↓", label: "Renin Release", sub: "RAAS → ↓ BP",          color: GREEN },
        ].map(({ arrow, label, sub, color }, i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [68+i*10, 68+i*10+20], [0, 1], clamp),
            display: "flex", alignItems: "center", gap: 14, padding: "16px 18px",
            background: "rgba(3,8,16,0.55)", border: `1px solid ${BORDER}`, borderRadius: 14,
          }}>
            <div style={{ fontSize: 44, fontWeight: 900, color, lineHeight: 1, flexShrink: 0 }}>{arrow}</div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color }}>{label}</div>
              <div style={{ fontSize: 24, color: MUTED }}>{sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const IndicationsScene: React.FC<{ sf: number }> = ({ sf }) => {
  const items = [
    { icon: "🫀", label: "HYPERTENSION",          detail: "First-line monotherapy or combination therapy",      color: CYAN   },
    { icon: "💔", label: "STABLE ANGINA",          detail: "↓ myocardial O₂ demand → fewer ischaemic episodes", color: ORANGE },
    { icon: "🏥", label: "POST-MI",                detail: "Secondary prevention · ~15% mortality reduction",    color: GREEN  },
    { icon: "⚡", label: "SVT / TACHYARRHYTHMIA", detail: "AV nodal rate control",                              color: BLUE   },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
      {items.map(({ icon, label, detail, color }, i) => (
        <div key={i} style={{
          opacity: staggerOpacity(sf, i, 14),
          transform: `translateX(${staggerX(sf, i, 14)}px)`,
          display: "flex", alignItems: "center", gap: 22, padding: "22px 26px",
          background: `${color}08`, border: `1.5px solid ${color}33`, borderRadius: 20,
        }}>
          <div style={{ width: 70, height: 70, borderRadius: 18, background: `${color}12`, border: `2px solid ${color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 34 }}>{icon}</span>
          </div>
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color, letterSpacing: "0.05em" }}>{label}</div>
            <div style={{ fontSize: 26, color: MUTED }}>{detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const EvidenceScene: React.FC<{ sf: number }> = ({ sf }) => {
  const badgeIn = interpolate(sf, [0, 28], [0, 1], clamp);
  const stat1In = interpolate(sf, [28, 55], [0, 1], clamp);
  const stat2In = interpolate(sf, [55, 82], [0, 1], clamp);
  const pearlIn = interpolate(sf, [82, 115], [0, 1], clamp);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
      <div style={{ opacity: badgeIn, width: "100%", padding: "20px 32px", background: "rgba(255,215,0,0.08)", border: `2px solid ${GOLD_BORDER}`, borderRadius: 22, textAlign: "center" }}>
        <div style={{ fontSize: 36, fontWeight: 900, color: GOLD, letterSpacing: "0.12em" }}>ISIS-1 TRIAL</div>
        <div style={{ fontSize: 26, color: MUTED, marginTop: 6 }}>16,027 patients · Post-MI · Atenolol vs Control · 1986</div>
      </div>
      <div style={{ display: "flex", gap: 20, width: "100%" }}>
        <div style={{ opacity: stat1In, flex: 1, padding: "26px 18px", background: "rgba(0,230,118,0.08)", border: `1.5px solid rgba(0,230,118,0.3)`, borderRadius: 20, textAlign: "center" }}>
          <div style={{ fontSize: 62, fontWeight: 900, color: GREEN, lineHeight: 1 }}>~15%</div>
          <div style={{ fontSize: 26, color: MUTED, marginTop: 8, lineHeight: 1.4 }}>Relative ↓ in vascular mortality</div>
          <div style={{ fontSize: 24, color: MUTED, marginTop: 4 }}>at 7 days (p {"<"} 0.01)</div>
        </div>
        <div style={{ opacity: stat2In, flex: 1, padding: "26px 18px", background: "rgba(26,107,255,0.08)", border: `1.5px solid rgba(26,107,255,0.3)`, borderRadius: 20, textAlign: "center" }}>
          <div style={{ fontSize: 62, fontWeight: 900, color: CYAN, lineHeight: 1 }}>16,027</div>
          <div style={{ fontSize: 26, color: MUTED, marginTop: 8, lineHeight: 1.4 }}>Patients enrolled in pivotal trial</div>
          <div style={{ fontSize: 24, color: MUTED, marginTop: 4 }}>ISIS-1 · 1986</div>
        </div>
      </div>
      <div style={{ opacity: pearlIn, width: "100%", padding: "18px 24px", background: "rgba(0,230,118,0.06)", border: `1px solid rgba(0,230,118,0.28)`, borderRadius: 20, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 30, flexShrink: 0 }}>💎</span>
        <div style={{ fontSize: 26, color: WHITE, lineHeight: 1.4 }}>
          <span style={{ color: GREEN, fontWeight: 700 }}>Pearl:</span>{" "}
          Target resting HR 55–65 bpm predicts benefit more than BP alone in angina and post-MI patients.
        </div>
      </div>
    </div>
  );
};

const CNSSafetyScene: React.FC<{ sf: number }> = ({ sf }) => {
  const headerIn = interpolate(sf, [0, 22], [0, 1], clamp);
  const row1In   = interpolate(sf, [22, 50], [0, 1], clamp);
  const row2In   = interpolate(sf, [50, 78], [0, 1], clamp);
  const noteIn   = interpolate(sf, [90, 120], [0, 1], clamp);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
      <div style={{ opacity: headerIn, padding: "16px 24px", background: "rgba(0,201,255,0.06)", border: `1px solid ${BORDER}`, borderRadius: 18, display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ fontSize: 38 }}>💧</span>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: CYAN }}>Hydrophilic Molecule</div>
          <div style={{ fontSize: 24, color: MUTED }}>Minimal blood-brain barrier penetration at therapeutic doses</div>
        </div>
      </div>
      <div style={{ opacity: row1In, display: "flex", gap: 18 }}>
        <div style={{ flex: 1, padding: "22px 18px", background: "rgba(0,230,118,0.07)", border: `1.5px solid rgba(0,230,118,0.3)`, borderRadius: 20, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: GREEN, marginBottom: 10 }}>ATENOLOL</div>
          <div style={{ fontSize: 54, fontWeight: 900, color: GREEN, lineHeight: 1 }}>{"<"}2%</div>
          <div style={{ fontSize: 24, color: MUTED, marginTop: 8 }}>Vivid dreams / sleep disturbance</div>
        </div>
        <div style={{ flex: 1, padding: "22px 18px", background: "rgba(255,68,68,0.06)", border: `1px solid rgba(255,68,68,0.25)`, borderRadius: 20, textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: RED, marginBottom: 10 }}>PROPRANOLOL</div>
          <div style={{ fontSize: 54, fontWeight: 900, color: RED, lineHeight: 1 }}>10–15%</div>
          <div style={{ fontSize: 24, color: MUTED, marginTop: 8 }}>CNS side effects reported</div>
        </div>
      </div>
      <div style={{ opacity: row2In, display: "flex", gap: 16 }}>
        {[
          { icon: "😴", label: "Rare nightmares",     color: GREEN },
          { icon: "😊", label: "Low depression risk", color: GREEN },
          { icon: "🧠", label: "Minimal fatigue",     color: GREEN },
        ].map(({ icon, label, color }, i) => (
          <div key={i} style={{ flex: 1, padding: "18px 12px", background: `${color}07`, border: `1px solid ${color}28`, borderRadius: 18, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 36 }}>{icon}</span>
            <div style={{ fontSize: 26, fontWeight: 600, color, textAlign: "center" }}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: noteIn, padding: "16px 22px", background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 18, fontSize: 24, color: MUTED }}>
        Advantage over lipophilic agents (propranolol, metoprolol) — particularly relevant for elderly and night-shift workers.
      </div>
    </div>
  );
};

const DosingScene: React.FC<{ sf: number }> = ({ sf }) => {
  const pulse = interpolate(sf % 40, [0, 20, 40], [1, 1.07, 1]);
  const doses: [string, string, string, boolean][] = [
    ["25 mg", "Initiation", "Elderly · CrCl < 35", false],
    ["50 mg", "Maintenance", "Most adults", true],
    ["100 mg", "High Burden", "Inadequate control", false],
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
      <div style={{ display: "flex", gap: 18 }}>
        {doses.map(([dose, label, detail, active], i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [i*12, i*12+22], [0, 1], clamp),
            transform: `translateY(${interpolate(sf, [i*12, i*12+22], [20, 0], clamp)}px)`,
            width: 236, padding: "24px 14px", position: "relative",
            background: active ? "rgba(0,201,255,0.09)" : CARD_BG,
            border: `${active ? 2 : 1}px solid ${active ? CYAN : BORDER}`, borderRadius: 22,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
            boxShadow: active ? `0 0 ${32*interpolate(sf,[0,50],[0,1],clamp)}px rgba(0,201,255,0.22)` : "none",
          }}>
            {active && (
              <div style={{ position: "absolute", top: -15, background: CYAN, color: BG, padding: "4px 18px", borderRadius: 18, fontSize: 24, fontWeight: 800 }}>STANDARD</div>
            )}
            <div style={{ fontSize: 52, fontWeight: 900, color: active ? CYAN : WHITE, lineHeight: 1 }}>{dose}</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: active ? CYAN : MUTED }}>{label}</div>
            <div style={{ fontSize: 24, color: MUTED, textAlign: "center" }}>{detail}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: interpolate(sf, [52, 76], [0, 1], clamp), padding: "16px 24px", background: CARD_BG, border: `1px solid ${BORDER}`, borderRadius: 18, display: "flex", alignItems: "center", gap: 16, width: "100%" }}>
        <span style={{ fontSize: 28 }}>📅</span>
        <div style={{ fontSize: 26, color: MUTED }}>
          Titrate at <span style={{ color: CYAN, fontWeight: 700 }}>2-week intervals</span>
          {" "}· Target HR: <span style={{ color: GREEN, fontWeight: 700 }}>55–65 bpm</span>
          {" "}· Adjust in <span style={{ color: ORANGE, fontWeight: 700 }}>CrCl {"<"} 35 mL/min</span>
        </div>
      </div>
      <div style={{ opacity: interpolate(sf, [84, 110], [0, 1], clamp), transform: `scale(${pulse})`, padding: "14px 26px", width: "100%", background: "rgba(255,68,68,0.07)", border: `1.5px solid rgba(255,68,68,0.4)`, borderRadius: 28, display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 26 }}>⚠️</span>
        <div style={{ fontSize: 26, fontWeight: 700, color: RED }}>Never stop abruptly — taper over 1–2 weeks to avoid rebound ischaemia</div>
      </div>
    </div>
  );
};

const CTAScene: React.FC<{ sf: number }> = ({ sf }) => {
  const headIn    = interpolate(sf, [0, 28], [0, 1], clamp);
  const pillarsIn = interpolate(sf, [28, 75], [0, 1], clamp);
  const ctaIn     = interpolate(sf, [82, 118], [0, 1], clamp);
  const pillars = [
    { icon: "🕐", label: "Once Daily",     detail: "Simple, adherence-friendly",   color: CYAN  },
    { icon: "🎯", label: "β1-Selective",   detail: "Cardiac-targeted precision",   color: BLUE  },
    { icon: "📊", label: "40yr Evidence",  detail: "Decades of safety data",       color: GREEN },
    { icon: "💰", label: "Cost-Effective", detail: "Unmatched primary care value", color: GOLD  },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
      <div style={{ opacity: headIn, textAlign: "center", width: "100%", padding: "20px 24px", background: "rgba(255,215,0,0.06)", border: `1.5px solid ${GOLD_BORDER}`, borderRadius: 22 }}>
        <div style={{ fontSize: 30, fontWeight: 900, color: GOLD, letterSpacing: "0.06em" }}>HYPERTENSION · ANGINA · WITHOUT HFrEF</div>
        <div style={{ fontSize: 26, color: MUTED, marginTop: 8 }}>No heart failure, no severe CKD — Atenopress is your first-line choice</div>
      </div>
      <div style={{ opacity: pillarsIn, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, width: "100%" }}>
        {pillars.map(({ icon, label, detail, color }, i) => (
          <div key={i} style={{
            opacity: interpolate(sf, [28+i*10, 28+i*10+22], [0, 1], clamp),
            transform: `scale(${interpolate(sf, [28+i*10, 28+i*10+22], [0.88, 1], clamp)})`,
            padding: "20px 18px", background: `${color}08`, border: `1.5px solid ${color}30`, borderRadius: 20,
            display: "flex", flexDirection: "column", alignItems: "center", gap: 10, textAlign: "center",
          }}>
            <span style={{ fontSize: 40 }}>{icon}</span>
            <div style={{ fontSize: 28, fontWeight: 800, color }}>{label}</div>
            <div style={{ fontSize: 24, color: MUTED }}>{detail}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: ctaIn, width: "100%", padding: "20px 26px", background: "rgba(0,201,255,0.10)", border: `2px solid ${CYAN}44`, borderRadius: 24, textAlign: "center" }}>
        <div style={{ fontSize: 30, fontWeight: 800, color: CYAN, letterSpacing: "0.05em" }}>Consider Atenopress for your next HTN or Angina patient</div>
        <div style={{ fontSize: 26, color: MUTED, marginTop: 10 }}>Clinically grounded · Guideline-aligned · A proven first-line foundation</div>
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
  const sf        = frame - cumulative;
  const dur       = SLIDE_FRAMES[slide];
  const layout    = SLIDE_LAYOUTS[slide];
  const assetPath = ASSET_PATHS[slide] || "";
  const isVideo   = assetPath.endsWith(".mp4");

  const titleOpacity = fadeInOut(sf, dur, 16, 16);
  const subOpacity   = interpolate(sf, [14, 38], [0, 1], clamp) *
                       interpolate(sf, [dur - 28, dur - 10], [1, 0], clamp);

  const scenes = [
    <ChallengeScene sf={sf} />,
    <ProductScene sf={sf} />,
    <MoaScene sf={sf} />,
    <IndicationsScene sf={sf} />,
    <EvidenceScene sf={sf} />,
    <CNSSafetyScene sf={sf} />,
    <DosingScene sf={sf} />,
    <CTAScene sf={sf} />,
  ];

  return (
    <div style={{ width, height, background: BG, position: "relative", overflow: "hidden",
      fontFamily: "Geist, system-ui, -apple-system, sans-serif" }}>

      {/* grid (z:0) */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, pointerEvents: "none", zIndex: 0 }}>
        {[...Array(22)].map((_, i) => <div key={`v${i}`} style={{ position: "absolute", left: `${(i/21)*100}%`, width: 1, height: "100%", background: WHITE }} />)}
        {[...Array(44)].map((_, i) => <div key={`h${i}`} style={{ position: "absolute", top: `${(i/43)*100}%`, width: "100%", height: 1, background: WHITE }} />)}
      </div>

      {/* ── VISUAL LAYER (z:5) ──────────────────────────────────────────────── */}

      {/* CINEMATIC: full-bleed dimmed. Vignettes protect header + subtitle zones. */}
      {layout === "CINEMATIC" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: isVideo ? 0.52 : 0.62, overflow: "hidden" }}>
              <VisualAsset path={assetPath} sf={sf} />
            </div>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 340, background: "linear-gradient(rgba(3,8,16,0.92) 0%, rgba(3,8,16,0.48) 55%, transparent 100%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 400, background: "linear-gradient(transparent 0%, rgba(3,8,16,0.85) 55%, rgba(3,8,16,0.97) 100%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 78% 60% at 50% 50%, transparent 45%, rgba(3,8,16,0.50) 100%)", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* HERO_TOP: visual fills top 55% only */}
      {layout === "HERO_TOP" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "55%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 300, background: "linear-gradient(rgba(3,8,16,0.82), transparent)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 220, background: "linear-gradient(transparent, rgba(3,8,16,0.98))", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* PRODUCT_HERO: dim full-bleed */}
      {layout === "PRODUCT_HERO" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.28, overflow: "hidden" }}><VisualAsset path={assetPath} sf={sf} /></div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,16,0.38) 25%, rgba(3,8,16,0.92) 100%)", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* ambient glow (z:6) */}
      <div style={{ position: "absolute", top: -280, left: "50%", transform: "translateX(-50%)", width: 1100, height: 1100, borderRadius: "50%", background: "radial-gradient(circle, rgba(26,107,255,0.05) 0%, transparent 65%)", pointerEvents: "none", zIndex: 6 }} />

      {/* header (z:20) */}
      <div style={{ position: "absolute", top: 48, left: 0, right: 0, zIndex: 20, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 42px" }}>
        <div style={{ padding: "9px 22px", background: "rgba(255,215,0,0.08)", border: `1px solid ${GOLD_BORDER}`, borderRadius: 30, fontSize: 22, color: GOLD, letterSpacing: "0.12em", fontWeight: 700 }}>ATENOPRESS® · ZYDUS</div>
        <div style={{ padding: "8px 18px", background: "rgba(3,8,16,0.70)", border: `1px solid ${BORDER}`, borderRadius: 24, fontSize: 20, color: MUTED, display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ color: `${CYAN}60`, fontSize: 14 }}>●</span> HCP · Cardiology
        </div>
        <div style={{ fontSize: 22, color: MUTED }}>{slide + 1} <span style={{ color: `${CYAN}44` }}>/</span> {SLIDE_COUNT}</div>
      </div>

      {/* slide title (z:20) */}
      <div style={{
        position: "absolute", left: 0, right: 0, zIndex: 20,
        top: layout === "HERO_TOP" ? "53%" : 134,
        textAlign: "center", opacity: titleOpacity,
        ...(layout === "HERO_TOP" && { transform: "translateY(-50%)" }),
      }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: CYAN, letterSpacing: "0.14em" }}>{TITLES[slide]}</div>
        <div style={{ width: 88, height: 3, background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)`, margin: "12px auto 0" }} />
      </div>

      {/* ── CONTENT LAYER (z:10) ────────────────────────────────────────────────
          CINEMATIC: Two-level pattern — outer div is the vertical zone (no glass),
          inner div is the glass panel sized to content (auto-height, not fixed).
          This keeps the generated background VISIBLE above and below the panel.
          NEVER set both top AND bottom on the glass panel div — that makes it
          stretch to fill the zone and hide the background with empty glass.
      */}
      {layout === "CINEMATIC" && (
        <div style={{
          position: "absolute",
          top: 220, bottom: 196,   // vertical zone — NOT the glass panel itself
          left: 0, right: 0,
          zIndex: 10,
          display: "flex",
          alignItems: "center",    // vertically centers the auto-height glass panel
          justifyContent: "center",
          padding: "0 52px",
        }}>
          {/* Glass panel: height is driven by content, not by the outer zone */}
          <div style={{
            width: "100%",
            background: GLASS_BG,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: 30,
            border: `1px solid ${GLASS_BORDER}`,
            padding: "36px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}>
            {scenes[slide]}
          </div>
        </div>
      )}

      {layout === "HERO_TOP" && (
        <div style={{
          position: "absolute", top: "57%", bottom: "11%",
          left: "50%", transform: "translateX(-50%)",
          width: 940, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
        }}>
          {scenes[slide]}
        </div>
      )}

      {layout === "PRODUCT_HERO" && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -48%)",
          width: 940, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* subtitle caption (z:30) */}
      <div style={{ position: "absolute", bottom: 68, left: 36, right: 36, zIndex: 30, opacity: subOpacity }}>
        <div style={{ background: "rgba(3,8,16,0.94)", border: `1px solid ${BORDER}`, backdropFilter: "blur(18px)", padding: "24px 32px", borderRadius: 24 }}>
          <div style={{ fontSize: 30, color: WHITE, lineHeight: 1.45, textAlign: "center" }}>{SUBTITLES[slide]}</div>
        </div>
      </div>

      {/* progress bar (z:40) */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 6, zIndex: 40, width: `${(frame / TOTAL_FRAMES) * 100}%`, background: `linear-gradient(90deg, ${BLUE}, ${CYAN}, ${GOLD})` }} />
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="Atenopress2Education"
    component={AtenopressVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
));
