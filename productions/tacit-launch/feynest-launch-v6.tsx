/**
 * Feynest Launch Film v6 — "Good Work Happens on a Desk" (Rev 6 · Famous Voices Throughout)
 *
 * Non-destructive standalone composition alongside tacit-launch.tsx.
 * Reuses existing public/launch/ assets + newly sourced & leveled clips in public/launch/clips-v6/.
 * Real Feynest dev app captures drop into public/launch/takes-v6/ and activate via v6-config.json.
 * VO WAV tracks drop into public/launch/vo-v6/ and activate via v6-config.json.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Img,
  Html5Video,
  Sequence,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import CFG from "./v6-config.json";

const FPS = 24;
const W = 1920;
const H = 1080;
const s = (sec: number) => Math.round(sec * FPS);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeInOut = Easing.bezier(0.42, 0, 0.2, 1);
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

const FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", "Helvetica Neue", sans-serif';
const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = '"SF Mono", ui-monospace, Menlo, monospace';

const PAL = {
  paper: "#F6F3EC",
  paperSoft: "#EFECE3",
  ink: "#161513",
  ink2: "#555049",
  dark: "#121316",
  darkCard: "#1B1D22",
  borderDark: "rgba(255,255,255,0.12)",
  borderLight: "#DDD7CA",
  accent: "#D95D39",
  accentGlow: "rgba(217, 93, 57, 0.35)",
  green: "#4ADE80",
  purple: "#C084FC",
};

// ---- Official Feynest Split-Square Mark (matches icon.icns) ----
const FeynestMark: React.FC<{ size?: number; darkBg?: boolean }> = ({ size = 64, darkBg = false }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect
      x="2"
      y="2"
      width="96"
      height="96"
      rx="22"
      fill={darkBg ? "#1F2024" : "#181715"}
      stroke={darkBg ? "rgba(255,255,255,0.14)" : "none"}
      strokeWidth="2"
    />
    {/* Upper-left diagonal triangle */}
    <path d="M22 24 C22 21 24 19 27 19 L74 19 C77 19 78 22 76 24 L25 75 C23 77 22 76 22 73 Z" fill="#F4F1EA" />
    {/* Lower-right diagonal triangle */}
    <path d="M78 36 C78 33 76 32 74 34 L35 73 C33 75 34 78 37 78 L73 78 C76 78 78 76 78 73 Z" fill="#D95D39" />
  </svg>
);

// ---- Reusable Soothing Easeful Camera Zoom / Pan Wrapper ----
interface ZoomKeyframe {
  sec: number;
  scale: number;
  /** Focus point in percentage (0..100), default 50,50 */
  x?: number;
  y?: number;
}

const EasefulCamera: React.FC<{
  keyframes: ZoomKeyframe[];
  children: React.ReactNode;
}> = ({ keyframes, children }) => {
  const f = useCurrentFrame();
  const t = f / FPS;

  let scale = keyframes[0].scale;
  let fx = keyframes[0].x ?? 50;
  let fy = keyframes[0].y ?? 50;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (t >= a.sec && t <= b.sec) {
      const p = interpolate(t, [a.sec, b.sec], [0, 1], { ...clamp, easing: easeInOut });
      scale = a.scale + (b.scale - a.scale) * p;
      fx = (a.x ?? 50) + ((b.x ?? 50) - (a.x ?? 50)) * p;
      fy = (a.y ?? 50) + ((b.y ?? 50) - (a.y ?? 50)) * p;
      break;
    } else if (t > b.sec) {
      scale = b.scale;
      fx = b.x ?? 50;
      fy = b.y ?? 50;
    }
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: PAL.dark }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${scale.toFixed(4)})`,
          transformOrigin: `${fx.toFixed(2)}% ${fy.toFixed(2)}%`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

// ---- Reusable Editorial Famous-Clip Player ----
const FamousClip: React.FC<{
  src: string;
  startSec?: number;
  durSec: number;
  speaker: string;
  role: string;
  quote: string;
  cropScale?: number;
  cropOrigin?: string;
  volume?: number;
  dimVideo?: number;
  hideCaption?: boolean;
}> = ({
  src,
  startSec = 0,
  durSec,
  speaker,
  role,
  quote,
  cropScale = 1,
  cropOrigin = "50% 42%",
  volume = 1,
  dimVideo = 0,
  hideCaption = false,
}) => {
  const f = useCurrentFrame();
  const totalF = s(durSec);
  const fadeIn = interpolate(f, [0, 6], [0, 1], clamp);
  const fadeOut = interpolate(f, [totalF - 6, totalF], [1, 0], clamp);
  const drift = interpolate(f, [0, totalF], [cropScale, cropScale * 1.035], clamp);
  const tagUp = interpolate(f, [4, 16], [14, 0], { ...clamp, easing: easeOut });
  const tagOp = interpolate(f, [4, 14], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#0A0B0D", opacity: fadeIn * fadeOut }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          transform: `scale(${drift.toFixed(4)})`,
          transformOrigin: cropOrigin,
        }}
      >
        <Html5Video
          src={staticFile(`launch/clips-v6/${src}`)}
          startFrom={s(startSec)}
          volume={volume}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Subtle cinematic vignette + lower-third readability scrim */}
      <AbsoluteFill
        style={{
          background:
            dimVideo > 0
              ? `rgba(10,11,14,${dimVideo})`
              : "linear-gradient(180deg, rgba(8,9,11,0.18) 0%, rgba(8,9,11,0) 35%, rgba(8,9,11,0.72) 100%)",
        }}
      />

      {!hideCaption && (
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            bottom: 58,
            transform: `translateY(${tagUp}px)`,
            opacity: tagOp,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 99,
                background: PAL.accent,
                boxShadow: `0 0 12px ${PAL.accent}`,
              }}
            />
            <span
              style={{
                fontFamily: FONT,
                fontSize: 20,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}
            >
              {speaker}
            </span>
            <span
              style={{
                fontFamily: MONO,
                fontSize: 15,
                color: "rgba(255,255,255,0.68)",
                background: "rgba(18,19,22,0.72)",
                border: "1px solid rgba(255,255,255,0.16)",
                padding: "3px 10px",
                borderRadius: 6,
              }}
            >
              {role}
            </span>
          </div>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 34,
              lineHeight: 1.25,
              color: "#F8F6F0",
              maxWidth: 1380,
              textShadow: "0 2px 18px rgba(0,0,0,0.85)",
            }}
          >
            “{quote}”
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---- Crisp Kinetic Caption Bar (for Narrator beats) ----
const NarratorCaption: React.FC<{
  kicker?: string;
  line: string;
  accent?: string;
  theme?: "dark" | "light";
  bottom?: number;
}> = ({ kicker, line, accent, theme = "dark", bottom = 52 }) => {
  if (!CFG.showNarratorCaptions) return null;
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 10], [0, 1], clamp);
  const y = interpolate(f, [0, 12], [14, 0], { ...clamp, easing: easeOut });
  const isDark = theme === "dark";

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity: op,
        transform: `translateY(${y}px)`,
        pointerEvents: "none",
      }}
    >
      {kicker && (
        <div
          style={{
            fontFamily: MONO,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: PAL.accent,
            marginBottom: 8,
            background: isDark ? "rgba(18,19,22,0.84)" : "rgba(246,243,236,0.92)",
            padding: "4px 12px",
            borderRadius: 99,
            border: `1px solid ${isDark ? "rgba(217,93,57,0.4)" : "rgba(217,93,57,0.3)"}`,
          }}
        >
          {kicker}
        </div>
      )}
      <div
        style={{
          fontFamily: FONT,
          fontSize: 34,
          fontWeight: 650,
          letterSpacing: "-0.02em",
          lineHeight: 1.24,
          color: isDark ? "#F5F2EB" : PAL.ink,
          background: isDark ? "rgba(15,16,19,0.82)" : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(10px)",
          padding: "12px 26px",
          borderRadius: 14,
          border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : PAL.borderLight}`,
          boxShadow: "0 12px 34px rgba(0,0,0,0.28)",
          maxWidth: 1480,
        }}
      >
        {line}
        {accent && <span style={{ color: PAL.accent, fontWeight: 750 }}> {accent}</span>}
      </div>
    </div>
  );
};

