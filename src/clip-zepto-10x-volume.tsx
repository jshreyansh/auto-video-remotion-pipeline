/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~25.1s
 * fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-10x-volume-words.json";

export const FPS = 30;
export const DURATION = Math.round(25.1 * FPS);

const LINES = [
  "the speed and the quality incrementally,",
  "the selection incrementally, the pricing incrementally.",
  "There'll be like a little bit",
  "of an improvement here or there.",
  "But we saw 10X, like the",
  "one neighborhood where we were doing",
  "a dark store versus all the",
  "other neighborhoods that we were doing",
  "just mom and pop shop delivery.",
  "The one area where we were",
  "doing it from a dark store",
  "had three, four times the volume",
  "of the rest of the city",
  "for us, and so we said,",
  "wow, there's really like a lot",
  "of customer demand here. And so",
  "that's when we made the pivot",
  "saying that we need to control",
  "the customer.",
];

export const ClipZepto10xVolume: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-10x-volume.mp4")}
    headline={
      <>
        ONE NEIGHBORHOOD HAD <span style={{ color: "#ff5a1f" }}>10X THE ORDERS</span> — SAME CITY, ONE CHANGE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
