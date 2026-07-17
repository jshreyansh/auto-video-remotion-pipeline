/**
 * I-Kul Eye Drops — Patient Education Video
 * Intas Pharmaceuticals | Portrait 1080×1920 | 30fps | ~62s
 * 10 scenes | Professional layout system: CINEMATIC / HERO_TOP / SPLIT_VERTICAL / PRODUCT_HERO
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

// ─── TIMING ───────────────────────────────────────────────────────────────────
const SLIDE_FRAMES = [191, 203, 205, 281, 203, 208, 185, 181, 195, 196];

// ─── ASSETS — auto-patched by make_ikul.sh, do not edit manually ──────────────
const ASSET_PATHS: string[] = [];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);
const SLIDE_COUNT = SLIDE_FRAMES.length;
const FPS = 30;

// ─── LAYOUT SYSTEM ────────────────────────────────────────────────────────────
// CINEMATIC:      Full-bleed visual behind scene — elements float over the visual
// HERO_TOP:       Visual fills top 55% of frame, structured elements fill bottom 45%
// SPLIT_VERTICAL: Visual fills left 60%, panel with labels fills right 40%
// PRODUCT_HERO:   Dim full-bleed visual provides context, product animation centered
const SLIDE_LAYOUTS = [
  "CINEMATIC",       // 0 — The Problem          (video)
  "HERO_TOP",        // 1 — Common Triggers       (image)
  "PRODUCT_HERO",    // 2 — Meet I-Kul            (image)
  "HERO_TOP",        // 3 — 4 Active Ingredients  (image)
  "SPLIT_VERTICAL",  // 4 — How It Fights Redness (video)
  "CINEMATIC",       // 5 — Instant Cooling       (video)
  "HERO_TOP",        // 6 — How to Apply          (video)
  "HERO_TOP",        // 7 — Dosage Guide          (image)
  "HERO_TOP",        // 8 — Precautions           (image)
  "CINEMATIC",       // 9 — When to See a Doctor  (image)
] as const;

// ─── CONTENT ──────────────────────────────────────────────────────────────────
const TITLES = [
  "THE PROBLEM",
  "COMMON TRIGGERS",
  "MEET I-KUL",
  "4 ACTIVE INGREDIENTS",
  "HOW IT FIGHTS REDNESS",
  "INSTANT COOLING RELIEF",
  "HOW TO APPLY",
  "DOSAGE GUIDE",
  "PRECAUTIONS",
  "WHEN TO SEE A DOCTOR",
];

const SUBTITLES = [
  "Your eyes are burning, red, and itchy. Pollution, dust, and screens are taking a toll every single day.",
  "Dust, smoke, pollen, and screen glare. These are the most common triggers causing red, itchy, and watery eyes.",
  "I-Kul by Intas is a trusted ophthalmic solution, clinically formulated for fast, lasting eye relief.",
  "Four active ingredients work as a team: Phenylephrine, Naphazoline, Menthol, and Camphor, each serving a distinct purpose.",
  "Phenylephrine and Naphazoline are decongestants. They narrow blood vessels in the eye, clearing redness and swelling quickly.",
  "Menthol and Camphor add a cooling, soothing effect. They calm the burning sensation and ease irritation on contact.",
  "Tilt your head back. Pull your lower eyelid down gently. Instil one or two drops and blink slowly.",
  "Apply one to two drops, two to four times daily. Do not use for more than 72 hours continuously.",
  "Remove contact lenses before use. Never touch the dropper to your eye. Do not use if you have glaucoma.",
  "If redness or irritation lasts more than 72 hours, or worsens, stop and see your doctor right away.",
];

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const BG = "#050a1a";
const CYAN = "#00b4d8";
const SKY = "#90e0ef";
const GREEN = "#06d6a0";
const RED = "#ef476f";
const ORANGE = "#ff9500";
const WHITE = "#ffffff";
const MUTED = "rgba(255,255,255,0.55)";
const CARD_BG = "rgba(0,180,216,0.08)";
const BORDER = "rgba(0,180,216,0.28)";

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
// Renders an image or video. Must be inside <Sequence from={slideStart}> so
// OffthreadVideo seeks to the right time (local frame = slide-relative frame).
const VisualAsset: React.FC<{
  path: string;
  sf: number;
  maxOpacity?: number;
}> = ({ path, sf, maxOpacity = 1 }) => {
  if (!path) return null;
  const opacity = interpolate(sf, [0, 22], [0, maxOpacity], clamp);
  const style: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    opacity,
  };
  if (path.endsWith(".mp4")) {
    return <OffthreadVideo src={staticFile(path)} style={style} muted />;
  }
  return <Img src={staticFile(path)} style={style} />;
};

// ─── SCENE COMPONENTS ─────────────────────────────────────────────────────────

// ── Scene 0: The Problem ──────────────────────────────────────────────────────
const EyeScene: React.FC<{ sf: number; dur: number }> = ({ sf, dur }) => {
  const pulse = interpolate(sf % 30, [0, 15, 30], [1, 1.06, 1]);
  const redIn = interpolate(sf, [0, 45], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
      <div style={{ transform: `scale(${pulse})` }}>
        <div
          style={{
            width: 460, height: 220,
            background: "radial-gradient(ellipse at 50% 55%, #fffaf5 60%, #fce4d6 100%)",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
            boxShadow: `0 0 80px rgba(239,71,111,${redIn * 0.5}), inset 0 0 40px rgba(239,71,111,${redIn * 0.18})`,
          }}
        >
          {[25, 55, 85, 115, 145, 200, 230, 260, 290, 320].map((angle, i) => (
            <div
              key={i}
              style={{
                position: "absolute", width: 1.5,
                height: interpolate(sf, [i * 4, i * 4 + 35], [0, 68], clamp),
                background: `rgba(239,71,111,${redIn * 0.65})`,
                borderRadius: 2,
                transformOrigin: "bottom center",
                transform: `rotate(${angle}deg) translateY(-44px)`,
              }}
            />
          ))}
          <div
            style={{
              width: 128, height: 128, borderRadius: "50%",
              background: "radial-gradient(circle at 35% 35%, #2f82c7 0%, #0a4b8c 50%, #020d1e 100%)",
              position: "relative", zIndex: 2,
            }}
          >
            <div style={{
              position: "absolute", top: "50%", left: "50%",
              transform: "translate(-50%,-50%)", width: 56, height: 56,
              borderRadius: "50%", background: "#000",
            }} />
            <div style={{
              position: "absolute", top: 22, left: 24,
              width: 16, height: 16, borderRadius: "50%",
              background: "rgba(255,255,255,0.75)",
            }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 18 }}>
        {([ ["🔴", "REDNESS"], ["🔥", "BURNING"], ["😤", "ITCHING"] ] as [string, string][]).map(([icon, label], i) => (
          <div
            key={i}
            style={{
              opacity: staggerOpacity(sf, i, 15),
              transform: `translateY(${staggerY(sf, i, 15)}px)`,
              display: "flex", alignItems: "center", gap: 8,
              padding: "12px 22px",
              background: "rgba(239,71,111,0.12)",
              border: `1.5px solid ${RED}`, borderRadius: 32,
            }}
          >
            <span style={{ fontSize: 22 }}>{icon}</span>
            <span style={{ fontSize: 22, fontWeight: 700, color: RED }}>{label}</span>
          </div>
        ))}
      </div>

      <div style={{
        opacity: interpolate(sf, [65, 85], [0, 1], clamp),
        textAlign: "center", fontSize: 26, color: MUTED,
      }}>
        affects{" "}
        <span style={{ color: CYAN, fontWeight: 800, fontSize: 30 }}>1 in 4 Indians</span>{" "}
        every day
      </div>
    </div>
  );
};

// ── Scene 1: Triggers ─────────────────────────────────────────────────────────
const TRIGGERS: [string, string][] = [
  ["💨", "DUST"], ["🌫️", "SMOKE"], ["🌸", "POLLEN"],
  ["💻", "SCREENS"], ["☀️", "GLARE"], ["🐾", "PET HAIR"],
];

const TriggersScene: React.FC<{ sf: number }> = ({ sf }) => (
  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
    {TRIGGERS.map(([icon, name], i) => (
      <div
        key={i}
        style={{
          opacity: staggerOpacity(sf, i, 10),
          transform: `scale(${interpolate(sf, [i * 10, i * 10 + 22], [0.82, 1], clamp)}) translateY(${staggerY(sf, i, 10, 18)}px)`,
          width: 218, height: 188,
          background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 22,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
        }}
      >
        <span style={{ fontSize: 58 }}>{icon}</span>
        <span style={{ fontSize: 20, fontWeight: 700, color: CYAN }}>{name}</span>
      </div>
    ))}
  </div>
);

// ── Scene 2: Product Reveal ───────────────────────────────────────────────────
const ProductScene: React.FC<{ sf: number }> = ({ sf }) => {
  const bottleY = interpolate(sf, [0, 28], [40, 0], clamp);
  const bottleOpacity = interpolate(sf, [0, 22], [0, 1], clamp);
  const glow = interpolate(sf, [20, 70], [0, 1], clamp);
  const brandOpacity = interpolate(sf, [18, 42], [0, 1], clamp);
  const chipOpacity = interpolate(sf, [48, 72], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
      <div style={{ opacity: bottleOpacity, transform: `translateY(${bottleY}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 32, height: 55, background: CYAN, borderRadius: "8px 8px 0 0" }} />
        <div style={{ width: 76, height: 38, background: SKY, borderRadius: "10px 10px 0 0" }} />
        <div style={{
          width: 154, height: 270,
          background: "linear-gradient(155deg, rgba(0,180,216,0.32) 0%, rgba(0,60,100,0.72) 100%)",
          border: `2px solid ${CYAN}`, borderRadius: "8px 8px 28px 28px",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
          boxShadow: `0 0 ${50 * glow}px rgba(0,180,216,0.45)`,
        }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: CYAN }}>I-KUL</span>
          <span style={{ fontSize: 15, color: MUTED }}>Eye Drops</span>
          <div style={{ width: 72, height: 1.5, background: BORDER, marginTop: 6 }} />
          <span style={{ fontSize: 13, color: MUTED }}>10 mL</span>
        </div>
      </div>

      <div style={{ textAlign: "center", opacity: brandOpacity }}>
        <div style={{
          fontSize: 60, fontWeight: 900, color: CYAN, letterSpacing: "0.14em",
          textShadow: `0 0 ${40 * glow}px rgba(0,180,216,0.8)`, lineHeight: 1,
        }}>I-KUL</div>
        <div style={{ fontSize: 20, color: MUTED, letterSpacing: "0.2em", marginTop: 6 }}>
          BY INTAS PHARMACEUTICALS
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, opacity: chipOpacity }}>
        {["⚡ Fast Relief", "❄️ Cooling", "✅ Trusted"].map((t, i) => (
          <div key={i} style={{
            padding: "10px 18px", background: CARD_BG, border: `1px solid ${BORDER}`,
            borderRadius: 26, fontSize: 18, color: CYAN, fontWeight: 600,
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

// ── Scene 3: Ingredients ──────────────────────────────────────────────────────
const INGREDIENTS = [
  { name: "Phenylephrine", conc: "0.012% w/v", role: "Vasoconstrictor", icon: "🔴", color: RED },
  { name: "Naphazoline",   conc: "0.05% w/v",  role: "Decongestant",    icon: "💊", color: ORANGE },
  { name: "Menthol",       conc: "0.005% w/v", role: "Cooling Agent",   icon: "❄️", color: CYAN },
  { name: "Camphor",       conc: "0.01% w/v",  role: "Soothing Agent",  icon: "🌿", color: GREEN },
];

const IngredientsScene: React.FC<{ sf: number }> = ({ sf }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
    {INGREDIENTS.map((ing, i) => (
      <div
        key={i}
        style={{
          opacity: staggerOpacity(sf, i, 12),
          transform: `scale(${interpolate(sf, [i * 12, i * 12 + 22], [0.84, 1], clamp)})`,
          width: 320,
          background: CARD_BG, border: `1.5px solid ${ing.color}55`, borderRadius: 22,
          padding: "26px 22px",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
        }}
      >
        <span style={{ fontSize: 52 }}>{ing.icon}</span>
        <span style={{ fontSize: 22, fontWeight: 700, color: ing.color }}>{ing.name}</span>
        <div style={{
          padding: "4px 14px", background: `${ing.color}18`, borderRadius: 20,
          fontSize: 16, color: ing.color, fontWeight: 600,
        }}>{ing.conc}</div>
        <span style={{ fontSize: 18, color: MUTED }}>{ing.role}</span>
      </div>
    ))}
  </div>
);

// ── Scene 4: Mechanism ────────────────────────────────────────────────────────
const MechanismScene: React.FC<{ sf: number }> = ({ sf }) => {
  const afterOpacity = interpolate(sf, [28, 55], [0, 1], clamp);
  const labelOpacity = interpolate(sf, [65, 90], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        {/* BEFORE */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 22, fontWeight: 700, color: RED }}>BEFORE</span>
          <div style={{
            width: 120, height: 200, borderRadius: 60,
            background: "rgba(239,71,111,0.18)", border: `3px solid ${RED}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 52, height: 164, borderRadius: 26, background: "rgba(239,71,111,0.55)" }} />
          </div>
          <div style={{
            padding: "8px 16px", background: "rgba(239,71,111,0.12)", border: `1px solid ${RED}`,
            borderRadius: 20, fontSize: 17, color: MUTED, textAlign: "center",
          }}>Dilated · Red · Swollen</div>
        </div>

        {/* Arrow */}
        <div style={{ opacity: afterOpacity, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 48, color: CYAN }}>→</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: CYAN }}>I-KUL</span>
          <span style={{ fontSize: 16, fontWeight: 700, color: CYAN }}>WORKS</span>
        </div>

        {/* AFTER */}
        <div style={{ opacity: afterOpacity, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 22, fontWeight: 700, color: GREEN }}>AFTER</span>
          <div style={{
            width: 80, height: 200, borderRadius: 40,
            background: "rgba(6,214,160,0.1)", border: `3px solid ${GREEN}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 18, height: 164, borderRadius: 9, background: "rgba(6,214,160,0.4)" }} />
          </div>
          <div style={{
            padding: "8px 16px", background: "rgba(6,214,160,0.12)", border: `1px solid ${GREEN}`,
            borderRadius: 20, fontSize: 17, color: MUTED, textAlign: "center",
          }}>Constricted · Clear · Calm</div>
        </div>
      </div>

      <div style={{ opacity: labelOpacity, textAlign: "center" }}>
        <div style={{ fontSize: 26, fontWeight: 700, color: CYAN, letterSpacing: "0.1em" }}>VASOCONSTRICTION</div>
        <div style={{ fontSize: 20, color: MUTED, marginTop: 8 }}>Blood vessels narrow → redness disappears</div>
      </div>
    </div>
  );
};

