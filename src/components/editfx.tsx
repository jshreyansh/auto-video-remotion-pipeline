/**
 * EditFX — fast-cut "social media editor" components for the Cinematic
 * brand system (flat #ff4000 / white / black, zero gradients, violent
 * timing instead of soft shading — see design brief for Pocket v2).
 * Built from a creative brief: StampFlash/RedactedReveal/TallyBoard carry
 * most of the weight; the rest are situational (acquisitions, feeds,
 * notifications, typed prompts).
 */

import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, interpolate, random } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// 1-2 frame ±px shake, active only briefly after `delay`.
const shakeOffset = (frame: number, delay: number, frames = 2, amount = 3) => {
  const t = frame - delay;
  if (t < 0 || t >= frames) return 0;
  return t % 2 === 0 ? amount : -amount;
};

// ─── 1. StampFlash — full-bleed flash-frame stamp ──────────────────────

export const StampFlash: React.FC<{
  text: string;
  kicker?: string;
  invert?: boolean;
  delay?: number;
  durationInFrames?: number;
  /** "full" = opaque full-bleed takeover (reserve for true section dividers —
   * it occludes whatever else is on screen, captions included). "chip" =
   * compact pill that composites on top of the ongoing visual/caption
   * instead of replacing it, like a lower-third graphic a real editor would
   * cut in. Default "full" preserves old call sites. */
  mode?: "full" | "chip";
  theme?: Partial<Theme>;
}> = ({ text, kicker, invert = false, delay = 0, durationInFrames = 18, mode = "full", theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 3);
  const scale = interpolate(entrance, [0, 1], [1.15, 1]);
  const shake = shakeOffset(frame, delay + 3, 2, 2);
  const visible = frame >= delay && frame < delay + durationInFrames;
  if (!visible) return null;
  const bg = invert ? t.text : t.primary;
  const fg = invert ? t.primary : "#000000";

  if (mode === "chip") {
    return (
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 300,
          transform: `translate(-50%, -50%) scale(${scale}) translateX(${shake}px)`,
          opacity: entrance,
          background: bg,
          borderRadius: 10,
          padding: "14px 30px",
          maxWidth: 940,
          boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
        }}
      >
        {kicker && (
          <div style={{ textAlign: "center", color: fg, opacity: 0.7, fontFamily: t.font, fontWeight: 700, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
            {kicker}
          </div>
        )}
        <div style={{ color: fg, fontFamily: t.font, fontWeight: 900, fontSize: 48, textAlign: "center", lineHeight: 1.05, whiteSpace: "nowrap" }}>
          {text}
        </div>
      </div>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: `scale(${scale}) translateX(${shake}px)` }}>
        {kicker && (
          <div style={{ textAlign: "center", color: fg, opacity: 0.7, fontFamily: t.font, fontWeight: 700, fontSize: 22, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
            {kicker}
          </div>
        )}
        <div style={{ color: fg, fontFamily: t.font, fontWeight: 900, fontSize: 88, textAlign: "center", lineHeight: 1.05, maxWidth: 900 }}>
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 2. RedactedReveal — black bars slide on/off text ──────────────────

export const RedactedReveal: React.FC<{
  text: string;
  mode?: "censor" | "declassify";
  position: Point;
  fontSize?: number;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ text, mode = "declassify", position, fontSize = 44, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const words = text.split(" ");

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", maxWidth: 900 }}>
      {words.map((word, i) => {
        const wordDelay = delay + i * 2;
        const p = linear(frame, wordDelay, 3);
        // censor: bar grows to cover (0 -> 1 covered); declassify: bar shrinks away (1 -> 0 covered)
        const covered = mode === "censor" ? p : 1 - p;
        return (
          <div key={i} style={{ position: "relative", overflow: "hidden" }}>
            <span style={{ display: "inline-block", fontFamily: t.font, fontWeight: 800, fontSize, color: t.text, visibility: mode === "censor" && covered > 0.5 ? "hidden" : "visible" }}>
              {word}
            </span>
            {/* Solid black alone is nearly invisible against this pipeline's
                near-black backgrounds (#0a0a0a-#1A1A1A) - caught in review
                on a real render where the bars read as empty space, not a
                deliberate redaction mark. A visible border + inset highlight
                + top accent line keeps it legible regardless of what's
                behind it. */}
            <div
              style={{
                position: "absolute",
                top: -4,
                bottom: -4,
                right: 0,
                width: `${covered * 100}%`,
                background: "#000000",
                border: "1px solid rgba(255,255,255,0.18)",
                boxShadow: `inset 0 1px 1px rgba(255,255,255,0.1), 0 4px 12px rgba(0,0,0,0.5)`,
              }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: t.primary, opacity: 0.7 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── 3. TallyBoard — N concepts as an icon grid, filling in one at a time ─
// Redesigned from a single row of bare text chips (which just repeated
// words already on screen in the caption, carrying no visual meaning of
// its own) into a real icon grid: each slot gets a symbol for the concept
// plus a one-line definition, so the visual explains the jargon instead of
// leaning entirely on the voiceover to do it. Caller passes the icon
// (e.g. a lucide-react element) — TallyBoard stays icon-library-agnostic.

export interface TallySlot {
  label: string;
  delay: number;
  /** Optional so existing call sites without icons keep compiling — always pass one for new usage, that's the whole point of this redesign. */
  icon?: React.ReactNode;
  /** One-line definition of the jargon — this is the whole point of the redesign. */
  definition?: string;
  emphasize?: boolean;
}

export const TallyBoard: React.FC<{
  slots: TallySlot[];
  position: Point;
  cols?: number;
  cellWidth?: number;
  cellHeight?: number;
  theme?: Partial<Theme>;
}> = ({ slots, position, cols = 2, cellWidth = 320, cellHeight = 210, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${cellWidth}px)`,
        gap: 20,
      }}
    >
      {slots.map((slot, i) => {
        const filled = frame >= slot.delay;
        const shake = slot.emphasize ? shakeOffset(frame, slot.delay, 2, 3) : 0;
        const scale = interpolate(linear(frame, slot.delay, 3), [0, 1], [0.85, 1]);
        const defOpacity = linear(frame, slot.delay + 8, 10);
        return (
          <div
            key={slot.label}
            style={{
              width: cellWidth,
              height: cellHeight,
              boxSizing: "border-box",
              padding: "22px 20px",
              borderRadius: 16,
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              transform: `scale(${filled ? scale : 0.9}) translateX(${shake}px)`,
              background: filled ? (slot.emphasize ? `${t.primary}1a` : t.glassBg) : "transparent",
              border: `2px solid ${filled ? (slot.emphasize ? t.primary : t.glassBorder) : t.glassBorder}`,
              opacity: filled ? 1 : 0.4,
            }}
          >
            <div style={{ color: slot.emphasize ? t.primary : t.text, display: "flex" }}>{slot.icon}</div>
            <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 22, color: filled ? t.text : t.muted }}>
              {slot.label}
            </div>
            {slot.definition && filled && (
              <div style={{ fontFamily: t.font, fontWeight: 500, fontSize: 14, color: t.muted, lineHeight: 1.3, opacity: defOpacity }}>
                {slot.definition}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─── 4. DateStamp — rotated rubber-stamp slam ──────────────────────────

export const DateStamp: React.FC<{
  text: string;
  position: Point;
  rotation?: number;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ text, position, rotation = -4, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 3);
  const scale = interpolate(entrance, [0, 1], [1.3, 1]);
  const shake = shakeOffset(frame, delay + 3, 2, 3);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale}) translateX(${shake}px)`,
        opacity: entrance,
        border: `3px solid ${t.primary}`,
        borderRadius: 6,
        padding: "10px 22px",
        color: t.primary,
        fontFamily: t.font,
        fontWeight: 800,
        fontSize: 26,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// ─── 4b. SealStamp — circular government-seal slam, optional flag ─────
// DateStamp's rubber-stamp physicality (oversized-to-normal slam + a
// brief shake), reshaped as a circular seal with a dashed inner ring
// and an optional flag-image badge — for "this got officially stamped
// by an authority" beats (bans, export-control orders) rather than
// DateStamp's plain date/label rectangle.

export const SealStamp: React.FC<{
  text: string;
  subtext?: string;
  flagSrc?: string;
  size?: number;
  position: Point;
  rotation?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ text, subtext, flagSrc, size = 220, position, rotation = -8, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 4);
  const scale = interpolate(entrance, [0, 1], [2.2, 1]);
  const shake = shakeOffset(frame, delay + 4, 3, 4);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale}) translateX(${shake}px)`,
        opacity: entrance,
      }}
    >
      <svg width={size} height={size} style={{ position: "absolute", inset: 0 }}>
        <circle cx={size / 2} cy={size / 2} r={size / 2 - 6} fill="none" stroke={resolvedColor} strokeWidth={5} />
        <circle cx={size / 2} cy={size / 2} r={size / 2 - 17} fill="none" stroke={resolvedColor} strokeWidth={1.5} strokeDasharray="3 5" opacity={0.6} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, padding: size * 0.16 }}>
        {flagSrc && (
          <Img
            src={flagSrc}
            style={{ width: size * 0.24, height: size * 0.16, objectFit: "cover", border: `1px solid ${resolvedColor}`, borderRadius: 2, marginBottom: 2 }}
          />
        )}
        <div style={{ color: resolvedColor, fontFamily: t.font, fontWeight: 900, fontSize: size * 0.145, letterSpacing: "0.04em", textAlign: "center", lineHeight: 1.05, textTransform: "uppercase" }}>
          {text}
        </div>
        {subtext && (
          <div style={{ color: resolvedColor, fontFamily: t.mono, fontSize: size * 0.055, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.8 }}>
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── 5. PromptToGame — typed prompt collapses into a game tile ─────────

export const PromptToGame: React.FC<{
  prompt: string;
  position: Point;
  typeDelay?: number;
  collapseDelay?: number;
  theme?: Partial<Theme>;
}> = ({ prompt, position, typeDelay = 0, collapseDelay = 40, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const typedChars = Math.max(0, Math.min(prompt.length, Math.floor((frame - typeDelay) / 1.5)));
  const collapsed = frame >= collapseDelay;
  const collapseP = linear(frame, collapseDelay, 6);
  const tileP = linear(frame, collapseDelay, 6);
  const tileScale = interpolate(tileP, [0, 0.6, 1], [0, 1.12, 1]);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      {!collapsed && (
        <div style={{ background: "#ffffff", borderRadius: 100, padding: "18px 28px", minWidth: 460, display: "flex", alignItems: "center", opacity: 1 - collapseP }}>
          <span style={{ fontFamily: t.font, fontWeight: 600, fontSize: 22, color: "#000" }}>
            {prompt.slice(0, typedChars)}
          </span>
          <span style={{ display: "inline-block", width: 3, height: 24, background: "#000", marginLeft: 4, opacity: Math.floor(frame / 8) % 2 }} />
        </div>
      )}
      {collapsed && (
        <div
          style={{
            width: 200,
            height: 260,
            borderRadius: 18,
            background: t.primary,
            transform: `scale(${tileScale})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#000",
            fontFamily: t.font,
            fontWeight: 800,
            fontSize: 20,
            textAlign: "center",
          }}
        >
          ▶ GIZMO
        </div>
      )}
    </div>
  );
};

// ─── 6. PhoneFeedMock — flat phone frame, scrolling tiles ──────────────

export const PhoneFeedMock: React.FC<{
  tiles: string[];
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ tiles, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 8);
  const rel = Math.max(0, frame - delay);
  const scrollY = -((rel * 2.2) % (tiles.length * 160));

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: entrance }}>
      <div style={{ width: 260, height: 460, borderRadius: 32, border: `4px solid ${t.text}`, overflow: "hidden", position: "relative", background: "#000" }}>
        <div style={{ position: "absolute", top: scrollY + 20, left: 0, right: 0, display: "flex", flexDirection: "column", gap: 12, padding: "0 14px" }}>
          {[...tiles, ...tiles].map((label, i) => (
            <div key={i} style={{ height: 140, borderRadius: 14, background: i % 2 === 0 ? t.primary : "#fff", display: "flex", alignItems: "center", justifyContent: "center", color: "#000", fontFamily: t.font, fontWeight: 700, fontSize: 18 }}>
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── 7. AcquisitionSlam — two logos collide, one tucks behind other ────

export const AcquisitionSlam: React.FC<{
  leftSrc: string;
  rightSrc: string;
  caption?: string;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ leftSrc, rightSrc, caption, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = linear(frame, delay, 8);
  const collided = frame >= delay + 8;
  const leftX = interpolate(p, [0, 1], [-160, collided ? -18 : 0]);
  const rightX = interpolate(p, [0, 1], [160, collided ? 18 : 0]);
  const shake = shakeOffset(frame, delay + 8, 2, 4);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      <div style={{ position: "relative", width: 200, height: 120, transform: `translateX(${shake}px)` }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${leftX}px), -50%) scale(${collided ? 0.92 : 1})`, width: 96, height: 96, borderRadius: 20, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", opacity: p, zIndex: collided ? 1 : 2 }}>
          <Img src={leftSrc} style={{ width: 64, height: 64, objectFit: "contain" }} />
        </div>
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: `translate(calc(-50% + ${rightX}px), -50%)`, width: 96, height: 96, borderRadius: 20, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", opacity: p, zIndex: 2, boxShadow: collided ? "0 8px 24px rgba(0,0,0,0.5)" : "none" }}>
          <Img src={rightSrc} style={{ width: 64, height: 64, objectFit: "contain" }} />
        </div>
      </div>
      {caption && (
        <div style={{ textAlign: "center", marginTop: 16, color: t.text, fontFamily: t.font, fontWeight: 600, fontSize: 18, opacity: linear(frame, delay + 10, 6) }}>
          {caption}
        </div>
      )}
    </div>
  );
};

// ─── 8. NotificationPop — push-notification card drop-in/out ──────────

export const NotificationPop: React.FC<{
  title: string;
  body: string;
  position: Point;
  delay?: number;
  holdFrames?: number;
  theme?: Partial<Theme>;
}> = ({ title, body, position, delay = 0, holdFrames = 40, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const inP = linear(frame, delay, 6);
  const outP = linear(frame, delay + holdFrames, 6);
  const y = interpolate(inP, [0, 1], [-140, 0]) + interpolate(outP, [0, 1], [0, -140]);
  const bounce = frame >= delay && frame < delay + 9 ? Math.sin((frame - delay) * 1.4) * (9 - (frame - delay)) * 0.6 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) translateY(${y + bounce}px)`,
        width: 460,
        background: "#fff",
        borderRadius: 16,
        padding: "16px 20px",
        display: "flex",
        gap: 14,
        alignItems: "center",
        boxShadow: "0 12px 32px rgba(0,0,0,0.4)",
      }}
    >
      <div style={{ width: 40, height: 40, borderRadius: 10, background: t.primary, flexShrink: 0 }} />
      <div>
        <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 17, color: "#000" }}>{title}</div>
        <div style={{ fontFamily: t.font, fontWeight: 500, fontSize: 14, color: "#333" }}>{body}</div>
      </div>
    </div>
  );
};

