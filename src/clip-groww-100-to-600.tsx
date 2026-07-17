/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~20s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-100-to-600-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.0 * FPS);

const LINES = [
  "And we launched it, we",
  "thought, okay, like, if we",
  "get like 100 customers in",
  "this month, I think we",
  "will be happy. And then",
  "we got 600 customers. So",
  "we got a very strong",
  "feeling about this PMF, what",
  "is product market fit, right?",
  "That I think customers are",
  "liking something. And then.",
];

export const ClipGrowwHundredToSixHundred: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-100-to-600.mp4")}
    headline={
      <>
        HE EXPECTED <span style={{ color: "#ff5a1f" }}>100 CUSTOMERS</span>. HE GOT <span style={{ color: "#ff5a1f" }}>600</span>.
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "PMF",
      def: "Product-Market Fit — when customers want what you built badly enough on their own",
      startSeconds: 6,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
