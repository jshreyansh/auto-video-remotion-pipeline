/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~21:09-21:19). Fair-use commentary excerpt. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-cats-digital-god-words.json";

export const FPS = 30;
export const DURATION = 295;

const LINES = [
  "a decade ago, the best AI models could",
  "recognize cats in YouTube videos. And now, you",
  "know, we're talking to um you know, a",
  "digital god",
];

export const ClipWangCatsDigitalGod: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-cats-digital-god.mp4")}
    headline={
      <>
        ALEXANDR WANG: FROM COUNTING CATS TO TALKING TO A <span style={{ color: "#ff5a1f" }}>DIGITAL GOD — IN ONE DECADE</span>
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