// ── Scene 5: Cooling ──────────────────────────────────────────────────────────
const CoolingScene: React.FC<{ sf: number }> = ({ sf }) => {
  const expand = interpolate(sf, [0, 85], [0.28, 1], clamp);
  const rotate = interpolate(sf, [0, 185], [0, 65]);
  const tempOpacity = interpolate(sf, [40, 68], [0, 1], clamp);
  const ingOpacity = interpolate(sf, [80, 110], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 44 }}>
      <div style={{ position: "relative", width: 260, height: 260, transform: `scale(${expand})` }}>
        {[0, 30, 60, 90, 120, 150].map((angle, i) => (
          <div
            key={i}
            style={{
              position: "absolute", top: "50%", left: "50%",
              width: 240, height: 3,
              background: `linear-gradient(90deg, transparent 0%, ${SKY} 30%, ${CYAN} 50%, ${SKY} 70%, transparent 100%)`,
              borderRadius: 2,
              transform: `translate(-50%, -50%) rotate(${angle + rotate}deg)`,
              transformOrigin: "center",
            }}
          >
            {[-72, -36, 36, 72].map((offset, j) => (
              <div key={j} style={{
                position: "absolute",
                left: `calc(50% + ${offset}px - 1px)`, top: "50%",
                width: 2, height: 36, background: CYAN,
                transform: "translate(0, -50%) rotate(45deg)", borderRadius: 2,
              }} />
            ))}
          </div>
        ))}
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)", width: 36, height: 36,
          borderRadius: "50%", background: `radial-gradient(circle, ${WHITE}, ${CYAN})`,
          boxShadow: `0 0 20px ${CYAN}`,
        }} />
      </div>

      <div style={{ opacity: tempOpacity, display: "flex", alignItems: "center", gap: 48 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52 }}>🔥</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: RED }}>BURNING</span>
        </div>
        <span style={{ fontSize: 42, color: CYAN }}>→</span>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 52 }}>❄️</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: CYAN }}>COOLING</span>
        </div>
      </div>

      <div style={{ opacity: ingOpacity, display: "flex", gap: 22 }}>
        <div style={{ padding: "12px 26px", background: "rgba(144,224,239,0.1)", border: `1.5px solid ${SKY}`, borderRadius: 30, fontSize: 22, color: SKY, fontWeight: 700 }}>❄️ Menthol</div>
        <div style={{ padding: "12px 26px", background: "rgba(6,214,160,0.1)", border: `1.5px solid ${GREEN}`, borderRadius: 30, fontSize: 22, color: GREEN, fontWeight: 700 }}>🌿 Camphor</div>
      </div>
    </div>
  );
};

