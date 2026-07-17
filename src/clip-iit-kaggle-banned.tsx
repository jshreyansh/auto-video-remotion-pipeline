/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~23.5s fair-use commentary excerpt.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "Gala competitions" -> "Kaggle competitions",
 * "high-frequency dating jobs" -> "high-frequency trading jobs".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-kaggle-banned-words.json";

export const FPS = 30;
export const DURATION = Math.round(23.5 * FPS);

const LINES = [
  "tell everyone about your history with",
  "Kaggle competitions, like how many of",
  "these did you do and like",
  "how much money did you make",
  "doing this? I did a lot",
  "of them I think I made",
  "a little like $50 ,000 or",
  "something that's how I landed to",
  "like one of the one of",
  "the one of the high -frequency",
  "trading jobs I gamed it so",
  "much that they banned me yeah",
  "I yeah we I gamed a",
  "lot of that thing yeah",
];

export const ClipIitKaggleBanned: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-kaggle-banned.mp4")}
    headline={
      <>
        HE MADE <span style={{ color: "#ff5a1f" }}>$50,000</span> GAMING COMPETITIONS — THEN GOT BANNED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
