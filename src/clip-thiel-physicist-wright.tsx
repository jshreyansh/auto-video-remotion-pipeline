/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~30:17-30:44).
 * ~27.3s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/thiel-physicist-wright-words.json";

export const FPS = 30;
export const DURATION = 818;

const LINES = [
  "there are entire sectors where people didn't capture",
  "anything so you you're the smartest physicist of",
  "the 20th century you come up with special",
  "relativity you come up with general relativity you",
  "don't get to be a billionaire you don't",
  "even get to be a millionaire um it",
  "just it just somehow doesn't work that way",
  "um the railroads incredibly valuable most of them",
  "just went bankrupt because it was too much",
  "competition um right Brothers um you fly the",
  "first plane you don't make any money",
];

export const ClipThielPhysicistWright: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-physicist-wright.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL: EVEN <span style={{ color: "#ff5a1f" }}>EINSTEIN AND THE WRIGHT BROTHERS</span> DIDN'T GET RICH OFF THEIR BREAKTHROUGHS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "\"Y = 0%\"", def: "Thiel's formula: creating value (X) and capturing value (Y) are separate — science and early aviation created massive X, but captured almost none of it", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
