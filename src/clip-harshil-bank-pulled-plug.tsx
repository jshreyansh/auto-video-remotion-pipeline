/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~37.1s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "completely shocked our platform" ->
 * "completely stopped our platform".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-bank-pulled-plug-words.json";

export const FPS = 30;
export const DURATION = Math.round(37.1 * FPS);

const LINES = [
  "day the bank that had enabled",
  "us pulled the plug. They said",
  "like there were some issues, some",
  "one customer did a complaint and",
  "they said we can't support you",
  "anymore and they completely stopped our",
  "platform. We had at least 50",
  "customers live, merchants live who were",
  "using us for payments and one",
  "day all of them were shut",
  "because the bank pulled the plug.",
  "Now this is like the like",
  "it's the hardest place you can",
  "be in a payments business because",
  "your customers want to collect money.",
  "Somebody has finally agreed that they",
  "want to use a small payment",
  "gateway like you to accept your",
  "money and now you have to",
  "tell them that hey your business",
  "is shut because our bank pulled",
  "the plug and I think that",
];

export const ClipHarshilBankPulledPlug: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-bank-pulled-plug.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>50 LIVE MERCHANTS</span> GOT SHUT DOWN OVERNIGHT — NOT BY RAZORPAY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