// ─── 9. TypeWriter — typed text with realistic typo simulation ─────────
// Adapted from av/remotion-bits' TypeWriter (MIT), simplified: multi-string
// sequencing + deterministic per-character error simulation (a genuine
// upgrade over PromptToGame's plain linear reveal for beats that want a
// "someone is really typing this" feel), dropping their easing-curve and
// variable-speed-array options this pipeline hasn't needed yet.

interface TypeEvent {
  atFrame: number;
  display: string;
}

const buildTypeTimeline = (
  strings: string[],
  typeSpeed: number,
  deleteSpeed: number,
  pauseAfterType: number,
  pauseAfterDelete: number,
  errorRate: number,
  errorCorrectDelay: number,
  seed: string,
): TypeEvent[] => {
  const events: TypeEvent[] = [{ atFrame: 0, display: "" }];
  let f = 0;
  const WRONG_CHARS = "qwertyuiopasdfghjklzxcvbnm";

  strings.forEach((str, stringIndex) => {
    let shown = "";
    for (let i = 0; i < str.length; i++) {
      const willError = errorRate > 0 && random(`${seed}-err-${stringIndex}-${i}`) < errorRate;
      if (willError) {
        const wrongChar = WRONG_CHARS[Math.floor(random(`${seed}-wrong-${stringIndex}-${i}`) * WRONG_CHARS.length)];
        f += typeSpeed;
        events.push({ atFrame: f, display: shown + wrongChar });
        f += errorCorrectDelay;
        events.push({ atFrame: f, display: shown + wrongChar });
        f += deleteSpeed;
        events.push({ atFrame: f, display: shown });
      }
      shown += str[i];
      f += typeSpeed;
      events.push({ atFrame: f, display: shown });
    }
    f += pauseAfterType;
    events.push({ atFrame: f, display: shown });
    if (stringIndex < strings.length - 1) {
      for (let i = shown.length; i >= 0; i--) {
        f += deleteSpeed;
        events.push({ atFrame: f, display: shown.slice(0, i) });
      }
      f += pauseAfterDelete;
      events.push({ atFrame: f, display: "" });
    }
  });
  return events;
};

