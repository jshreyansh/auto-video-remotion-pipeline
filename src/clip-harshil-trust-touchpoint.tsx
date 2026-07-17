/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~12.1s fair-use commentary excerpt - the
 * video's own cold open.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-trust-touchpoint-words.json";

export const FPS = 30;
export const DURATION = Math.round(12.1 * FPS);

const LINES = [
  "The trust, at the end of",
  "the day, nothing replaces the human",
  "touch point of trust, right? You",
  "pick up the phone, you call,",
  "even today, like, just having a",
  "human on the other side saying",
  "that, yes, I am with you,",
  "I am managing it, gives a",
  "lot of trust.",
];

export const ClipHarshilTrustTouchpoint: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-trust-touchpoint.mp4")}
    headline={
      <>
        RAZORPAY'S CEO: <span style={{ color: "#ff5a1f" }}>NOTHING REPLACES</span> A HUMAN ON THE PHONE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
