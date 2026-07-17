/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~24s fair-use commentary excerpt. This is
 * the video's own title thesis - the central idea of the whole talk.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-love-or-hate-words.json";

export const FPS = 30;
export const DURATION = Math.round(24.4 * FPS);

const LINES = [
  "when we launch any feature",
  "or something and I tell",
  "my team that I should",
  "start getting two kinds of",
  "messages, either two kinds of",
  "messages. Some people should say,",
  "oh, this is just awesome.",
  "I love it. Or they",
  "should say, this is terrible.",
  "I hate it, right? Both",
  "of these are okay. If",
  "it is don't care, that",
  "is the problem, right? Because",
  "then it means that customers",
  "does not care about what",
  "you launched.",
];

export const ClipGrowwLoveOrHate: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-love-or-hate.mp4")}
    headline={
      <>
        IF YOUR CUSTOMERS <span style={{ color: "#ff5a1f" }}>DON'T LOVE IT OR HATE IT</span>, YOU'VE ALREADY LOST
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
