/**
 * Meta's Pocket — news breakdown, Terminal / Data-Dense brand system.
 * v2: every visual reveal is timed to the exact word-timestamp it explains
 * (see LIBRARY/component-registry.json's KineticCaption entry — same real
 * Cartesia timing data that drives captions also drives the diagrams now),
 * instead of a few arbitrary small delays with the screen then sitting
 * static through the rest of the sentence. Real brand assets (Meta logo,
 * official store badges) now use ElevatedImage (rounded + drop shadow)
 * instead of raw <Img>. Music brought down significantly (-20dB, was -12dB).
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Code2 } from "lucide-react";
import { KineticCaption } from "./components/kinetic-captions";
import { Counter, Outro } from "./components/modcontv2";
import { TERMINAL_THEME, TerminalPath, TerminalHUD, TerminalNode, ScanlineOverlay } from "./components/terminal";
import { ElevatedImage } from "./components/media";
import segment00Timing from "../public/audio/pocket/segment00.json";
import segment01Timing from "../public/audio/pocket/segment01.json";
import segment02Timing from "../public/audio/pocket/segment02.json";
import segment03Timing from "../public/audio/pocket/segment03.json";

const BRAND = { ...TERMINAL_THEME };
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20); // was -12dB — too loud, brought down significantly

const vo = (segment: string) => staticFile(`audio/pocket/${segment}.wav`);
const img = (name: string) => staticFile(`images/pocket-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30); // seconds -> frame, matches this comp's 30fps

const Scrim = () => (
  <AbsoluteFill
    style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }}
  />
);

const DarkBg = () => <AbsoluteFill style={{ backgroundColor: BRAND.bg }} />;

// ─── Duration map (frames @30fps) ───────────────────────────
const D = {
  hook: 219, // hook.mp4: 7.3s real footage
  problem: 232,
  explain: 496,
  impact: 305,
  outro: 217,
} as const;

const hookStart = 0;
const problemStart = hookStart + D.hook;
const explainStart = problemStart + D.problem;
const impactStart = explainStart + D.explain;
const outroStart = impactStart + D.impact;

export const DURATION = outroStart + D.outro;
export const FPS = 30;

const AppBox: React.FC<{ label: string; highlight?: boolean; delay: number }> = ({ label, highlight, delay }) => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scale = interpolate(entrance, [0, 1], [0.7, 1]);
  return (
    <div
      style={{
        minWidth: 160,
        padding: "18px 20px",
        border: `2px solid ${highlight ? BRAND.primary : BRAND.glassBorder}`,
        background: highlight ? `${BRAND.primary}14` : BRAND.glassBg,
        color: highlight ? BRAND.primary : BRAND.text,
        fontFamily: BRAND.font,
        fontWeight: 700,
        fontSize: 22,
        textAlign: "center",
        opacity: entrance,
        transform: `scale(${scale})`,
      }}
    >
      {label}
    </div>
  );
};

export const PocketBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio src={staticFile("audio/music/tech/investigations.mp3")} volume={MUSIC_VOLUME} />

    {/* Hook — real footage, HUD status updates exactly when "found" is said */}
    <Sequence from={hookStart} durationInFrames={D.hook}>
      <OffthreadVideo src={staticFile("video/pocket/hook.mp4")} />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <ScanlineOverlay theme={BRAND} opacity={0.3} />
      <HookHud />
      <Scrim />
      <KineticCaption
        lines={[
          "Meta launched a new app three days ago.",
          "They didn't announce it.",
          "A reverse engineer found it first.",
        ]}
        startFrame={0}
        totalDuration={D.hook}
        wordTimings={segment00Timing}
        position={{ x: 540, y: 1650 }}
        fontSize={32}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Problem — each element appears exactly when its phrase is spoken */}
    <Sequence from={problemStart} durationInFrames={D.problem}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />

      {/* "It's called Pocket." -> frame 0 */}
      <ElevatedImage src={img("meta-logo.png")} width={90} height={90} position={{ x: 540, y: 380 }} delay={0} />
      <PocketLabel delay={f(0.53)} />

      {/* "Generate a playable mini game from a text prompt," -> frame ~50 */}
      <TerminalPath nodes={[{ label: "Text Prompt" }, { label: "Mini-Game" }]} position={{ x: 540, y: 620 }} width={500} delay={f(1.67)} cycleFrames={70} theme={BRAND} />

      {/* "no code," -> frame ~126 */}
      <TerminalNode label="NO CODE NEEDED" position={{ x: 540, y: 900 }} color={BRAND.secondary} delay={f(4.2)} icon={Code2} theme={BRAND} />

      {/* "then share it in a scrollable feed." -> frame ~160 */}
      <div style={{ position: "absolute", left: 540, top: 1150, transform: "translate(-50%, -50%)", display: "flex", gap: 24 }}>
        <ElevatedImage src={img("appstore-badge.svg")} width={168} height={56} background="#000" position={{ x: 0, y: 0 }} delay={f(5.34)} />
        <ElevatedImage src={img("googleplay-badge.svg")} width={190} height={56} background="#000" position={{ x: 214, y: 0 }} delay={f(5.34) + 6} />
      </div>

      <KineticCaption
        lines={[
          "It's called Pocket. Generate a playable mini",
          "game from a text prompt, no code,",
          "then share it in a scrollable feed.",
        ]}
        startFrame={0}
        totalDuration={D.problem}
        wordTimings={segment01Timing}
        position={{ x: 540, y: 1700 }}
        fontSize={30}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Explain — path progress driven by real word timestamps, not an autonomous loop */}
    <Sequence from={explainStart} durationInFrames={D.explain}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <ExplainPath />
      {/* "635,000" -> frame ~232, "98%" -> frame ~298 */}
      <Counter from={0} to={635000} suffix="" label="Gizmo lifetime installs" position={{ x: 300, y: 1000 }} fontSize={46} color={BRAND.primary} delay={f(7.73)} theme={BRAND} />
      <Counter from={0} to={98} suffix="%" label="Positive sentiment" position={{ x: 780, y: 1000 }} fontSize={46} color={BRAND.secondary} delay={f(9.94)} theme={BRAND} />
      <KineticCaption
        lines={[
          "Not built from scratch. Meta acquired the team",
          "behind Gizmo, ex Snapchat engineers, earlier this year.",
          "Gizmo already had 635,000 installs and 98% positive sentiment.",
          "Pocket is that same idea, rebuilt under Meta's roof.",
        ]}
        startFrame={0}
        totalDuration={D.explain}
        wordTimings={segment02Timing}
        position={{ x: 540, y: 1700 }}
        fontSize={27}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Impact — each app box lands exactly when it's named */}
    <Sequence from={impactStart} durationInFrames={D.impact}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <ElevatedImage src={img("meta-logo.png")} width={90} height={90} position={{ x: 540, y: 340 }} delay={f(0.44)} />
      <div style={{ position: "absolute", left: 540, top: 600, transform: "translate(-50%, -50%)", display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", width: 700 }}>
        <AppBox label="Pocket" highlight delay={f(0.44)} />
        <AppBox label="Meta AI" delay={f(3.04)} />
        <AppBox label="Vibes" delay={f(3.69)} />
        <AppBox label="Edits" delay={f(4.44)} />
      </div>
      <KineticCaption
        lines={[
          "This is the fourth AI creation app",
          "Meta's shipped this way, after Meta AI, Vibes, and Edits.",
          "Quietly launch, no fanfare, let it find its audience.",
        ]}
        startFrame={0}
        totalDuration={D.impact}
        wordTimings={segment03Timing}
        position={{ x: 540, y: 1700 }}
        fontSize={28}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Outro */}
    <Sequence from={outroStart} durationInFrames={D.outro}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Outro
        takeaway="Most people won't notice until someone reverse engineers it."
        cta="Follow for the next one"
        duration={D.outro}
        theme={BRAND}
      />
    </Sequence>
  </AbsoluteFill>
);