// ── Scene 6: Application ──────────────────────────────────────────────────────
const STEPS: [string, string, string][] = [
  ["🤲", "STEP 1", "Wash your hands thoroughly before touching the bottle"],
  ["👁️", "STEP 2", "Tilt your head back and pull the lower eyelid down gently"],
  ["💧", "STEP 3", "Instil 1 to 2 drops into the pocket formed by the eyelid"],
  ["😌", "STEP 4", "Blink slowly. Keep eyes closed for 1 minute. Do not rub."],
];

const ApplicationScene: React.FC<{ sf: number }> = ({ sf }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 800 }}>
    {STEPS.map(([icon, step, text], i) => (
      <div
        key={i}
        style={{
          opacity: staggerOpacity(sf, i, 14),
          transform: `translateX(${interpolate(sf, [i * 14, i * 14 + 24], [-28, 0], clamp)}px)`,
          display: "flex", alignItems: "center", gap: 22,
          background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 18, padding: "20px 24px",
        }}
      >
        <div style={{
          width: 58, height: 58, borderRadius: "50%", background: `${CYAN}1a`, border: `2px solid ${CYAN}`,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <span style={{ fontSize: 26 }}>{icon}</span>
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: CYAN, letterSpacing: "0.08em", marginBottom: 4 }}>{step}</div>
          <div style={{ fontSize: 21, color: WHITE, lineHeight: 1.35 }}>{text}</div>
        </div>
      </div>
    ))}
  </div>
);

