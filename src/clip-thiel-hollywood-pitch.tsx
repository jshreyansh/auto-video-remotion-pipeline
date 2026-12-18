/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~8:44-9:27).
 * ~43.1s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/thiel-hollywood-pitch-words.json";

export const FPS = 30;
export const DURATION = 1293;

const LINES = [
  "there's there's sort of a Hollywood version of",
  "this where uh the way movies always get",
  "pitched is you know okay it's like a",
  "college football star you know uh joins an",
  "elite group of hackers to um to catch",
  "the shark that killed his friend um sorry",
  "and so that's now that is a movie",
  "that has not yet been made but um",
  "but but the question is is is that",
  "the right category or is the correct category",
  "it's just another movie in which case you",
  "know there are lots of those it's super",
  "competitive incredibly hard to make money no one",
  "ever makes money in Hollywood uh doing movies",
  "or it's really really hard",
];

export const ClipThielHollywoodPitch: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-hollywood-pitch.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL ON HOW MOVIES GET PITCHED: <span style={{ color: "#ff5a1f" }}>"NO ONE EVER MAKES MONEY IN HOLLYWOOD"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE INTERSECTION LIE", def: "Thiel's term for describing your business as impossibly niche (a British restaurant in Palo Alto) to hide that it's actually just another crowded, unprofitable category", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
