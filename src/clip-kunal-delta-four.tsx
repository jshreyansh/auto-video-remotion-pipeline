/**
 * Kunal Shah Clip Lane #1. Source: "Kunal Shah on winning in India,
 * second-order thinking, the philosophy of startups, and more" (Lenny's
 * Podcast), https://www.youtube.com/watch?v=EgBOVDzUUAA, 78:57 total.
 * ~61s fair-use commentary excerpt (~1.3% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - Kunal's "Delta 4" framework for why some
 * products go viral for free and others can't buy attention. Picked as
 * the tactical/framework entry in the batch - concrete, numeric, and
 * immediately applicable, next to the cultural-surprise, contrarian,
 * nature-analogy, and provocative-question clips in the same set.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunal-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(61.2 * FPS);

const LINES = [
  "Yeah. Give a cab like three",
  "and an Uber like a nine.",
  "Yeah. So every time you see",
  "that the product efficiency delta is",
  "greater than equal to four, three",
  "things happen. It is irreversible. Second",
  "is that you have very high",
  "tolerance for it to fail. If",
  "Uber fails a little bit, you",
  "would say, Oh my God, that",
  "I'm going to like really stop",
  "using it. No. And the third",
  "thing is that I call it",
  "the UBP, the unique, brag worthy",
  "proposition. So every time humans unlock",
  "a delta for product or service,",
  "they cannot stop talking or sharing",
  "about it. And therefore, all delta",
  "for products will naturally have lower",
  "tax or sometimes zero tax because",
  "people humans and think about how",
  "you discovered Uber definitely not through",
  "an ad, definitely not through some",
  "performance marketing here and there. Somebody",
  "showed you the demo and you",
  "were like, my God, this is",
  "crazy.",
];

export const ClipKunalDeltaFour: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunal-clip1.mp4")}
    headline={
      <>
        THE <span style={{ color: "#ff5a1f" }}>DELTA 4</span> RULE THAT DECIDES IF YOUR PRODUCT WILL WIN
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
