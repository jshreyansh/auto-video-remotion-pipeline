/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~26s fair-use commentary excerpt - this is
 * the video's own cold-open flash-forward moment.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-number-one-words.json";

export const FPS = 30;
export const DURATION = Math.round(26.3 * FPS);

const LINES = [
  "your existing business and start a",
  "new one, we did it, and",
  "I remember it was mid of",
  "2021. So July, 5th July 2021,",
  "we launched our app, we went",
  "number one in the shopping section",
  "of Android Play Store in India,",
  "today's 2026, every day since then,",
  "we've been the number one shopping",
  "app on Android Play Store, holy",
  "crap, every single day.",
];

export const ClipMeeshoNumberOne: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-number-one.mp4")}
    headline={
      <>
        MEESHO HAS BEEN THE <span style={{ color: "#ff5a1f" }}>#1 SHOPPING APP</span> EVERY SINGLE DAY SINCE 2021
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