// ── Scene 7: Dosage ───────────────────────────────────────────────────────────
const DosageScene: React.FC<{ sf: number }> = ({ sf }) => {
  const pulse72 = interpolate(sf % 40, [0, 20, 40], [1, 1.06, 1]);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
      <div style={{ textAlign: "center", opacity: interpolate(sf, [0, 22], [0, 1], clamp) }}>
        <div style={{ fontSize: 84, fontWeight: 900, color: CYAN, lineHeight: 1 }}>1–2</div>
        <div style={{ fontSize: 28, color: WHITE, marginTop: 8 }}>DROPS PER EYE</div>
      </div>
      <div style={{ display: "flex", gap: 18, opacity: interpolate(sf, [22, 50], [0, 1], clamp) }}>
        {([ ["🌅", "Morning"], ["☀️", "Noon"], ["🌆", "Evening"], ["🌙", "Night"] ] as [string, string][]).map(([icon, label], i) => (
          <div key={i} style={{
            width: 148, height: 148, background: CARD_BG, border: `1.5px solid ${BORDER}`, borderRadius: 22,
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
          }}>
            <span style={{ fontSize: 42 }}>{icon}</span>
            <span style={{ fontSize: 19, color: MUTED }}>{label}</span>
          </div>
        ))}
      </div>
      <div style={{
        opacity: interpolate(sf, [60, 88], [0, 1], clamp),
        transform: `scale(${pulse72})`,
        display: "flex", alignItems: "center", gap: 14,
        padding: "16px 38px", background: "rgba(255,149,0,0.1)", border: `2px solid ${ORANGE}`, borderRadius: 44,
      }}>
        <span style={{ fontSize: 30 }}>⚠️</span>
        <div>
          <div style={{ fontSize: 24, fontWeight: 700, color: ORANGE }}>MAX 72 HOURS</div>
          <div style={{ fontSize: 17, color: MUTED }}>Do not exceed without doctor's advice</div>
        </div>
      </div>
    </div>
  );
};

