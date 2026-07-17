/**
 * Perplexity Clip Lane #5. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~34s fair-use
 * commentary excerpt.
 *
 * A pure number-escalation hook (40 people -> $1-2B, 4,000 -> $200B,
 * 10,000 -> $2T) — closest match this batch has to the
 * highest-performing pattern in [[project_cliplane_viral_formula]],
 * a literal checkable ratio stated outright.
 *
 * Note: first ~1.4s of the raw cut (tail of the prior sentence,
 * "complexity and be like, Oh,") is intentionally left uncaptioned as
 * brief lead-in, same pattern as other clips whose cut boundary lands
 * mid-breath.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-headcount-ratio-words.json";

export const FPS = 30;
export const DURATION = Math.round(34.0 * FPS);

const LINES = [
  "like with 400 people, um,",
  "you can build like a",
  "multi, like, like, I don't",
  "know, like 20 billion, 20",
  "billion dollar company. Um, and",
  "so that means with like",
  "40 people, I could probably",
  "build a billion dollar or",
  "two billion dollar company, you",
  "know, and that, that's totally",
  "doable, totally doable. And, um,",
  "and, and so for us,",
  "maybe that means with 4,000",
  "people, we could be worth",
  "200 billion. We could be",
  "worth two trillion dollars with",
  "like 10,000 people.",
];

export const ClipPerplexityHeadcountRatio: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-headcount-ratio.mp4")}
    headline={
      <>
        HOW MANY PEOPLE DOES IT TAKE TO BUILD A <span style={{ color: "#ff5a1f" }}>$1 BILLION COMPANY?</span> JUST 40
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);
