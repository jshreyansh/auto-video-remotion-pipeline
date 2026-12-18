/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~19:28-19:53).
 * ~24.9s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/thiel-anna-karenina-words.json";

export const FPS = 30;
export const DURATION = 748;

const LINES = [
  "the opening the opening line in um Anna",
  "Ken is that all happy companies sorry all",
  "happy families all happy families are alike all",
  "unhappy families are unhappy in their own special",
  "way and the opposite is true in business",
  "where I think all happy companies are different",
  "because they're doing something very unique all unhappy",
  "companies are alike because they fail to escape",
  "the essential sameness that is competition",
];

export const ClipThielAnnaKarenina: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-anna-karenina.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL FLIPS TOLSTOY TO EXPLAIN BUSINESS: <span style={{ color: "#ff5a1f" }}>"ALL UNHAPPY COMPANIES ARE ALIKE"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "ANNA KARENINA, INVERTED", def: "Tolstoy: happy families are alike, unhappy ones are unique. Thiel argues the opposite is true in business — sameness (competition) is what kills you", startSeconds: 1, durationSeconds: 11 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
