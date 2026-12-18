/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~23:05-23:22).
 * ~16.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 *
 * Music volume lowered further than the shared -20dB default (same
 * direction as clip-thiel-airlines-google.tsx, 2026-07-31): this excerpt
 * is a lecture-hall stage recording, not a close-mic'd interview, so the
 * music bed needed to sit further back than usual.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/thiel-last-mover-words.json";

export const FPS = 30;
export const DURATION = 494;

const LINES = [
  "you want to be the last mover you",
  "want to be the last company in a",
  "category those are the ones that are really",
  "valuable Microsoft was the last operating system at",
  "least for many decades uh Google is the",
  "last search engine Facebook will be valuable if",
  "it turns out to be the last social",
  "networking site and",
];

export const ClipThielLastMover: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-last-mover.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL: <span style={{ color: "#ff5a1f" }}>"YOU WANT TO BE THE LAST MOVER"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "LAST MOVER, NOT FIRST", def: "Thiel's reframe of the classic 'first-mover advantage' — Microsoft, Google, and Facebook won by becoming the LAST company standing in their category", startSeconds: 1, durationSeconds: 10 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
