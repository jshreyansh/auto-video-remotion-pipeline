/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~38:44-39:01).
 * ~17.0s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/thiel-movie-star-stat-words.json";

export const FPS = 30;
export const DURATION = 510;

const LINES = [
  "it's not that there is wisdom in crowds",
  "it's not when lots of people are trying",
  "to do something that that's proof of uh",
  "it being valuable I think it's when lots",
  "of people are trying to do something that",
  "is often um that is often proof of",
  "insanity there 20,000 people a year who move",
  "to Los Angeles to become movie stars about",
  "20 of them make it",
];

export const ClipThielMovieStarStat: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-movie-star-stat.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL: <span style={{ color: "#ff5a1f" }}>20,000 PEOPLE MOVE TO LA TO BECOME MOVIE STARS</span> — ABOUT 20 MAKE IT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "COMPETITION AS INSANITY", def: "Thiel's contrarian claim: when everyone is chasing the same thing, that's not proof it's valuable — it's often proof of mass delusion", startSeconds: 1, durationSeconds: 10 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
