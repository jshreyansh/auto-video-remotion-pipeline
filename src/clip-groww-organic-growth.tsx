/**
 * Y Combinator clip-lane batch #1 (Groww). Source: "Groww: If Your Customers
 * Don't Love It or Hate It, You've Already Lost" (Y Combinator, Lalit Keshre),
 * https://youtu.be/ObBAxL2dFzw. ~20s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "onyx" -> "organic" (both instances).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/groww-organic-growth-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.3 * FPS);

const LINES = [
  "How much of your growth",
  "early on was people talking",
  "about it with other people",
  "versus you having to go",
  "out there and sort of",
  "spend? Almost, almost 100%. Wow.",
  "Right. It was like fully",
  "organic. By the way, even",
  "today, for example, right, most",
  "of our growth is organic",
  "growth. Most of it is",
  "word of mouth. Like all the...",
];

export const ClipGrowwOrganicGrowth: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/groww-organic-growth.mp4")}
    headline={
      <>
        GROWW NEVER PAID TO ACQUIRE <span style={{ color: "#ff5a1f" }}>A SINGLE CUSTOMER</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