// "searching..." until the word "found" is actually spoken (5.92s), then "FOUND"
const HookHud: React.FC = () => {
  const frame = useCurrentFrame();
  const found = frame >= f(5.92);
  return (
    <TerminalHUD label="LINK" value={found ? "found" : "searching..."} corner="tr" delay={5} theme={BRAND} />
  );
};

const PocketLabel: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame - delay, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 540,
        top: 470,
        transform: "translateX(-50%)",
        color: BRAND.primary,
        fontFamily: BRAND.font,
        fontSize: 34,
        fontWeight: 700,
        opacity: entrance,
      }}
    >
      POCKET
    </div>
  );
};

// Timeline progress driven by the exact seconds each word is spoken —
// Meta -> Acquired -> Gizmo -> ex-Snapchat -> Pocket in speech order
// (not narrative order: "Meta acquired ... Gizmo, ex Snapchat ... Pocket").
const ExplainPath: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [f(1.51), f(1.83), f(3.16), f(4.37), f(12.14)],
    [0, 0.25, 0.5, 0.75, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <TerminalPath
      nodes={[{ label: "Meta" }, { label: "Acquired" }, { label: "Gizmo" }, { label: "ex-Snapchat" }, { label: "Pocket" }]}
      position={{ x: 540, y: 520 }}
      width={940}
      delay={10}
      progressOverride={progress}
      theme={BRAND}
    />
  );
};
