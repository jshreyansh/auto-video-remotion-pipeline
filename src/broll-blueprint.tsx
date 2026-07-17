/**
 * B-Roll Blueprint — same narration as ExplainerBlueprint, but the visual
 * track is real stock footage (Pexels, public/video/broll/) cut together
 * instead of generated Engine.* graphics. Proves the pipeline can composite
 * real-life assets with narration, captions, and hard cuts, per the "real
 * assets first, talking-head later" direction.
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill } from "remotion";
import { KineticCaption } from "./components/kinetic-captions";

const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-12 / 20);

const vo = (segment: string) =>
  staticFile(`audio/explainer-blueprint/${segment}.wav`);
const clip = (name: string) => staticFile(`video/broll/${name}.mp4`);

// ─── Bottom scrim — keeps captions legible over real footage ───────────────

const Scrim = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(to bottom, rgba(0,0,0,0) 60%, rgba(0,0,0,0.75) 100%)",
    }}
  />
);

const Cut: React.FC<{ name: string; durationInFrames: number; from: number }> = ({
  name,
  durationInFrames,
  from,
}) => (
  <Sequence from={from} durationInFrames={durationInFrames}>
    <OffthreadVideo src={clip(name)} />
  </Sequence>
);

// ─── Duration map (frames @30fps) ───────────────────────────
// Video segments are the real clip lengths (public/video/broll/*.mp4,
// each already trimmed slightly longer than its narration segment).
// Narration durations: hook 4.95s, context 11.56s, explain 9.92s,
// impact 12.05s, outro 5.05s (same segment00-04.wav as ExplainerBlueprint).

const D = {
  hook: 165, // hook.mp4: 5.5s
  context1: 183, // context1.mp4: 6.1s
  context2: 183, // context2.mp4: 6.1s
  explain1: 159, // explain1.mp4: 5.3s
  explain2: 159, // explain2.mp4: 5.3s
  impact1: 189, // impact1.mp4: 6.3s
  impact2: 192, // impact2.mp4: 6.4s
  outro: 195, // outro.mp4: 6.5s
} as const;

const context = D.context1 + D.context2;
const explain = D.explain1 + D.explain2;
const impact = D.impact1 + D.impact2;

const hookStart = 0;
const contextStart = hookStart + D.hook;
const explainStart = contextStart + context;
const impactStart = explainStart + explain;
const outroStart = impactStart + impact;

export const DURATION = outroStart + D.outro;
export const FPS = 30;

// ─── Main Composition ───────────────────────────────────────

export const BRollBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio src={staticFile("audio/explainer-blueprint/music-bed.wav")} volume={MUSIC_VOLUME} />

    {/* Hook */}
    <Cut name="hook" from={hookStart} durationInFrames={D.hook} />
    <Sequence from={hookStart} durationInFrames={D.hook}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["What if the bottleneck isn't your team?", "It's your process."]}
        startFrame={0}
        totalDuration={D.hook}
        position={{ x: 540, y: 1650 }}
        fontSize={38}
      />
    </Sequence>

    {/* Context */}
    <Cut name="context1" from={contextStart} durationInFrames={D.context1} />
    <Cut name="context2" from={contextStart + D.context1} durationInFrames={D.context2} />
    <Sequence from={contextStart} durationInFrames={context}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["40% of the week goes to status meetings.", "Handoffs lose context every time."]}
        startFrame={0}
        totalDuration={context}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Explain */}
    <Cut name="explain1" from={explainStart} durationInFrames={D.explain1} />
    <Cut name="explain2" from={explainStart + D.explain1} durationInFrames={D.explain2} />
    <Sequence from={explainStart} durationInFrames={explain}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["One continuous flow, not four handoffs.", "Triaged, routed, tracked until shipped."]}
        startFrame={0}
        totalDuration={explain}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Impact */}
    <Cut name="impact1" from={impactStart} durationInFrames={D.impact1} />
    <Cut name="impact2" from={impactStart + D.impact1} durationInFrames={D.impact2} />
    <Sequence from={impactStart} durationInFrames={impact}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["Cycle time down 63%.", "Team capacity up 4x."]}
        startFrame={0}
        totalDuration={impact}
        position={{ x: 540, y: 1650 }}
        fontSize={38}
      />
    </Sequence>

    {/* Outro */}
    <Cut name="outro" from={outroStart} durationInFrames={D.outro} />
    <Sequence from={outroStart} durationInFrames={D.outro}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["Fix the process.", "Start your free trial today."]}
        startFrame={0}
        totalDuration={D.outro}
        position={{ x: 540, y: 1650 }}
        fontSize={38}
      />
    </Sequence>
  </AbsoluteFill>
);