// ---- Dev App Capture Slot (activates real screen recording via v6-config.json) ----
const CaptureSlot: React.FC<{
  slotKey: keyof typeof CFG.takesReady;
  file: string;
  startSec?: number;
  label: string;
  title: string;
  cameraNote: string;
  voLine: string;
  keyframes: ZoomKeyframe[];
  fallbackTake?: string;
  fallbackStartSec?: number;
}> = ({ slotKey, file, startSec = 0, label, title, cameraNote, voLine, keyframes, fallbackTake, fallbackStartSec = 0 }) => {
  const ready = CFG.takesReady[slotKey];

  if (ready) {
    return (
      <EasefulCamera keyframes={keyframes}>
        <Html5Video
          src={staticFile(`launch/takes-v6/${file}`)}
          startFrom={s(startSec)}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </EasefulCamera>
    );
  }

  return (
    <AbsoluteFill style={{ background: PAL.dark }}>
      {fallbackTake ? (
        <EasefulCamera keyframes={keyframes}>
          <Html5Video
            src={staticFile(`launch/takes/${fallbackTake}`)}
            startFrom={s(fallbackStartSec)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.34, filter: "blur(2px)" }}
          />
        </EasefulCamera>
      ) : null}
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 42%, rgba(28,30,36,0.72), rgba(14,15,18,0.92))",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 90,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 16,
            fontWeight: 750,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#F08A65",
            background: "rgba(217,93,57,0.16)",
            border: "1px solid rgba(217,93,57,0.45)",
            padding: "6px 16px",
            borderRadius: 99,
            marginBottom: 20,
          }}
        >
          DEV APP CAPTURE SLOT · {label}
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 54,
            fontWeight: 780,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            marginBottom: 16,
            maxWidth: 1320,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontSize: 20,
            color: "#86EFAC",
            marginBottom: 28,
            background: "rgba(74,222,128,0.1)",
            border: "1px solid rgba(74,222,128,0.28)",
            padding: "8px 18px",
            borderRadius: 10,
          }}
        >
          🎥 {cameraNote}
        </div>
        <div
          style={{
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: 28,
            lineHeight: 1.4,
            color: "rgba(244,241,234,0.88)",
            maxWidth: 1180,
          }}
        >
          VO: “{voLine}”
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- Beat 02: Cold 500px Chat Box Trap (over John Collison audio) ----
const ChatBoxTrap: React.FC = () => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 12) % 2 === 0 ? 1 : 0;
  const typedCount = Math.floor(interpolate(f, [18, 95], [0, 38], clamp));
  const promptText = "Please fix the layout and check the...";
  const badgeOp = interpolate(f, [80, 96], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        background: "#0B0C0E",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Tiny lonely 500px chat box */}
      <div
        style={{
          width: 560,
          borderRadius: 18,
          background: "#17181C",
          border: "1.5px solid rgba(255,255,255,0.16)",
          padding: "22px 24px",
          boxShadow: "0 24px 80px rgba(0,0,0,0.65)",
        }}
      >
        <div
          style={{
            fontFamily: MONO,
            fontSize: 13,
            color: "rgba(255,255,255,0.38)",
            marginBottom: 14,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>CHAT · 1970s TEXT BOX</span>
          <span style={{ color: PAL.accent }}>500px</span>
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 22,
            color: "#ECEAE4",
            minHeight: 34,
            display: "flex",
            alignItems: "center",
          }}
        >
          <span>{promptText.slice(0, typedCount)}</span>
          <span
            style={{
              display: "inline-block",
              width: 3,
              height: 26,
              background: PAL.accent,
              marginLeft: 3,
              opacity: blink,
            }}
          />
        </div>
      </div>

      {/* Dimension callout */}
      <div
        style={{
          marginTop: 28,
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: badgeOp,
        }}
      >
        <div style={{ width: 210, height: 1, background: "rgba(217,93,57,0.6)" }} />
        <span style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: PAL.accent }}>500px.</span>
        <div style={{ width: 210, height: 1, background: "rgba(217,93,57,0.6)" }} />
      </div>
    </AbsoluteFill>
  );
};

