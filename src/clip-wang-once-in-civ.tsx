/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~10:14-10:26). Fair-use commentary excerpt with definition-card commentary layer, explaining the reference in Wang's own words for viewers new to it. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-once-in-civ-words.json";

export const FPS = 30;
export const DURATION = 367;

const LINES = [
  "once in a civilization opportunity to be a",
  "dreamer and to have a vision and to",
  "have ambition and to impose a view of",
  "how the future world should look by building",
  "something amazing. Um",
];

export const ClipWangOnceInCiv: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-once-in-civ.mp4")}
    headline={
      <>
        ALEXANDR WANG: THIS IS A <span style={{ color: "#ff5a1f" }}>ONCE-IN-A-CIVILIZATION OPPORTUNITY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "ONCE-IN-A-CIVILIZATION", def: "Wang's framing for right now: enough AI progress already exists to reshape decades of the economy — even if the models never got any better than they are today.", startSeconds: 1.2, durationSeconds: 9 }}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