// ── Scene 8: Precautions ──────────────────────────────────────────────────────
const PRECAUTIONS: [string, string, string, string, string][] = [
  ["🚫", "👓", "REMOVE CONTACT LENSES", "Always take out contacts before applying. Wait 15 min before reinserting.", RED],
  ["⚠️", "👁️", "NOT FOR GLAUCOMA",      "Avoid use in narrow-angle glaucoma patients. Consult your doctor first.",  ORANGE],
  ["🚫", "💧", "DON'T TOUCH THE TIP",    "Never let the dropper nozzle contact your eye, fingers, or any surface.",  RED],
];

const PrecautionsScene: React.FC<{ sf: number }> = ({ sf }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 22, width: 820 }}>
    {PRECAUTIONS.map(([iconA, iconB, title, desc, color], i) => (
      <div key={i} style={{
        opacity: staggerOpacity(sf, i, 16),
        transform: `translateY(${staggerY(sf, i, 16, 24)}px)`,
        display: "flex", gap: 20, alignItems: "flex-start",
        background: `${color}0c`, border: `1.5px solid ${color}48`, borderRadius: 20, padding: "22px 26px",
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, flexShrink: 0, width: 48 }}>
          <span style={{ fontSize: 22 }}>{iconA}</span>
          <span style={{ fontSize: 30 }}>{iconB}</span>
        </div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color, marginBottom: 6 }}>{title}</div>
          <div style={{ fontSize: 20, color: WHITE, lineHeight: 1.4 }}>{desc}</div>
        </div>
      </div>
    ))}
  </div>
);

