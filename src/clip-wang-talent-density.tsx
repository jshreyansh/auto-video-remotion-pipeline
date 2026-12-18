/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~14:20-14:34). Fair-use commentary excerpt with definition-card commentary layer, explaining the reference in Wang's own words for viewers new to it. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-talent-density-words.json";

export const FPS = 30;
export const DURATION = 438;

const LINES = [
  "talent density was incredibly important. That was the",
  "the core thing to bet on and um,",
  "like talent density is something that compounds naturally.",
  "Like the more talented people you have the",
  "more of the most most talented people want",
  "to join you. Um,",
];

export const ClipWangTalentDensity: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-talent-density.mp4")}
    headline={
      <>
        ALEXANDR WANG: THE ONE METRIC THAT REBUILT META’S AI LAB — <span style={{ color: "#ff5a1f" }}>TALENT DENSITY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "TALENT DENSITY", def: "Wang's core bet rebuilding Meta's frontier lab: the more genuinely talented people you already have, the more top talent wants to join — a compounding effect, not a hiring quota.", startSeconds: 1.5, durationSeconds: 11 }}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
