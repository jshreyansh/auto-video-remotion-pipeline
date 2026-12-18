/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~31:49-31:57). Fair-use commentary excerpt. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-8x-cheaper-opus-words.json";

export const FPS = 30;
export const DURATION = 268;

const LINES = [
  "right now new Spark is I think eight",
  "x cheaper than Opus so so if you",
  "convert that to Opus dollars uh it's a",
  "lot more but",
];

export const ClipWang8xCheaperOpus: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-8x-cheaper-opus.mp4")}
    headline={
      <>
        ALEXANDR WANG: META’S NEW MODEL IS <span style={{ color: "#ff5a1f" }}>8X CHEAPER THAN OPUS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
