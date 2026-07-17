/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~21.9s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "total GME" -> "total GMV" (Gross Merchandise
 * Value).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-60b-to-180b-words.json";

export const FPS = 30;
export const DURATION = Math.round(21.9 * FPS);

const LINES = [
  "So India is a massive opportunity",
  "today, but in 2014 -2015 if",
  "you looked at India, India like",
  "the payment volume was $60 billion,",
  "right, the total GMV. That's what",
  "I put in my business plan.",
  "My YC application, I put the",
  "payments market of India is $60",
  "billion. Today, Razorpay alone does $180",
  "billion, right? So that is the",
  "way the market has grown in",
  "the last 10 years, right? So",
  "it's so hard.",
];

export const ClipHarshil60bTo180b: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-60b-to-180b.mp4")}
    headline={
      <>
        HE PREDICTED A <span style={{ color: "#ff5a1f" }}>$60B MARKET</span>. RAZORPAY ALONE NOW DOES $180B
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
