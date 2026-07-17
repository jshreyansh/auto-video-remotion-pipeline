/**
 * How Mobile Calls Work — Terminal / Data-Dense brand system
 * (src/components/terminal.tsx), chosen from design/brand-system-options.html
 * as the unified default going forward. Monospace throughout, functional
 * signal colors, precise linear motion. Real B-roll for the hook, Terminal
 * components for the body.
 *
 * Captions use real per-word timestamps from Cartesia's WebSocket API
 * (scripts/cartesia_tts_timestamps.py) via KineticCaption's wordTimings —
 * `lines` below must stay a verbatim, in-order breakdown of
 * scripts/mobile-call-narration.txt (word-for-word, including punctuation)
 * since words are matched to timings positionally.
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill } from "remotion";
import { KineticCaption } from "./components/kinetic-captions";
import { Counter, Outro } from "./components/modcontv2";
import { TERMINAL_THEME, TerminalNode, TerminalPath, TerminalWaveform, TerminalEndpoint, TerminalError, ScanlineOverlay, TerminalHUD } from "./components/terminal";
import segment00Timing from "../public/audio/mobile-call/segment00.json";
import segment01Timing from "../public/audio/mobile-call/segment01.json";
import segment02Timing from "../public/audio/mobile-call/segment02.json";
import segment03Timing from "../public/audio/mobile-call/segment03.json";

const BRAND = { ...TERMINAL_THEME };
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-12 / 20);

const vo = (segment: string) => staticFile(`audio/mobile-call/${segment}.wav`);

const Scrim = () => (
  <AbsoluteFill
    style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }}
  />
);

const DarkBg = () => <AbsoluteFill style={{ backgroundColor: BRAND.bg }} />;

// ─── Duration map (frames @30fps) ───────────────────────────
// Narration (re-generated via generate-voiceover.sh --provider cartesia,
// real durations from Cartesia): hook 8.36s, problem 7.20s, explain 14.12s,
// impact 13.47s, outro 4.18s. Hook video is real B-roll
// (public/video/mobile-call/hook.mp4); everything after is Terminal-theme graphics.

const D = {
  hook: 255, // hook.mp4: 8.5s real footage (still covers 8.36s audio)
  problem: 236,
  explain: 454,
  impact: 435,
  outro: 156,
} as const;

const hookStart = 0;
const problemStart = hookStart + D.hook;
const explainStart = problemStart + D.problem;
const impactStart = explainStart + D.explain;
const outroStart = impactStart + D.impact;

export const DURATION = outroStart + D.outro;
export const FPS = 30;

export const MobileCallBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio
      src={staticFile("audio/music/tech/investigations.mp3")}
      volume={MUSIC_VOLUME}
    />

    {/* Hook — real footage */}
    <Sequence from={hookStart} durationInFrames={D.hook}>
      <OffthreadVideo src={staticFile("video/mobile-call/hook.mp4")} />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <ScanlineOverlay theme={BRAND} opacity={0.35} />
      <TerminalHUD label="LINK" value="searching..." corner="tr" delay={5} theme={BRAND} />
      <Scrim />
      <KineticCaption
        lines={[
          "When you call someone two minutes away,",
          "your voice might still travel to",
          "a switching center hundreds of miles away first.",
          "Even for a call across the street.",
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

    {/* Problem — no direct line */}
    <Sequence from={problemStart} durationInFrames={D.problem}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <TerminalEndpoint label="You" position={{ x: 320, y: 820 }} delay={10} theme={BRAND} />
      <TerminalEndpoint label="Them" position={{ x: 760, y: 820 }} delay={20} theme={BRAND} />
      <TerminalError position={{ x: 540, y: 820 }} delay={35} theme={BRAND} />
      <KineticCaption
        lines={[
          "It feels like your phone just connects to theirs.",
          "It doesn't. There's no direct line",
          "between two phones. There's never been one.",
        ]}
        startFrame={0}
        totalDuration={D.problem}
        wordTimings={segment01Timing}
        position={{ x: 540, y: 1650 }}
        fontSize={32}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Explain — the real chain */}
    <Sequence from={explainStart} durationInFrames={D.explain}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <TerminalNode label="NEAREST_TOWER" sublabel="radio link" position={{ x: 540, y: 590 }} delay={10} theme={BRAND} />
      <TerminalPath
        nodes={[{ label: "You" }, { label: "Tower" }, { label: "Core Network" }, { label: "Tower" }, { label: "Them" }]}
        position={{ x: 540, y: 960 }}
        width={920}
        delay={20}
        cycleFrames={140}
        theme={BRAND}
      />
      <KineticCaption
        lines={[
          "Your phone talks to the nearest cell tower over radio.",
          "That tower hands the call to the core network,",
          "which looks up exactly where the other phone is registered,",
          "which tower, which region.",
          "Only then does it get paged, ring, and pick up.",
        ]}
        startFrame={0}
        totalDuration={D.explain}
        wordTimings={segment02Timing}
        position={{ x: 540, y: 1650 }}
        fontSize={28}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Impact — voice as data */}
    <Sequence from={impactStart} durationInFrames={D.impact}>
      <DarkBg />
      <ScanlineOverlay theme={BRAND} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <TerminalWaveform position={{ x: 540, y: 760 }} delay={10} theme={BRAND} />
      <Counter
        from={0}
        to={480}
        suffix="ms"
        label="Edge to edge, typical"
        position={{ x: 540, y: 1020 }}
        fontSize={64}
        color={BRAND.primary}
        delay={40}
        theme={BRAND}
      />
      <KineticCaption
        lines={[
          "On modern networks, that entire call isn't even really",
          "a phone call anymore. It's voice broken into",
          "data packets, routed over the same kind of network",
          "your internet uses, reassembled in real time,",
          "under half a second, edge to edge.",
        ]}
        startFrame={0}
        totalDuration={D.impact}
        wordTimings={segment03Timing}
        position={{ x: 540, y: 1650 }}
        fontSize={28}
        theme={BRAND}
        flat
      />
    </Sequence>

    {/* Outro */}
    <Sequence from={outroStart} durationInFrames={D.outro}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Outro
        takeaway="Five systems. One ring."
        cta="Follow for the next build breakdown"
        duration={D.outro}
        theme={BRAND}
      />
    </Sequence>
  </AbsoluteFill>
);
