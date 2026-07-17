/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~16.6s
 * fair-use commentary excerpt - the video's own cold-open thesis.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "audit" -> "Aadit" (founder's name).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-first-principles-words.json";

export const FPS = 30;
export const DURATION = Math.round(16.6 * FPS);

const LINES = [
  "and you just remove all the",
  "laws of physics, and you just",
  "think from first principles, what's the",
  "most extreme, positive customer experience you",
  "can give? And you start from",
  "there, and then you work backwards",
  "from how can I make that",
  "possible? So Aadit.",
];

export const ClipZeptoFirstPrinciples: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-first-principles.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>REMOVE THE LAWS OF PHYSICS</span> — WHAT'S THE BEST YOU COULD GIVE A CUSTOMER?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
