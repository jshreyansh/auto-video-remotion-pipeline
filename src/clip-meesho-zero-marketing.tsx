/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~28s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "cool pain point" -> "core pain point".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-zero-marketing-words.json";

export const FPS = 30;
export const DURATION = Math.round(28.8 * FPS);

const LINES = [
  "whatever it felt like. Yeah so",
  "for the next 10 months we",
  "spent zero rupees on marketing ever",
  "because we did not have money.",
  "As I said like money was",
  "the biggest constraint we had so",
  "we never had money until we",
  "get to series A. We doubled",
  "every single month to organic discovery",
  "and like very high retention. Wow.",
  "And it's like people coming to",
  "your app and they keep complaining",
  "you don't have this feature you",
  "don't have that feature and they",
  "still use your app like 15",
  "or 20 times a day. Wow.",
  "Because you're solving such a core",
  "pain point for them.",
];

export const ClipMeeshoZeroMarketing: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-zero-marketing.mp4")}
    headline={
      <>
        MEESHO SPENT <span style={{ color: "#ff5a1f" }}>$0 ON MARKETING</span> FOR 10 MONTHS AND DOUBLED EVERY MONTH
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
