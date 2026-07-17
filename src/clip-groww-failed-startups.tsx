/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~23s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-failed-startups-words.json";

export const FPS = 30;
export const DURATION = Math.round(23.0 * FPS);

const LINES = [
  "you kind of arrive at that. By",
  "the way, Grow is not my first",
  "startup. It is my second startup. And",
  "if you count my student startup, it",
  "will be like a third startup, right?",
  "And all of them failed before. Even",
  "Grow, the first idea that we started",
  "with actually failed, which was something very",
  "different from what you see grow today,",
  "right? And what we started with was",
  "like a",
];

export const ClipGrowwFailedStartups: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-failed-startups.mp4")}
    headline={
      <>
        HIS FIRST <span style={{ color: "#ff5a1f" }}>2 STARTUPS FAILED</span> BEFORE HE BUILT A PUBLIC COMPANY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
