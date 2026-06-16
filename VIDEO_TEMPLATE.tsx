/**
 * VIDEO_TEMPLATE.tsx — Canonical starting point for all Remotion videos
 * Copy this file, rename, and build your scenes inside.
 *
 * ═══════════════════════════════════════════════════════════════════
 * PIPELINE DESIGN RULES — READ BEFORE MODIFYING ANY VIDEO TSX
 * ═══════════════════════════════════════════════════════════════════
 *
 * 1. FONT SIZES  (1080×1920 canvas plays at ~0.36× on a phone screen)
 *    ─────────────────────────────────────────────────────────────────
 *    MINIMUM sizes for text a viewer must read:
 *      Supporting / metadata text:  24px  →  ~8.6pt on phone  (absolute floor)
 *      Body / description text:     28-30px →  ~10-11pt on phone
 *      Primary labels:              32-36px
 *      Section titles / headings:   44-52px
 *      Big numbers / hero values:   54-72px
 *
 *    NEVER use fontSize < 24 for readable text. Common mistake: 11, 13, 14px
 *    copied from web CSS — these appear as 4-5pt on video and are invisible.
 *
 * 2. MUTED COLOR
 *    ─────────────────────────────────────────────────────────────────
 *    Use rgba(255,255,255,0.78) or brighter. The temptation to use 0.5-0.6
 *    for "subtle" text makes it unreadable on most displays. 0.78 is the floor.
 *
 * 3. CINEMATIC GLASS PANEL — AUTO-HEIGHT PATTERN (critical)
 *    ─────────────────────────────────────────────────────────────────
 *    The glass panel behind CINEMATIC scene content MUST be auto-height
 *    (sized by its content), NOT fixed-height spanning the full screen.
 *
 *    ✅ CORRECT — two-level pattern:
 *       Outer div: defines the vertical zone (top + bottom), NO glass, uses
 *                  alignItems: "center" to vertically center its child.
 *       Inner div: the actual glass panel — width: "100%", height: auto (content-driven).
 *
 *       <div style={{ position: "absolute", top: CONTENT_TOP, bottom: CONTENT_BOTTOM,
 *                     left: 0, right: 0, zIndex: 10,
 *                     display: "flex", alignItems: "center", justifyContent: "center",
 *                     padding: "0 52px" }}>
 *         <div style={{ width: "100%", background: GLASS_BG,
 *                       backdropFilter: "blur(16px)", borderRadius: 30,
 *                       border: `1px solid ${GLASS_BORDER}`,
 *                       padding: "36px 32px",
 *                       display: "flex", flexDirection: "column", alignItems: "center" }}>
 *           {sceneContent}
 *         </div>
 *       </div>
 *
 *    ❌ WRONG — single div with fixed top + bottom + glass background:
 *       <div style={{ position: "absolute", top: 190, bottom: 208,   // ← makes a giant rectangle
 *                     left: 62, right: 62,
 *                     background: GLASS_BG, ... }}>
 *         {sceneContent}
 *       </div>
 *       Problem: the glass div fills the ENTIRE zone even when content is small,
 *       creating a huge dark rectangle that hides the generated visual background.
 *
 * 4. LAYOUT ZONES on 1080×1920 canvas
 *    ─────────────────────────────────────────────────────────────────
 *    [0   – 120]  Header bar (brand + audience + slide count)
 *    [120 – 220]  Title + underline
 *    [220 – 1724] CONTENT ZONE  ← glass panel (CINEMATIC) or scene (HERO_TOP)
 *    [1724– 1852] Subtitle caption box
 *    [1852– 1920] Progress bar
 *
 *    CINEMATIC: CONTENT_TOP = 220, CONTENT_BOTTOM = 196
 *    HERO_TOP:  image fills top 55% (0–1056px), content fills 57%–89% (1094–1708px)
 *
 * 5. VIDEO ASSETS IN SEQUENCES
 *    ─────────────────────────────────────────────────────────────────
 *    Always wrap OffthreadVideo in <Sequence from={slideStartFrame}>.
 *    Without this, Remotion seeks the video from global frame 0 on every slide,
 *    causing the wrong video frame to show on non-first slides.
 *
 * 6. BACKGROUND DIMMING
 *    ─────────────────────────────────────────────────────────────────
 *    CINEMATIC video backgrounds: opacity 0.52
 *    CINEMATIC image backgrounds: opacity 0.62
 *    PRODUCT_HERO backgrounds:    opacity 0.28
 *    Add vignettes (top gradient, bottom gradient, radial) to keep
 *    header and subtitle zones readable while the mid zone shows through.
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

// ─── TIMING & ASSETS — auto-patched by make_<prefix>.sh ───────────────────────
// Placeholder values — the make script overwrites these before rendering.
const SLIDE_FRAMES: number[] = [300, 300, 300];
const ASSET_PATHS: string[]  = [];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);
const SLIDE_COUNT  = SLIDE_FRAMES.length;
const FPS          = 30;

// Layout per slide — pick one: "CINEMATIC" | "HERO_TOP" | "PRODUCT_HERO"
const SLIDE_LAYOUTS = [
  "CINEMATIC",
  "HERO_TOP",
  "PRODUCT_HERO",
] as const;

const TITLES    = ["SLIDE ONE", "SLIDE TWO", "SLIDE THREE"];
const SUBTITLES = ["Narration line one.", "Narration line two.", "Narration line three."];

// ─── PALETTE ──────────────────────────────────────────────────────────────────
const BG          = "#030810";
const BLUE        = "#1a6bff";
const CYAN        = "#00c9ff";
const GOLD        = "#ffd700";
const GREEN       = "#00e676";
const WHITE       = "#ffffff";
// MUTED: never below 0.78 — dimmer kills legibility on video
const MUTED       = "rgba(255,255,255,0.78)";
const CARD_BG     = "rgba(26,107,255,0.09)";
const BORDER      = "rgba(0,201,255,0.25)";
const GOLD_BORDER = "rgba(255,215,0,0.28)";
const GLASS_BG    = "rgba(3,8,16,0.72)";
const GLASS_BORDER = "rgba(0,201,255,0.14)";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const fadeInOut = (sf: number, dur: number, inF = 18, outF = 18) =>
  interpolate(sf, [0, inF], [0, 1], clamp) * interpolate(sf, [dur - outF, dur], [1, 0], clamp);

// ─── VISUAL ASSET ─────────────────────────────────────────────────────────────
const VisualAsset: React.FC<{ path: string; sf: number }> = ({ path, sf }) => {
  if (!path) return null;
  const opacity = interpolate(sf, [0, 24], [0, 1], clamp);
  const s: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", opacity };
  return path.endsWith(".mp4")
    ? <OffthreadVideo src={staticFile(path)} style={s} muted />
    : <Img src={staticFile(path)} style={s} />;
};

// ─── SCENE PLACEHOLDER — replace with your actual scene components ─────────────
const PlaceholderScene: React.FC<{ sf: number; slide: number }> = ({ slide }) => (
  <div style={{ textAlign: "center", color: WHITE, fontSize: 36 }}>
    Scene {slide + 1} content here
  </div>
);

// ─── MAIN VIDEO ───────────────────────────────────────────────────────────────
const VideoTemplate: React.FC = () => {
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

  // Build your scene array — one element per slide
  const scenes = SLIDE_FRAMES.map((_, i) => <PlaceholderScene key={i} sf={sf} slide={i} />);

  return (
    <div style={{ width, height, background: BG, position: "relative", overflow: "hidden",
      fontFamily: "Geist, system-ui, -apple-system, sans-serif" }}>

      {/* ── VISUAL LAYER (z:5) ──────────────────────────────────────────────── */}

      {/* CINEMATIC: full-bleed dimmed visual. Vignettes protect header + subtitle. */}
      {layout === "CINEMATIC" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: isVideo ? 0.52 : 0.62, overflow: "hidden" }}>
              <VisualAsset path={assetPath} sf={sf} />
            </div>
            {/* top vignette — header legibility */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 340, background: "linear-gradient(rgba(3,8,16,0.92) 0%, rgba(3,8,16,0.48) 55%, transparent 100%)", pointerEvents: "none" }} />
            {/* bottom vignette — subtitle legibility */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 400, background: "linear-gradient(transparent 0%, rgba(3,8,16,0.85) 55%, rgba(3,8,16,0.97) 100%)", pointerEvents: "none" }} />
            {/* radial side vignette */}
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 78% 60% at 50% 50%, transparent 45%, rgba(3,8,16,0.50) 100%)", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* HERO_TOP: image fills top 55% only. Clear boundary between visual and content. */}
      {layout === "HERO_TOP" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "55%", zIndex: 5, overflow: "hidden" }}>
            <VisualAsset path={assetPath} sf={sf} />
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 300, background: "linear-gradient(rgba(3,8,16,0.82), transparent)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 220, background: "linear-gradient(transparent, rgba(3,8,16,0.98))", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* PRODUCT_HERO: very dim full-bleed, product/animation is the hero */}
      {layout === "PRODUCT_HERO" && assetPath && (
        <Sequence from={cumulative} durationInFrames={dur}>
          <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.28, overflow: "hidden" }}>
              <VisualAsset path={assetPath} sf={sf} />
            </div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(3,8,16,0.38) 25%, rgba(3,8,16,0.92) 100%)", pointerEvents: "none" }} />
          </div>
        </Sequence>
      )}

      {/* header (z:20) */}
      <div style={{ position: "absolute", top: 48, left: 0, right: 0, zIndex: 20, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 42px" }}>
        <div style={{ padding: "9px 22px", background: "rgba(255,215,0,0.08)", border: `1px solid ${GOLD_BORDER}`, borderRadius: 30, fontSize: 22, color: GOLD, fontWeight: 700 }}>BRAND · COMPANY</div>
        <div style={{ padding: "8px 18px", background: "rgba(3,8,16,0.70)", border: `1px solid ${BORDER}`, borderRadius: 24, fontSize: 20, color: MUTED }}>Audience</div>
        <div style={{ fontSize: 22, color: MUTED }}>{slide + 1} / {SLIDE_COUNT}</div>
      </div>

      {/* title (z:20) */}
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
          CINEMATIC: outer div = vertical zone. inner div = auto-height glass panel.
          See rule #3 at top of file for why this two-level pattern is mandatory.
      */}
      {layout === "CINEMATIC" && (
        <div style={{
          position: "absolute",
          top: 220, bottom: 196,   // vertical zone bounds — NOT the glass panel
          left: 0, right: 0, zIndex: 10,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "0 52px",
        }}>
          {/* Glass panel — auto-height, wraps content tightly */}
          <div style={{
            width: "100%",
            background: GLASS_BG,
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderRadius: 30,
            border: `1px solid ${GLASS_BORDER}`,
            padding: "36px 32px",
            display: "flex", flexDirection: "column", alignItems: "center",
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
          display: "flex", alignItems: "center", justifyContent: "center",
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
    id="VideoTemplate"
    component={VideoTemplate}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
));
