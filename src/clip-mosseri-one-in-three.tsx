/**
 * Adam Mosseri (Instagram) on Lenny's Podcast Clip Lane #4. Source: "Adam
 * Mosseri: Building Instagram for an AI world" (Lenny's Podcast),
 * https://youtu.be/yQ_EWmtfWvQ, 68:29 total. ~27s fair-use commentary
 * excerpt (~0.7% of source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline: the host's own intro stat ("one in every
 * three people alive") is a genuinely mind-blowing number about the exact
 * app our audience uses daily — framed as a guess-the-app curiosity gap
 * rather than naming Instagram up front.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/mosseri-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(27.0 * FPS);

const LINES = [
  "Today, my guest is Adam Masseri, head of",
  "Instagram. Over three billion people use Instagram monthly.",
  "That's one in every three people alive.",
  "It boggles the mind. Prior to Instagram, Adam",
  "designed and led the early Facebook news feed.",
  "He also ran the team that built the",
  "Facebook ranking algorithm. And eight years ago, he",
  "took over Instagram from its founders, Kevin Systrom",
  "and Mike Krieger. He's a designer, turned product",
  "manager, turned leader of Instagram.",
];

export const ClipMosseriOneInThree: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/mosseri-clip4.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>1 IN 3</span> PEOPLE ON EARTH USE THIS APP EVERY MONTH
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