// ── Scene 9: Doctor ───────────────────────────────────────────────────────────
const DoctorScene: React.FC<{ sf: number }> = ({ sf }) => {
  const pulseRed = interpolate(sf % 45, [0, 22, 45], [1, 1.08, 1]);
  const clockOpacity = interpolate(sf, [0, 28], [0, 1], clamp);
  const msgOpacity = interpolate(sf, [30, 56], [0, 1], clamp);
  const ctaOpacity = interpolate(sf, [58, 86], [0, 1], clamp);
  const noteOpacity = interpolate(sf, [88, 120], [0, 1], clamp);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 38 }}>
      <div style={{
        opacity: clockOpacity, transform: `scale(${pulseRed})`,
        width: 230, height: 230, borderRadius: "50%", border: `6px solid ${RED}`,
        background: "rgba(239,71,111,0.1)", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        boxShadow: "0 0 55px rgba(239,71,111,0.35)",
      }}>
        <div style={{ fontSize: 68, fontWeight: 900, color: RED, lineHeight: 1 }}>72</div>
        <div style={{ fontSize: 22, color: RED, fontWeight: 600 }}>HOURS</div>
      </div>

      <div style={{ opacity: msgOpacity, textAlign: "center" }}>
        <div style={{ fontSize: 30, fontWeight: 700, color: WHITE }}>Still red? Still itchy?</div>
        <div style={{ fontSize: 22, color: MUTED, marginTop: 8 }}>If symptoms persist after 72 hours</div>
      </div>

      <div style={{
        opacity: ctaOpacity, display: "flex", alignItems: "center", gap: 20,
        padding: "22px 48px", background: "rgba(6,214,160,0.1)", border: `2px solid ${GREEN}`, borderRadius: 60,
      }}>
        <span style={{ fontSize: 46 }}>👨‍⚕️</span>
        <div>
          <div style={{ fontSize: 26, fontWeight: 700, color: GREEN }}>SEE YOUR DOCTOR</div>
          <div style={{ fontSize: 18, color: MUTED }}>Stop use immediately and consult</div>
        </div>
      </div>

      <div style={{ opacity: noteOpacity, textAlign: "center" }}>
        <div style={{ fontSize: 19, color: MUTED }}>Pain, vision changes, or worsening? → Emergency care</div>
      </div>
    </div>
  );
};

