/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~22:18-22:41). Fair-use commentary excerpt with definition-card commentary layer, explaining the reference in Wang's own words for viewers new to it. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-vision-scarce-words.json";

export const FPS = 30;
export const DURATION = 702;

const LINES = [
  "the scarce resource isn't going to be intelligence",
  "or agency. I really think it's going to",
  "be vision and ambition. It's like, do you",
  "have a clear view of what you want",
  "the world to look like in the future?",
  "What is the like one way in which",
  "you want to put your finger on the",
  "scale for how the future of the world",
  "will develop and how the how the world",
  "will look like in 5 to 10 years",
  "that it does not look like today? And",
  "do you have the",
];

export const ClipWangVisionScarce: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-vision-scarce.mp4")}
    headline={
      <>
        ALEXANDR WANG: INTELLIGENCE IS ABOUT TO BE ABUNDANT — <span style={{ color: "#ff5a1f" }}>VISION WON’T BE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "VISION > INTELLIGENCE", def: "Wang's bet on what becomes scarce once AI makes intelligence and agency abundant: a clear, specific vision of the future — and the ambition to build it.", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
