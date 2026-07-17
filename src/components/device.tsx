/**
 * Device kit — real-hardware phone framing for app/mobile beats.
 *
 * Built around a real iPhone 16 Pro frame PNG (Apple Design Resources,
 * public/device-frames/iphone-16-pro-titanium.png) with a genuinely
 * transparent screen cutout: content renders BEHIND the frame image, so
 * the opaque bezel + Dynamic Island mask it automatically - rounded
 * corners, island occlusion, everything, for free, pixel-accurate.
 *
 * Screen rect measured off the actual alpha channel (scripts kept in the
 * session log): left 3.97%, top 1.62%, width 92.06%, height 96.75% of the
 * frame. Don't re-eyeball these.
 *
 * Children render in a stable 740px-wide design space (DEVICE_DESIGN_W)
 * regardless of the rendered frame size - UI px values in PhoneFeed etc.
 * stay valid at any scale.
 */

import React from "react";
import { Img, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Point, Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const FRAME_SRC = "device-frames/iphone-16-pro-titanium.png";
const FRAME_AR = 3930 / 8130; // width / height
// Strict interior rect of the transparent screen cutout, measured from the
// alpha channel. The cutout's corners are HEAVILY rounded (~550px at full
// res = 15.2% of screen width, fitted against the alpha curve) and the
// metal rails are anti-aliased/semi-transparent - so content must be
// corner-rounded to match and inset slightly, or it pokes through the
// transparent corners and tints the rails (caught in real render review).
const SCREEN = { left: 0.0399, top: 0.0162, width: 0.9201, height: 0.9675 };
const SCREEN_RADIUS_FRAC = 0.152; // of screen width
const SCREEN_INSET_FRAC = 0.006; // of screen width, keeps content off the AA rail pixels
export const DEVICE_DESIGN_W = 740;

const smooth = (t: number) => t * t * (3 - 2 * t);

// ─── DeviceFrame — anything, on a real iPhone ───────────────────────────

export const DeviceFrame: React.FC<{
  width?: number;
  position: Point;
  delay?: number;
  /** subtle rise+settle entrance; "none" for hard presence */
  entrance?: "rise" | "none";
  children?: React.ReactNode;
}> = ({ width = 640, position, delay = 0, entrance = "rise", children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const height = width / FRAME_AR;

  const p = entrance === "none" ? 1 : spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 90 } });
  const rise = interpolate(p, [0, 1], [46, 0], { extrapolateLeft: "clamp" });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });

  const inset = width * SCREEN.width * SCREEN_INSET_FRAC;
  const sw = width * SCREEN.width - inset * 2;
  const sh = height * SCREEN.height - inset * 2;
  const scale = sw / DEVICE_DESIGN_W;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) translateY(${rise}px)`,
        opacity,
        width,
        height,
        filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))",
      }}
    >
      {/* screen content - BEHIND the frame, corner-rounded to the cutout */}
      <div
        style={{
          position: "absolute",
          left: width * SCREEN.left + inset,
          top: height * SCREEN.top + inset,
          width: sw,
          height: sh,
          overflow: "hidden",
          background: "#000",
          borderRadius: sw * SCREEN_RADIUS_FRAC,
        }}
      >
        <div style={{ width: DEVICE_DESIGN_W, height: sh / scale, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          {children}
        </div>
      </div>
      <Img src={staticFile(FRAME_SRC)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
};

// ─── iOS chrome bits (design-space px, used by PhoneFeed) ───────────────

const StatusBar: React.FC<{ color?: string }> = ({ color = "#fff" }) => (
  <div style={{ height: 92, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 46px 0" }}>
    <span style={{ fontFamily: "-apple-system, 'Libre Franklin', sans-serif", fontWeight: 700, fontSize: 30, color }}>9:41</span>
    <svg width={124} height={26} viewBox="0 0 124 26" fill={color}>
      {/* signal */}
      <rect x={0} y={14} width={5} height={8} rx={1.5} /><rect x={9} y={10} width={5} height={12} rx={1.5} /><rect x={18} y={6} width={5} height={16} rx={1.5} /><rect x={27} y={2} width={5} height={20} rx={1.5} />
      {/* wifi */}
      <path d="M53 8 a18 18 0 0 1 24 0 l-3.4 3.6 a13 13 0 0 0 -17.2 0 z" /><path d="M58 14.5 a10 10 0 0 1 14 0 l-3.4 3.6 a5.4 5.4 0 0 0 -7.2 0 z" /><circle cx={65} cy={22} r={2.6} />
      {/* battery */}
      <rect x={92} y={4} width={26} height={16} rx={5} fill="none" stroke={color} strokeWidth={2} /><rect x={95} y={7} width={16} height={10} rx={2.5} /><rect x={120} y={9} width={3} height={6} rx={1.5} />
    </svg>
  </div>
);

const HeartIcon: React.FC<{ filled: boolean; size?: number; color: string }> = ({ filled, size = 40, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={filled ? color : "#fff"} strokeWidth={2}>
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CommentIcon: React.FC<{ size?: number }> = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.5-.7L3 21l1.8-5.4a8.4 8.4 0 1 1 16.2-4z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShareIcon: React.FC<{ size?: number }> = ({ size = 38 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2}>
    <line x1={22} y1={2} x2={11} y2={13} /><path d="M22 2 15 22l-4-9-9-4z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── PhoneFeed — a scrolling social feed of REAL content ────────────────

export interface FeedPost {
  author: string;
  handle?: string;
  avatarSrc: string;
  mediaSrc: string;
  /** media width/height ratio inside the 740px column; default 4/5 */
  mediaAspect?: number;
  likes: number;
  /** second at which the heart pops + count increments */
  likeAt?: number;
}

export const PhoneFeed: React.FC<{
  posts: FeedPost[];
  /** timeline of which post is in view */
  scrollAt?: { atSeconds: number; post: number }[];
  appName?: string;
  theme?: Partial<Theme>;
}> = ({ posts, scrollAt = [], appName = "For You", theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const HEADER_H = 92 + 86; // status bar + app header
  const STORY_H = 158;
  const postHeights = posts.map((p) => 96 + DEVICE_DESIGN_W / (p.mediaAspect ?? 0.8) + 104 + 20);
  const postOffsets = posts.map((_, i) => postHeights.slice(0, i).reduce((a, b) => a + b, 0));

  // scroll position: smoothstep between declared stops
  const stops = [{ atSeconds: 0, post: 0 }, ...scrollAt].sort((a, b) => a.atSeconds - b.atSeconds);
  let scrollY = postOffsets[stops[0].post];
  for (let i = 0; i < stops.length; i++) {
    const cur = stops[i];
    const nxt = stops[i + 1];
    if (!nxt || frame < nxt.atSeconds * fps) {
      if (i === 0) { scrollY = postOffsets[cur.post]; break; }
      const prev = stops[i - 1];
      const t0 = cur.atSeconds * fps;
      const dur = 16;
      const k = smooth(Math.min(1, Math.max(0, (frame - t0) / dur)));
      scrollY = postOffsets[prev.post] + (postOffsets[cur.post] - postOffsets[prev.post]) * k;
      break;
    }
  }

  return (
    <div style={{ width: DEVICE_DESIGN_W, background: "#050505", fontFamily: t.font, position: "relative", minHeight: 1600 }}>
      <div style={{ position: "sticky" }}>
        <StatusBar />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 30px 14px" }}>
          <span style={{ fontWeight: 900, fontSize: 40, color: "#fff", letterSpacing: "-0.02em" }}>{appName}</span>
          <HeartIcon filled={false} size={44} color={t.primary} />
        </div>
        {/* story rail */}
        <div style={{ display: "flex", gap: 22, padding: "4px 30px 20px" }}>
          {posts.slice(0, 5).map((p, i) => (
            <div key={i} style={{ width: 104, height: 104, borderRadius: "50%", padding: 4, border: `3px solid ${i === 0 ? t.primary : "rgba(255,255,255,0.22)"}` }}>
              <Img src={p.avatarSrc} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>

      {/* scrolling post column */}
      <div style={{ transform: `translateY(${-scrollY}px)` }}>
        {posts.map((p, i) => {
          const liked = p.likeAt !== undefined && frame >= p.likeAt * fps;
          const likePop = p.likeAt !== undefined ? Math.max(0, 1 - (frame - p.likeAt * fps) / 9) : 0;
          const mediaH = DEVICE_DESIGN_W / (p.mediaAspect ?? 0.8);
          return (
            <div key={i} style={{ paddingBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 30px" }}>
                <Img src={p.avatarSrc} style={{ width: 62, height: 62, borderRadius: "50%", objectFit: "cover" }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 26, color: "#fff", lineHeight: 1.15 }}>{p.author}</div>
                  {p.handle && <div style={{ fontWeight: 500, fontSize: 21, color: "rgba(255,255,255,0.5)" }}>{p.handle}</div>}
                </div>
              </div>
              <Img src={p.mediaSrc} style={{ width: DEVICE_DESIGN_W, height: mediaH, objectFit: "cover", display: "block", background: "#111" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 30px 6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, transform: `scale(${1 + likePop * 0.35})` }}>
                  <HeartIcon filled={liked} color={t.primary} />
                  <span style={{ fontWeight: 800, fontSize: 26, color: "#fff", fontVariantNumeric: "tabular-nums" }}>
                    {(p.likes + (liked ? 1 : 0)).toLocaleString("en-US")}
                  </span>
                </div>
                <CommentIcon />
                <ShareIcon />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── AppScreenScroll — scroll any tall real screenshot on the phone ─────

export const AppScreenScroll: React.FC<{
  src: string;
  naturalWidth: number;
  naturalHeight: number;
  /** scroll stops: source-image y at given seconds; eased between stops */
  scroll: { atSeconds: number; y: number }[];
}> = ({ src, naturalWidth, naturalHeight, scroll }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stops = [...scroll].sort((a, b) => a.atSeconds - b.atSeconds);

  let y = stops[0]?.y ?? 0;
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1];
    const b = stops[i];
    const f0 = a.atSeconds * fps;
    const f1 = b.atSeconds * fps;
    if (frame >= f1) { y = b.y; continue; }
    if (frame > f0) {
      y = a.y + (b.y - a.y) * smooth((frame - f0) / Math.max(1, f1 - f0));
    }
    break;
  }

  // translateY in % of the image's own height -> no pixel math needed
  const pct = (y / naturalHeight) * 100;
  const displayH = (naturalHeight / naturalWidth) * DEVICE_DESIGN_W;

  return (
    <div style={{ width: DEVICE_DESIGN_W, overflow: "hidden", position: "relative" }}>
      <Img src={src} style={{ width: DEVICE_DESIGN_W, height: displayH, display: "block", transform: `translateY(-${pct}%)` }} />
    </div>
  );
};
