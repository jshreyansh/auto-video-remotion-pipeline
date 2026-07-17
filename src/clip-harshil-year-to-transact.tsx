/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~20.1s fair-use commentary excerpt.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "transition" -> "transaction" (both instances).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-year-to-transact-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.1 * FPS);

const LINES = [
  "to build into payments. We applied",
  "to YC. We got into YC.",
  "We spent the three months of",
  "YC without doing single live transaction,",
  "because we didn't get an approval",
  "from the partners. So we got",
  "an in -principle approval before YC.",
  "It took us a year after",
  "that to do a first live",
  "transaction. Now, very few businesses in",
  "the tech world have that kind",
  "of a gestation period. Most tech",
  "businesses, you can start with.",
];

export const ClipHarshilYearToTransact: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-year-to-transact.mp4")}
    headline={
      <>
        IT TOOK RAZORPAY <span style={{ color: "#ff5a1f" }}>A FULL YEAR</span> AFTER YC TO GET ONE TRANSACTION
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