// ---- Beat 04: Clean Feynest Reveal (NO "Feynman + nest" lecture!) ----
const CleanFeynestReveal: React.FC = () => {
  const f = useCurrentFrame();
  const kickerOp = interpolate(f, [4, 16], [0, 1], clamp);
  const markScale = interpolate(f, [10, 28], [0.84, 1], { ...clamp, easing: easeOut });
  const markOp = interpolate(f, [10, 24], [0, 1], clamp);
  const subOp = interpolate(f, [26, 40], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAL.paper,
        backgroundImage:
          "radial-gradient(rgba(22,21,19,0.11) 1.25px, transparent 1.25px), radial-gradient(circle at 50% 45%, rgba(255,255,255,0.9) 0%, rgba(239,236,227,0.35) 100%)",
        backgroundSize: "28px 28px, 100% 100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 18,
          fontWeight: 750,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: PAL.accent,
          marginBottom: 24,
          opacity: kickerOp,
        }}
      >
        Good work happens on a desk, not in a thread
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 28,
          opacity: markOp,
          transform: `scale(${markScale})`,
        }}
      >
        <FeynestMark size={108} />
        <span
          style={{
            fontFamily: FONT,
            fontSize: 112,
            fontWeight: 820,
            letterSpacing: "-0.045em",
            color: PAL.ink,
          }}
        >
          Feynest
        </span>
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: FONT,
          fontSize: 28,
          fontWeight: 550,
          color: PAL.ink2,
          opacity: subOp,
        }}
      >
        Your whole system, laid out in front of you.
      </div>
    </AbsoluteFill>
  );
};

