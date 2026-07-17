/**
 * Kunal Shah Clip Lane #4. Source: "Kunal Shah on winning in India,
 * second-order thinking, the philosophy of startups, and more" (Lenny's
 * Podcast), https://www.youtube.com/watch?v=EgBOVDzUUAA, 78:57 total.
 * ~41s fair-use commentary excerpt (~0.9% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - the crocodile analogy for why chasing
 * "big displacement" beats being busy, ending on Kunal's definition of
 * a predator. Picked as the nature-analogy/business-wisdom entry - a
 * single vivid image carrying the whole idea, distinct in register from
 * the framework, cultural-fact, and contrarian-take clips in this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunal-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(41.06 * FPS);

const LINES = [
  "But if you notice extraordinary successful",
  "people, they will have a lot",
  "more content to talk about every",
  "month, every quarter, because they are",
  "obsessed about making that big displacement",
  "and does not come by being",
  "busy. And that's another thing where",
  "you cannot chase the big thing.",
  "You don't see a crocodile being",
  "busy. You see a crocodile just",
  "waiting patiently at the watering hole",
  "for that best meal and have",
  "the deadliest bite for that. So",
  "the beautiful definition of predators I",
  "read was the one who burns",
  "the least amount of calories to",
  "earn the most amount of calories.",
];

export const ClipKunalPredatorLesson: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunal-clip4.mp4")}
    headline={
      <>
        WHAT MAKES A <span style={{ color: "#ff5a1f" }}>PREDATOR</span> DIFFERENT FROM EVERYONE ELSE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
