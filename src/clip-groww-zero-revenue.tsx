/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~37s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-zero-revenue-words.json";

export const FPS = 30;
export const DURATION = Math.round(37.4 * FPS);

const LINES = [
  "And then this is how",
  "we thought, I mean, back",
  "many years back that, you",
  "know, if we look around",
  "the world, and if you",
  "look about, look all the",
  "consumer products, if a product",
  "has very low CAC, which",
  "is like almost organic zero",
  "CAC, you can say, if",
  "it has very high retention,",
  "if it has very high",
  "engagement, and very high customer",
  "love. And another thing is,",
  "if you're moving a lot",
  "of money, right, it's kind",
  "of very hard to find",
  "a company that does not",
  "make money. So we took",
  "this bet for first four",
  "years, we were like a",
  "zero revenue company. And then",
];

export const ClipGrowwZeroRevenue: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-zero-revenue.mp4")}
    headline={
      <>
        WHY GROWW MADE <span style={{ color: "#ff5a1f" }}>$0 IN REVENUE FOR 4 YEARS</span> ON PURPOSE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "CAC",
      def: "Customer Acquisition Cost — what it costs you to win one paying customer",
      startSeconds: 6,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
