/**
 * Dario Amodei Clip Lane #1. Source: "Inside the Mind of Anthropic CEO
 * Dario Amodei | The Circuit | Extended Interview" (Bloomberg Originals),
 * https://youtu.be/x2VHFgyawPE, 70:04 total. ~68s fair-use commentary
 * excerpt (~1.6% of source) per docs/CLIP_LANE_WORKFLOW.md - two
 * non-contiguous ranges (the spaceship time-dilation analogy for what
 * AI progress feels like, jump-cut to the "smooth exponential ... zoom,
 * it goes crazy" bit a couple minutes later) - same jump-cut approach
 * used for earlier multi-range clips. Picked as the philosophical/
 * personal opener for the batch, next to the cybersecurity, jobs,
 * existential-risk, and compute-math clips in the same set.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/dario-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(67.69 * FPS);

const LINES = [
  "It is all moving so fast. How",
  "does it feel on the inside? It's",
  "this feeling of like the exponential, like,",
  "you know, suppose you were to accelerate",
  "away from Earth on a spaceship at",
  "relativistic speed. The way special relativity works",
  "is, you know, you go to sleep",
  "and you wake up and two days",
  "have gone by on Earth, and so",
  "you have to deal with two days",
  "in one day, and then you go",
  "to sleep, and then because you've continued",
  "to accelerate, three days have gone by",
  "on Earth, and then the next day",
  "and four days have gone by, and",
  "that's a little bit what it feels",
  "like. Certainly the whole time at Anthropic",
  "is that there's this kind of smooth",
  "exponential, and the experience of the smooth",
  "exponential is nothing's happening, nothing's happening, nothing's",
  "happening, little things happen and then Zoom,",
  "it goes crazy. That's the experience of",
  "the world. That's the experience of the",
  "scale of the company compared to the",
  "other companies and compared to the world.",
  "So, you know, I was watching this",
  "graph for a while and I said,",
  "oh yeah, we'll probably become the AI",
  "company with, you know, the most revenue",
  "and the most valuation sometime around this",
  "time and indeed it has happened, so",
  "in one sense I'm not surprised because",
  "there's just a smooth line on the",
  "graph.",
];

export const ClipDarioExponential: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/dario-clip1.mp4")}
    headline={
      <>
        WHAT DOES LIVING INSIDE AN AI <span style={{ color: "#ff5a1f" }}>EXPONENTIAL</span> ACTUALLY FEEL LIKE?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BLOOMBERG ORIGINALS · YOUTUBE"
  />
);