// ---- Beat 06B: Refreshed Feynest CLI & Tool Stack ----
const FeynestStackCard: React.FC = () => {
  const f = useCurrentFrame();
  const clis = [
    { name: "Claude Code", icon: "claude.png", tag: "Multi-Account" },
    { name: "Codex", icon: "codex.png", tag: "OpenAI CLI" },
    { name: "OpenCode", icon: "opencode.png", tag: "Open Source" },
    { name: "Antigravity", icon: "antigravity.png", tag: "Google CLI" },
    { name: "Custom CLI / ACP", icon: "terminal-shell.png", tag: "Any Agent" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: PAL.dark,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      <div
        style={{
          fontFamily: MONO,
          fontSize: 16,
          fontWeight: 750,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: PAL.accent,
          marginBottom: 14,
        }}
      >
        YOUR CLIS · YOUR ACCOUNTS · ZERO LOCK-IN
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 58,
          fontWeight: 780,
          letterSpacing: "-0.03em",
          color: "#FFFFFF",
          marginBottom: 48,
        }}
      >
        Bring every agent you already trust.
      </div>
      <div style={{ display: "flex", gap: 22 }}>
        {clis.map((c, idx) => {
          const op = interpolate(f, [idx * 4, idx * 4 + 10], [0, 1], clamp);
          const y = interpolate(f, [idx * 4, idx * 4 + 12], [22, 0], { ...clamp, easing: easeOut });
          return (
            <div
              key={c.name}
              style={{
                width: 280,
                background: PAL.darkCard,
                border: `1.5px solid ${PAL.borderDark}`,
                borderRadius: 20,
                padding: "28px 22px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                opacity: op,
                transform: `translateY(${y}px)`,
                boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
              }}
            >
              <Img
                src={staticFile(`launch/icons/${c.icon}`)}
                style={{ width: 64, height: 64, borderRadius: 14, objectFit: "contain" }}
              />
              <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#FFFFFF" }}>{c.name}</div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  color: "#A8A39B",
                  background: "rgba(255,255,255,0.06)",
                  padding: "4px 12px",
                  borderRadius: 99,
                }}
              >
                {c.tag}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---- Beat 10: Workdesk Templates — COMING SOON + Open Roadmap ----
const TemplatesComingSoon: React.FC = () => {
  const f = useCurrentFrame();
  const cards = [
    { name: "Ship a Web App", sub: "3 parallel agents · live browser · QA diff loop" },
    { name: "Content Studio", sub: "Brief · script · storyboard · render · publish" },
    { name: "Research Desk", sub: "Sources · diagrams · local decision memory" },
  ];
  const roadmap = ["Voice Manager", "Visual Branch Compare", "Mobile Previews", "Community Templates"];

  return (
    <AbsoluteFill
      style={{
        background: PAL.dark,
        padding: "88px 110px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 16, letterSpacing: "0.16em", color: PAL.accent, fontWeight: 750 }}>
            BUILT IN THE OPEN · ROADMAP
          </div>
          <div style={{ fontFamily: FONT, fontSize: 60, fontWeight: 800, color: "#FFF", letterSpacing: "-0.03em" }}>
            Workdesk Templates
          </div>
        </div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            background: "linear-gradient(135deg, #E8743B, #D95D39)",
            color: "#FFFFFF",
            fontFamily: MONO,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.12em",
            padding: "14px 28px",
            borderRadius: 999,
            boxShadow: `0 0 36px ${PAL.accentGlow}`,
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: 99, background: "#FFF" }} />
          COMING SOON
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
        {cards.map((c, idx) => {
          const op = interpolate(f, [idx * 6, idx * 6 + 14], [0, 0.92], clamp);
          const y = interpolate(f, [idx * 6, idx * 6 + 16], [24, 0], { ...clamp, easing: easeOut });
          return (
            <div
              key={c.name}
              style={{
                background: PAL.darkCard,
                border: "2px dashed rgba(255,255,255,0.2)",
                borderRadius: 22,
                padding: "36px 32px",
                opacity: op,
                transform: `translateY(${y}px)`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ fontFamily: MONO, fontSize: 14, color: "#F08A65", fontWeight: 700 }}>
                TEMPLATE 0{idx + 1} · PREVIEW
              </div>
              <div style={{ fontFamily: FONT, fontSize: 32, fontWeight: 760, color: "#FFFFFF" }}>{c.name}</div>
              <div style={{ fontFamily: FONT, fontSize: 20, color: "#A7A299", lineHeight: 1.45 }}>{c.sub}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 16, fontWeight: 750, color: PAL.accent }}>ALSO COMING:</span>
        {roadmap.map((r) => (
          <span
            key={r}
            style={{
              fontFamily: FONT,
              fontSize: 19,
              fontWeight: 600,
              color: "#ECE8DF",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "8px 18px",
              borderRadius: 10,
            }}
          >
            {r}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---- Beat 11: Full-Bleed 3-Workflow Sweeping Spotlight ----
const WorkflowSpotlight: React.FC = () => {
  const f = useCurrentFrame();
  const flows = [
    {
      num: "01 / 03",
      tag: "SHIPPING SOFTWARE",
      title: "Architect, build & verify systems in parallel",
      nodes: ["Claude Code · Systems", "Codex · Verification", "Architecture Sketch", "Real Git Diff"],
    },
    {
      num: "02 / 03",
      tag: "RUNNING A STUDIO",
      title: "Turn one creative brief into a published film",
      nodes: ["Research & Script", "Storyboard Tile", "Multi-Login Studio", "Multi-Platform Publish"],
    },
    {
      num: "03 / 03",
      tag: "HARD PROBLEMS",
      title: "Think in space, tour the results, keep every decision",
      nodes: ["Live Browsers", "Canvas Diagrams", "Guided Walkthrough", "Shared Local Memory"],
    },
  ];
  const segLen = s(3.15);
  const idx = Math.min(2, Math.floor(f / segLen));
  const localF = f - idx * segLen;
  const cur = flows[idx];
  const op = interpolate(localF, [0, 8, segLen - 8, segLen], [0, 1, 1, 0.25], clamp);
  const x = interpolate(localF, [0, 10], [42, 0], { ...clamp, easing: easeOut });

  return (
    <AbsoluteFill
      style={{
        background: PAL.dark,
        padding: "96px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 750, color: PAL.accent, letterSpacing: "0.14em" }}>
          WORKFLOW {cur.num} · {cur.tag}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {flows.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === idx ? 48 : 16,
                height: 8,
                borderRadius: 99,
                background: i === idx ? PAL.accent : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>
      </div>

      <div
        style={{
          background: PAL.darkCard,
          border: `1.5px solid ${PAL.borderDark}`,
          borderRadius: 28,
          padding: "64px 68px",
          opacity: op,
          transform: `translateX(${x}px)`,
          boxShadow: "0 24px 64px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            marginBottom: 38,
            lineHeight: 1.12,
          }}
        >
          {cur.title}
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {cur.nodes.map((n) => (
            <span
              key={n}
              style={{
                fontFamily: MONO,
                fontSize: 22,
                fontWeight: 650,
                color: "#F3F0E8",
                background: "#262931",
                border: "1px solid rgba(255,255,255,0.14)",
                padding: "14px 24px",
                borderRadius: 14,
              }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>

      <div style={{ fontFamily: FONT, fontSize: 26, color: "#CFCAC0", textAlign: "center" }}>
        Give an ordinary person a real desk — <strong style={{ color: "#FFF" }}>and watch what they build.</strong>
      </div>
    </AbsoluteFill>
  );
};

// ---- Beat 12B: Warm Gallery Manifesto EndCard (`feynest.si`) ----
const ManifestoEndCard: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 14], [0, 1], clamp);
  const scale = interpolate(f, [0, 18], [0.94, 1], { ...clamp, easing: easeOut });
  const pillOp = interpolate(f, [18, 34], [0, 1], clamp);
  const urlOp = interpolate(f, [30, 46], [0, 1], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PAL.paper,
        backgroundImage:
          "radial-gradient(rgba(22,21,19,0.10) 1.25px, transparent 1.25px), radial-gradient(circle at 50% 44%, #FFFFFF 0%, rgba(239,236,227,0.5) 100%)",
        backgroundSize: "28px 28px, 100% 100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: fade,
      }}
    >
      <div
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 38,
          color: PAL.ink2,
          marginBottom: 30,
        }}
      >
        “Your desk shouldn’t belong to one AI lab.”
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 30,
          transform: `scale(${scale})`,
          marginBottom: 34,
        }}
      >
        <FeynestMark size={116} />
        <span
          style={{
            fontFamily: FONT,
            fontSize: 120,
            fontWeight: 840,
            letterSpacing: "-0.045em",
            color: PAL.ink,
          }}
        >
          Feynest
        </span>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 42, opacity: pillOp }}>
        {["MIT Open Source", "Local-First macOS", "Free Forever"].map((p) => (
          <span
            key={p}
            style={{
              fontFamily: MONO,
              fontSize: 19,
              fontWeight: 700,
              color: PAL.ink,
              background: "#FFFFFF",
              border: `1.5px solid ${PAL.borderLight}`,
              padding: "10px 22px",
              borderRadius: 99,
              boxShadow: "0 4px 16px rgba(22,21,19,0.06)",
            }}
          >
            {p}
          </span>
        ))}
      </div>

      <div
        style={{
          fontFamily: MONO,
          fontSize: 44,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: PAL.accent,
          opacity: urlOp,
        }}
      >
        feynest.si
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER TIMELINE (Seconds — Rev 6 · Famous Voices Woven Start, Middle, Finale)
// ============================================================================
const TL = {
  // ACT 1: Cold Open → 1970s Text Box → Dario & Blender Desk → Michael Scott → Slump
  feynman:     { at: 0.0,   dur: 6.4 },  // 01_feynman.mp4
  jobs:        { at: 6.4,   dur: 4.4 },  // 02_jobs.mp4 ("And so for me, a computer has always been a bicycle of the mind")
  bretVictor:  { at: 10.8,  dur: 3.1 },  // 03_bret_victor.mp4 ("Creators need an immediate connection to what they create")
  ironMan:     { at: 13.9,  dur: 2.6 },  // 04_ironman.mp4 (Tony manipulating spatial hologram)
  collisonBox: { at: 16.5,  dur: 11.8 }, // 05_john_collison.mp4 (0-5.8 on camera, 5.8-11.8 J-cut over cold 500px ChatBox + VO)
  dario:       { at: 28.3,  dur: 8.6 },  // 06_dario_amodei.mp4 (Davos 2026)
  overload:    { at: 36.9,  dur: 8.2 },  // 00_blender_overload.mp4 (startFrom 12.5s peak swarm + PG VO)
  michael:     { at: 45.1,  dur: 4.8 },  // 00_michael_scott.mp4 (leveled -16 LUFS!)
  slump:       { at: 49.9,  dur: 3.2 },  // 00_blender_slump.mp4 (1.2s silence + quiet PG turn)

  // ACT 2: Middle Voice #1 (Jony Ive) → Handoff → Clean Feynest Reveal → Hero Canvas
  jonyIve:     { at: 53.1,  dur: 6.2 },  // 07_jony_ive_anxiety.mp4 ("If I'm consumed with anxiety, that's how the work will end up")
  handoff:     { at: 59.3,  dur: 3.0 },  // handoff.mp4
  reveal:      { at: 62.3,  dur: 3.5 },  // Clean Feynest reveal (no Feynman+nest lecture!)
  heroCanvas:  { at: 65.8,  dur: 4.2 },  // Shot 1: Spotless Feynest v0.52 Canvas (1.25x -> 1.0x pullback)

  // ACT 3: Middle Superpowers (Spatial + Boris Cherny + Multi-Account + Karpathy + Walkthrough + Memory)
  thinkSpace:  { at: 70.0,  dur: 12.5 }, // Shot 2: Think in Space (1.0x -> 1.75x -> 1.0x)
  boris:       { at: 82.5,  dur: 4.0 },  // 08_boris_cherny_tight.mp4 ("at the moment I have like five agents running — While recording this? — Yeah, yeah")
  wireConnect: { at: 86.5,  dur: 5.5 },  // Real Q-connect.mp4 with easeful 1.0x -> 1.8x wire zoom
  stackCard:   { at: 92.0,  dur: 4.0 },  // Refreshed Feynest CLI Stack
  multiAcct:   { at: 96.0,  dur: 11.5 }, // Shot 3: Multiple Claude Accounts (Parallel/Rotate) + Signed-In Browsers
  karpathy:    { at: 107.5, dur: 6.8 },  // 09_karpathy.mp4 ("Reading text is effortful... looking at stuff is like a highway to your brain")
  needsYou:    { at: 114.3, dur: 3.2 },  // Real L-tray.mp4 Needs You easeful 1.5x zoom
  walkthrough: { at: 117.5, dur: 11.0 }, // Shot 4: Live Guided Walkthrough (present_tour) + Real Git Diff
  memory:      { at: 128.5, dur: 6.5 },  // Real J-memory.mp4 Local Cross-CLI Shared Memory

  // ACT 4: Templates (Coming Soon) + Feynman Bookend ("no miracle people") + 3-Workflow Spotlight
  templates:   { at: 135.0, dur: 6.5 },  // Templates COMING SOON + Open Roadmap
  feynmanBook: { at: 141.5, dur: 5.0 },  // 11_feynman_miracle.mp4 ("I was an ordinary person who studied hard. There's no miracle people.")
  workflows:   { at: 146.5, dur: 9.5 },  // 3-Workflow Sweeping Spotlight

  // ACT 5: Finale (Linus Torvalds -> Clean 5.6s Blender 3D Ident -> Manifesto EndCard)
  linus:       { at: 156.0, dur: 6.8 },  // 10_linus_torvalds.mp4 (optional)
  ident:       { at: 162.8, dur: 5.6 },  // 00_blender_ident.mp4 (zero "tacit" text!)
  endCard:     { at: 168.4, dur: 6.6 },  // Warm Gallery Manifesto + feynest.si
};

const TOTAL_SEC = TL.endCard.at + TL.endCard.dur; // 170.0s (tightens further to ~135-145s once VO WAVs are timed!)

// Helper: duck background score whenever famous clips or VO are playing
const musicVol = (f: number) => {
  const t = f / FPS;
  // Silence during Cold Open (0..53s) and Slump breath (49.9..53.1s) so iconic clips hit raw!
  if (t < TL.jonyIve.at) return 0;
  if (t < TL.handoff.at) {
    return interpolate(t, [TL.jonyIve.at, TL.handoff.at], [0, 0.045], clamp);
  }
  // Gentle duck under middle & finale famous voices (Boris, Karpathy, Feynman bookend, Linus)
  const inMidClip =
    (t >= TL.boris.at && t <= TL.boris.at + TL.boris.dur) ||
    (t >= TL.karpathy.at && t <= TL.karpathy.at + TL.karpathy.dur) ||
    (t >= TL.feynmanBook.at && t <= TL.feynmanBook.at + TL.feynmanBook.dur) ||
    (CFG.includeLinus && t >= TL.linus.at && t <= TL.linus.at + TL.linus.dur);
  const base = inMidClip ? 0.025 : 0.07;
  const endFade = interpolate(t, [TOTAL_SEC - 3.0, TOTAL_SEC], [1, 0], clamp);
  return base * endFade;
};

export const FeynestLaunchV6: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#0A0B0D" }}>
      {/* ================= ACT 1: COLD OPEN + CHAOS ================= */}
      <Sequence from={s(TL.feynman.at)} durationInFrames={s(TL.feynman.dur)}>
        <FamousClip
          src="01_feynman.mp4"
          durSec={TL.feynman.dur}
          speaker="Richard Feynman"
          role="BBC · Fun to Imagine (1983)"
          quote="It takes a lot of imagination. It’s very hard to imagine all the crazy things that things really are like."
          cropScale={1.36}
          cropOrigin="50% 35%"
        />
      </Sequence>

      <Sequence from={s(TL.jobs.at)} durationInFrames={s(TL.jobs.dur)}>
        <FamousClip
          src="02_jobs.mp4"
          durSec={TL.jobs.dur}
          speaker="Steve Jobs"
          role="Memory & Imagination (1990)"
          quote="And so for me, a computer has always been a bicycle of the mind."
          cropScale={1.06}
          cropOrigin="50% 38%"
        />
      </Sequence>

      <Sequence from={s(TL.bretVictor.at)} durationInFrames={s(TL.bretVictor.dur)}>
        <FamousClip
          src="03_bret_victor.mp4"
          durSec={TL.bretVictor.dur}
          speaker="Bret Victor"
          role="Inventing on Principle (2012)"
          quote="Creators need an immediate connection to what they create."
          cropScale={1.08}
        />
      </Sequence>

      <Sequence from={s(TL.ironMan.at)} durationInFrames={s(TL.ironMan.dur)}>
        <FamousClip
          src="04_ironman.mp4"
          startSec={0.5}
          durSec={TL.ironMan.dur}
          speaker=""
          role=""
          quote=""
          cropScale={1.34}
          cropOrigin="50% 50%"
          volume={0.45}
          hideCaption
        />
      </Sequence>

      {/* Beat 02: John Collison ("1970s text box") — 6s on-camera, then J-cut over cold 500px Chat Box */}
      <Sequence from={s(TL.collisonBox.at)} durationInFrames={s(TL.collisonBox.dur)}>
        {/* Keep Collison's full audio for 11.8s */}
        <FamousClip
          src="05_john_collison.mp4"
          durSec={TL.collisonBox.dur}
          speaker="John Collison"
          role="Co-founder, Stripe · Cheeky Pint (2026)"
          quote="We have no AI UIs right now. We still enter text into text boxes, literally the same as terminals from the 1970s — a bit more rounded corners."
          cropScale={1.04}
        />
        {/* At 6.2s in, hard visual smash-cut to cold 500px Chat Box while his last phrase lands */}
        <Sequence from={s(6.2)} durationInFrames={s(TL.collisonBox.dur - 6.2)}>
          <ChatBoxTrap />
          <NarratorCaption
            kicker="THE CHAT BOX TRAP"
            line="Intelligence arrived."
            accent="And we put it in a 1970s text box."
          />
        </Sequence>
      </Sequence>

      {/* Beat 03A: Dario Amodei (Davos WEF, Jan 2026) */}
      <Sequence from={s(TL.dario.at)} durationInFrames={s(TL.dario.dur)}>
        <FamousClip
          src="06_dario_amodei.mp4"
          durSec={TL.dario.dur}
          speaker="Dario Amodei"
          role="CEO, Anthropic · Davos WEF (2026)"
          quote="I have engineers who say, ‘I don’t write any code anymore. I just let the model write the code, I edit it, and I do the things around it.’"
          cropScale={1.04}
        />
      </Sequence>

      {/* Beat 03B: Blender Guy-at-Desk Overload (with crisp PG caption + VO slot) */}
      <Sequence from={s(TL.overload.at)} durationInFrames={s(TL.overload.dur)}>
        <Html5Video
          src={staticFile("launch/clips-v6/00_blender_overload.mp4")}
          startFrom={s(12.2)}
          volume={0.28}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <NarratorCaption
          kicker="AGENT OVERLOAD"
          line="You hired agents to work for you 24/7."
          accent="Somehow, you ended up working for them."
        />
      </Sequence>

      {/* Beat 03C: Michael Scott (KEPT + audio leveled cleanly to -16 LUFS!) */}
      <Sequence from={s(TL.michael.at)} durationInFrames={s(TL.michael.dur)}>
        <FamousClip
          src="00_michael_scott.mp4"
          durSec={TL.michael.dur}
          speaker="Michael Scott"
          role="The Office"
          quote="I knew exactly what to do. But in a much more real sense, I had no idea what to do."
          cropScale={1.02}
        />
      </Sequence>

      {/* Beat 03D: Blender Desk Slump (clean silence breath -> quiet PG turn) */}
      <Sequence from={s(TL.slump.at)} durationInFrames={s(TL.slump.dur)}>
        <Html5Video
          src={staticFile("launch/clips-v6/00_blender_slump.mp4")}
          muted
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Sequence from={s(1.1)} durationInFrames={s(TL.slump.dur - 1.1)}>
          <NarratorCaption
            line="The problem isn’t the agents."
            accent="It’s that you gave them no room to work."
          />
        </Sequence>
      </Sequence>

      {/* ================= ACT 2: MIDDLE VOICE #1 (JONY IVE) + CLEAN REVEAL ================= */}
      <Sequence from={s(TL.jonyIve.at)} durationInFrames={s(TL.jonyIve.dur)}>
        <FamousClip
          src="07_jony_ive_anxiety.mp4"
          startSec={1.6}
          durSec={TL.jonyIve.dur}
          speaker="Jony Ive"
          role="Former CDO, Apple · Stripe Sessions (2025)"
          quote="If I’m consumed with anxiety, that’s how the work will end up."
          cropScale={1.04}
        />
      </Sequence>

      <Sequence from={s(TL.handoff.at)} durationInFrames={s(TL.handoff.dur)}>
        <Html5Video src={staticFile("launch/handoff.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <Audio src={staticFile("launch/sfx/whoosh-short.mp3")} volume={0.28} />
      </Sequence>

      <Sequence from={s(TL.reveal.at)} durationInFrames={s(TL.reveal.dur)}>
        <CleanFeynestReveal />
        <Audio src={staticFile("launch/sfx/reveal-hit.mp3")} volume={0.55} />
      </Sequence>

      <Sequence from={s(TL.heroCanvas.at)} durationInFrames={s(TL.heroCanvas.dur)}>
        <CaptureSlot
          slotKey="shot1_hero_canvas"
          file="shot1_hero_canvas.mp4"
          startSec={0.6}
          label="SHOT 1 OF 4 · 4.2s"
          title="Spotless Feynest v0.52 Hero Workdesk"
          cameraNote="Easeful pullback 1.24× → 1.0× revealing full spotless canvas (zero error sidebar)"
          voLine="Good work happens on a desk, not in a thread. This is Feynest."
          keyframes={[
            { sec: 0, scale: 1.24, x: 56, y: 42 },
            { sec: 3.6, scale: 1.0, x: 50, y: 50 },
          ]}
          fallbackTake="M-overview.mp4"
          fallbackStartSec={1}
        />
        <NarratorCaption kicker="FEYNEST · VISUAL WORKDESK" line="Good work happens on a desk, not in a thread." accent="This is Feynest." />
      </Sequence>

      {/* ================= ACT 3: MIDDLE SUPERPOWERS ================= */}
      {/* Beat 05: Think in Space (Shot 2) */}
      <Sequence from={s(TL.thinkSpace.at)} durationInFrames={s(TL.thinkSpace.dur)}>
        <CaptureSlot
          slotKey="shot2_think_in_space"
          file="shot2_think_in_space.mp4"
          startSec={2.4}
          label="SHOT 2 OF 4 · 12.5s"
          title="Think in Space — Sketch Architecture & Agents Draw Back"
          cameraNote="Easeful zoom 1.0× → 1.65× onto live sketch → ease out → zoom 1.62× onto agent Mermaid diagram → ease out 1.0×"
          voLine="A chat box forces a map into a line. Here, you draw what you mean — and agents draw back instead of burying you in prose. Show them, don’t write an essay."
          keyframes={[
            { sec: 0.0, scale: 1.0, x: 50, y: 50 },
            { sec: 1.6, scale: 1.68, x: 24, y: 18 },
            { sec: 4.2, scale: 1.68, x: 24, y: 18 },
            { sec: 5.5, scale: 1.02, x: 52, y: 55 },
            { sec: 7.4, scale: 1.58, x: 56, y: 84 },
            { sec: 10.6, scale: 1.58, x: 56, y: 84 },
            { sec: 12.2, scale: 1.0, x: 50, y: 50 },
          ]}
        />
        <Sequence from={s(1.8)} durationInFrames={s(0.4)}>
          <Audio src={staticFile("launch/sfx/click.mp3")} volume={0.22} />
        </Sequence>
        <Sequence from={s(5.4)} durationInFrames={s(0.8)}>
          <Audio src={staticFile("launch/sfx/whoosh-short.mp3")} volume={0.18} />
        </Sequence>
        <NarratorCaption kicker="THINK IN SPACE" line="A chat box forces a map into a line." accent="Show them, don’t write an essay." />
      </Sequence>

      {/* Beat 06A: Middle Voice #2 — Boris Cherny (Creator of Claude Code, 2026) */}
      <Sequence from={s(TL.boris.at)} durationInFrames={s(TL.boris.dur)}>
        <FamousClip
          src="08_boris_cherny_tight.mp4"
          durSec={TL.boris.dur}
          speaker="Boris Cherny"
          role="Creator of Claude Code · Lenny’s Podcast (2026)"
          quote="At the moment, I have like five agents running. — While recording this? — Yeah, yeah."
          cropScale={1.04}
        />
      </Sequence>

      {/* Beat 06B: Real Wire-Drag Q-connect.mp4 with Easeful 1.8x Zoom */}
      <Sequence from={s(TL.wireConnect.at)} durationInFrames={s(TL.wireConnect.dur)}>
        <EasefulCamera
          keyframes={[
            { sec: 0.0, scale: 1.0, x: 50, y: 50 },
            { sec: 1.4, scale: 1.78, x: 52, y: 48 },
            { sec: 4.1, scale: 1.78, x: 52, y: 48 },
            { sec: 5.3, scale: 1.0, x: 50, y: 50 },
          ]}
        >
          <Html5Video
            src={staticFile("launch/takes/Q-connect.mp4")}
            startFrom={s(1.2)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </EasefulCamera>
        <Audio src={staticFile("launch/sfx/whoosh-short.mp3")} volume={0.18} />
        <NarratorCaption kicker="WIRE THEM TOGETHER" line="Put browsers, terminals, and notes on one desk." accent="Now they see what you see." />
      </Sequence>

      {/* Beat 06C: Refreshed Feynest CLI Stack */}
      <Sequence from={s(TL.stackCard.at)} durationInFrames={s(TL.stackCard.dur)}>
        <FeynestStackCard />
      </Sequence>

      {/* Beat 07: Multi-Account Agents (Multiple Claude Accounts) + Multi-Login Browsers (Shot 3) */}
      <Sequence from={s(TL.multiAcct.at)} durationInFrames={s(TL.multiAcct.dur)}>
        <CaptureSlot
          slotKey="shot3_multi_account"
          file="shot3_multi_account.mp4"
          startSec={1.5}
          label="SHOT 3 OF 4 · 11.5s"
          title="Multi-Account Agent Logins + Signed-In Browsers"
          cameraNote="Easeful zoom 1.0× → 1.56× onto Connected Sign-Ins & 5h/7d windows → glide to Activity heatmap → ease out 1.0×"
          voLine="Never stop thinking because one account hit a five-hour limit. Run multiple Claude accounts side by side — or rotate straight into the next one. Zero limits. Zero login walls."
          keyframes={[
            { sec: 0.0, scale: 1.0, x: 50, y: 50 },
            { sec: 1.8, scale: 1.56, x: 56, y: 26 },
            { sec: 5.4, scale: 1.56, x: 56, y: 26 },
            { sec: 7.4, scale: 1.48, x: 60, y: 66 },
            { sec: 9.8, scale: 1.48, x: 60, y: 66 },
            { sec: 11.3, scale: 1.0, x: 50, y: 50 },
          ]}
        />
        <Sequence from={s(0.4)} durationInFrames={s(0.4)}>
          <Audio src={staticFile("launch/sfx/click.mp3")} volume={0.22} />
        </Sequence>
        <NarratorCaption kicker="MULTI-ACCOUNT AGENTS + BROWSERS" line="Run multiple Claude accounts side by side or rotate across limits." accent="Zero limits. Zero login walls." />
      </Sequence>

      {/* Beat 08A: Middle Voice #3 — Andrej Karpathy (YC AI Startup School, June 2025) */}
      <Sequence from={s(TL.karpathy.at)} durationInFrames={s(TL.karpathy.dur)}>
        <FamousClip
          src="09_karpathy.mp4"
          durSec={TL.karpathy.dur}
          speaker="Andrej Karpathy"
          role="YC AI Startup School · Software Is Changing (2025)"
          quote="Reading text is effortful, and it’s not fun. But looking at stuff is fun — it’s like a highway to your brain."
          cropScale={1.06}
        />
      </Sequence>

      {/* Beat 08B: Needs You (Real L-tray.mp4 with Easeful 1.55x Zoom) */}
      <Sequence from={s(TL.needsYou.at)} durationInFrames={s(TL.needsYou.dur)}>
        <EasefulCamera
          keyframes={[
            { sec: 0.0, scale: 1.0, x: 50, y: 50 },
            { sec: 1.2, scale: 1.55, x: 22, y: 58 },
            { sec: 3.1, scale: 1.55, x: 22, y: 58 },
          ]}
        >
          <Html5Video
            src={staticFile("launch/takes/L-tray.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </EasefulCamera>
        <Sequence from={s(0.3)} durationInFrames={s(0.6)}>
          <Audio src={staticFile("launch/sfx/pop.mp3")} volume={0.14} />
        </Sequence>
        <NarratorCaption kicker="NEEDS YOU" line="Step in only when judgment matters." />
      </Sequence>

      {/* Beat 08C: Agent-Led Guided Walkthrough (present_tour) + Real Diff (Shot 4) */}
      <Sequence from={s(TL.walkthrough.at)} durationInFrames={s(TL.walkthrough.dur)}>
        {/* 0..8.0s: Live native present_tour camera flight Stop 1 -> Stop 2 -> Stop 3 */}
        <Sequence from={0} durationInFrames={s(8.0)}>
          <CaptureSlot
            slotKey="shot4_guided_walkthrough"
            file="shot4_guided_walkthrough.mp4"
            startSec={0.2}
            label="SHOT 4 OF 4 · 11s"
            title="Live Guided Walkthrough (present_tour) → Real Git Diff"
            cameraNote="Native present_tour camera flight Stop 1 → 2 → 3"
            voLine="When you come back, don’t read three hundred lines of chat. Hit play — your agent flies you across the desk, stop by stop."
            keyframes={[
              { sec: 0.0, scale: 1.0, x: 50, y: 50 },
              { sec: 7.9, scale: 1.04, x: 52, y: 52 },
            ]}
          />
          <Audio src={staticFile("launch/sfx/whoosh-short.mp3")} volume={0.18} />
        </Sequence>
        {/* 8.0..11.0s: Clean zoomed real Git Diff verification (cropped cleanly onto code hunks) */}
        <Sequence from={s(8.0)} durationInFrames={s(3.0)}>
          <EasefulCamera
            keyframes={[
              { sec: 0.0, scale: 1.38, x: 64, y: 54 },
              { sec: 2.8, scale: 1.62, x: 66, y: 56 },
            ]}
          >
            <Html5Video
              src={staticFile("launch/takes/S-diff.mp4")}
              startFrom={s(5.8)}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </EasefulCamera>
          <Audio src={staticFile("launch/sfx/click.mp3")} volume={0.24} />
        </Sequence>
        <NarratorCaption kicker="GUIDED WALKTHROUGH · REAL DIFF" line="Your agent flies you across the desk, stop by stop." accent="Trust the work, not the summary." />
      </Sequence>

      {/* Beat 09: Shared Local Memory (Real J-memory.mp4 with Easeful Zoom) */}
      <Sequence from={s(TL.memory.at)} durationInFrames={s(TL.memory.dur)}>
        <EasefulCamera
          keyframes={[
            { sec: 0.0, scale: 1.0, x: 50, y: 50 },
            { sec: 1.6, scale: 1.48, x: 56, y: 48 },
            { sec: 5.0, scale: 1.48, x: 56, y: 48 },
            { sec: 6.3, scale: 1.0, x: 50, y: 50 },
          ]}
        >
          <Html5Video
            src={staticFile("launch/takes/J-memory.mp4")}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </EasefulCamera>
        <NarratorCaption kicker="SHARED LOCAL MEMORY" line="Everything you decide stays on your machine — shared across every CLI." accent="Starts from what you learned." />
      </Sequence>

      {/* ================= ACT 4: COMING SOON + FEYNMAN BOOKEND + 3 WORKFLOWS ================= */}
      <Sequence from={s(TL.templates.at)} durationInFrames={s(TL.templates.dur)}>
        <TemplatesComingSoon />
      </Sequence>

      <Sequence from={s(TL.feynmanBook.at)} durationInFrames={s(TL.feynmanBook.dur)}>
        <FamousClip
          src="11_feynman_miracle.mp4"
          durSec={TL.feynmanBook.dur}
          speaker="Richard Feynman"
          role="BBC · Fun to Imagine (1983)"
          quote="I was an ordinary person who studied hard. There’s no miracle people."
          cropScale={1.36}
          cropOrigin="50% 35%"
        />
      </Sequence>

      <Sequence from={s(TL.workflows.at)} durationInFrames={s(TL.workflows.dur)}>
        <WorkflowSpotlight />
        <Audio src={staticFile("launch/sfx/reveal-hit.mp3")} volume={0.45} />
      </Sequence>

      {/* ================= ACT 5: FINALE (LINUS + 3D IDENT + MANIFESTO) ================= */}
      {CFG.includeLinus && (
        <Sequence from={s(TL.linus.at)} durationInFrames={s(TL.linus.dur)}>
          <FamousClip
            src="10_linus_torvalds.mp4"
            startSec={1.6}
            durSec={TL.linus.dur}
            speaker="Linus Torvalds"
            role="Creator of Linux & Git · TED (2016)"
            quote="One of the things I really like about open source is it really allows different people to work together."
            cropScale={1.06}
          />
        </Sequence>
      )}

      {/* Your Blender 3D Ident — clean 5.6s split-square convergence, ZERO "tacit" text! */}
      <Sequence from={s(TL.ident.at)} durationInFrames={s(TL.ident.dur)}>
        <Html5Video
          src={staticFile("launch/clips-v6/00_blender_ident.mp4")}
          volume={0.45}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Sequence>

      <Sequence from={s(TL.endCard.at)} durationInFrames={s(TL.endCard.dur)}>
        <ManifestoEndCard />
      </Sequence>

      {/* Beat-synced GTA 6 Theme (Justice - Flower In A Hurricane):
          Pro-edited with sample-accurate dynamic ducking under famous voices,
          hard comic silence on Michael Scott, main drop locked to 62.3s Reveal,
          2nd climax drop locked to 146.5s Workflows, natural outro on EndCard. */}
      <Audio src={staticFile("launch/music-v6-gta6.mp3")} volume={0.85} />
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition
      id="FeynestLaunchV6"
      component={FeynestLaunchV6}
      durationInFrames={s(TOTAL_SEC)}
      fps={FPS}
      width={W}
      height={H}
    />
  </>
);

registerRoot(Root);