// ─── MAIN VIDEO ───────────────────────────────────────────────────────────────
const IkulVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Resolve current slide + slide-local frame
  let cumulative = 0;
  let slide = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < cumulative + SLIDE_FRAMES[i]) {
      slide = i;
      break;
    }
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
    <EyeScene sf={sf} dur={dur} />,
    <TriggersScene sf={sf} />,
    <ProductScene sf={sf} />,
    <IngredientsScene sf={sf} />,
    <MechanismScene sf={sf} />,
    <CoolingScene sf={sf} />,
    <ApplicationScene sf={sf} />,
    <DosageScene sf={sf} />,
    <PrecautionsScene sf={sf} />,
    <DoctorScene sf={sf} />,
  ];

  return (
    <div style={{
      width, height, background: BG, position: "relative", overflow: "hidden",
      fontFamily: "Geist, system-ui, -apple-system, sans-serif",
    }}>

      {/* ── LAYER 1: Subtle grid (z:0) ───────────────────────────────────────── */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.032, pointerEvents: "none", zIndex: 0 }}>
        {[...Array(22)].map((_, i) => (
          <div key={`v${i}`} style={{ position: "absolute", left: `${(i / 21) * 100}%`, width: 1, height: "100%", background: WHITE }} />
        ))}
        {[...Array(44)].map((_, i) => (
          <div key={`h${i}`} style={{ position: "absolute", top: `${(i / 43) * 100}%`, width: "100%", height: 1, background: WHITE }} />
        ))}
      </div>

      {/* ── LAYER 2: Generated visual — layout-specific (z:5) ────────────────── */}

      {/* CINEMATIC: Full-bleed visual, dark top/bottom gradients, scene floats over middle */}
      {layout === "CINEMATIC" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <VisualAsset path={assetPath} sf={sf} />
            {/* Top vignette — header and title legibility */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 340,
              background: "linear-gradient(rgba(5,10,26,0.85) 0%, rgba(5,10,26,0.4) 60%, transparent 100%)",
              pointerEvents: "none",
            }} />
            {/* Bottom vignette — subtitle legibility */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 420,
              background: "linear-gradient(transparent 0%, rgba(5,10,26,0.78) 50%, rgba(5,10,26,0.96) 100%)",
              pointerEvents: "none",
            }} />
            {/* Side vignettes */}
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse 75% 55% at 50% 50%, transparent 50%, rgba(5,10,26,0.45) 100%)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {/* HERO_TOP: Visual fills top 55%, elements fill bottom 45% */}
      {layout === "HERO_TOP" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "55%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            {/* Top gradient for header readability */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 300,
              background: "linear-gradient(rgba(5,10,26,0.78), transparent)",
              pointerEvents: "none",
            }} />
            {/* Bottom gradient: visual bleeds into dark elements zone */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0, height: 200,
              background: "linear-gradient(transparent, rgba(5,10,26,0.97))",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {/* SPLIT_VERTICAL: Visual fills left 60%, elements fill right 40% */}
      {layout === "SPLIT_VERTICAL" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, width: "60%", height: "100%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            {/* Right edge blends into dark panel */}
            <div style={{
              position: "absolute", top: 0, right: 0, width: 160, height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(5,10,26,0.96))",
              pointerEvents: "none",
            }} />
            {/* Top gradient for header */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 280,
              background: "linear-gradient(rgba(5,10,26,0.72), transparent)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {/* PRODUCT_HERO: Dim full-bleed visual as context layer, product animation overlaid */}
      {layout === "PRODUCT_HERO" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.38, overflow: "hidden" }}>
              <VisualAsset path={assetPath} sf={sf} />
            </div>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse at 50% 45%, rgba(5,10,26,0.38) 30%, rgba(5,10,26,0.88) 100%)",
              pointerEvents: "none",
            }} />
          </div>
        </Sequence>
      )}

      {/* ── LAYER 3: Ambient radial glow (z:6) ───────────────────────────────── */}
      <div style={{
        position: "absolute", top: -260, left: "50%", transform: "translateX(-50%)",
        width: 1000, height: 1000, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,180,216,0.06) 0%, transparent 65%)",
        pointerEvents: "none", zIndex: 6,
      }} />

      {/* ── LAYER 4: Header row (z:20) ────────────────────────────────────────── */}
      <div style={{
        position: "absolute", top: 50, left: 0, right: 0,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "0 44px", zIndex: 20,
      }}>
        <div style={{
          padding: "8px 20px", background: `${CYAN}1a`, border: `1px solid ${BORDER}`,
          borderRadius: 28, fontSize: 19, color: CYAN, letterSpacing: "0.12em", fontWeight: 700,
        }}>
          I-KUL · INTAS
        </div>
        <div style={{ fontSize: 20, color: MUTED }}>
          {slide + 1} <span style={{ color: `${CYAN}55` }}>/</span> {SLIDE_COUNT}
        </div>
      </div>

      {/* ── LAYER 5: Section title (z:20) ────────────────────────────────────── */}
      <div style={{
        position: "absolute", left: 0, right: 0,
        // HERO_TOP: title sits at the boundary between visual and elements zone
        top: layout === "HERO_TOP" ? "53%" : 128,
        textAlign: "center", zIndex: 20, opacity: titleOpacity,
        ...(layout === "HERO_TOP" && { transform: "translateY(-50%)" }),
      }}>
        <div style={{
          fontSize: 38, fontWeight: 800, color: CYAN,
          letterSpacing: "0.14em", textTransform: "uppercase",
        }}>
          {TITLES[slide]}
        </div>
        <div style={{
          width: 80, height: 3,
          background: `linear-gradient(90deg, transparent, ${CYAN}, transparent)`,
          margin: "12px auto 0",
        }} />
      </div>

      {/* ── LAYER 6: Scene content (z:10) ─────────────────────────────────────── */}

      {/* CINEMATIC: scene centered over the full-bleed visual */}
      {layout === "CINEMATIC" && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -46%)",
          width: 900, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* HERO_TOP: scene fills the bottom 45% zone, above the subtitle area */}
      {layout === "HERO_TOP" && (
        <div style={{
          position: "absolute",
          top: "57%",        // start just below the visual/title boundary
          bottom: "13%",     // leave room for subtitle (bottom 13% ≈ 250px)
          left: "50%", transform: "translateX(-50%)",
          width: 900, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* SPLIT_VERTICAL: scene fills the right 40% panel */}
      {layout === "SPLIT_VERTICAL" && (
        <div style={{
          position: "absolute",
          top: 0, left: "60%",
          width: "40%", height: "100%",
          zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "160px 18px 200px",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* PRODUCT_HERO: scene centered (same as CINEMATIC but visual is dim) */}
      {layout === "PRODUCT_HERO" && (
        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -48%)",
          width: 900, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {scenes[slide]}
        </div>
      )}

      {/* ── LAYER 7: Subtitle caption box (z:30) ─────────────────────────────── */}
      <div style={{
        position: "absolute", bottom: 76, left: 36, right: 36,
        opacity: subtitleOpacity, zIndex: 30,
      }}>
        <div style={{
          background: "rgba(5,10,26,0.9)", border: `1px solid ${BORDER}`,
          backdropFilter: "blur(16px)", padding: "26px 34px", borderRadius: 22,
        }}>
          <div style={{ fontSize: 32, color: WHITE, lineHeight: 1.45, textAlign: "center" }}>
            {SUBTITLES[slide]}
          </div>
        </div>
      </div>

      {/* ── LAYER 8: Progress bar (z:40) ─────────────────────────────────────── */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, height: 5,
        width: `${(frame / TOTAL_FRAMES) * 100}%`,
        background: `linear-gradient(90deg, ${CYAN}, ${SKY})`,
        zIndex: 40,
      }} />
    </div>
  );
};

// ─── REGISTRATION ─────────────────────────────────────────────────────────────
registerRoot(() => (
  <Composition
    id="IkulEducation"
    component={IkulVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
));