export const TypeWriter: React.FC<{
  text: string | string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseAfterType?: number;
  pauseAfterDelete?: number;
  /** 0-1 probability of a simulated typo per character, corrected after errorCorrectDelay frames. */
  errorRate?: number;
  errorCorrectDelay?: number;
  seed?: string;
  cursor?: boolean;
  blinkSpeed?: number;
  delay?: number;
  position: Point;
  fontSize?: number;
  theme?: Partial<Theme>;
}> = ({
  text,
  typeSpeed = 3,
  deleteSpeed = 2,
  pauseAfterType = 30,
  pauseAfterDelete = 15,
  errorRate = 0,
  errorCorrectDelay = 5,
  seed = "typewriter",
  cursor = true,
  blinkSpeed = 30,
  delay = 0,
  position,
  fontSize = 22,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const strings = Array.isArray(text) ? text : [text];
  const timeline = React.useMemo(
    () => buildTypeTimeline(strings, typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete, errorRate, errorCorrectDelay, seed),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [strings.join(" "), typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete, errorRate, errorCorrectDelay, seed],
  );

  const relFrame = frame - delay;
  let display = "";
  for (const event of timeline) {
    if (event.atFrame > relFrame) break;
    display = event.display;
  }

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      <span style={{ fontFamily: t.mono, fontSize, color: t.text }}>{display}</span>
      {cursor && relFrame >= 0 && (
        <span
          style={{
            display: "inline-block",
            width: fontSize * 0.5,
            height: fontSize * 0.9,
            marginLeft: 2,
            background: t.primary,
            opacity: Math.floor(relFrame / blinkSpeed) % 2 === 0 ? 1 : 0,
            verticalAlign: "middle",
          }}
        />
      )}
    </div>
  );
};
