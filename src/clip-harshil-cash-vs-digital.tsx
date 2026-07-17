/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~20.7s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-cash-vs-digital-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.7 * FPS);

const LINES = [
  "And I started spending on my",
  "time, figuring out what other people",
  "are doing. Facebook was very popular",
  "then, so I would go to",
  "Bangalore startups, one of the startups",
  "Facebook groups, and see what other",
  "people are doing. And I saw",
  "almost everyone had the same problem",
  "when they were starting out, that",
  "payments is extremely hard in India.",
  "In fact, it was easier to",
  "accept cash in India than to",
  "accept digital payments, and which as",
  "a techy made no sense to",
  "me.",
];

export const ClipHarshilCashVsDigital: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-cash-vs-digital.mp4")}
    headline={
      <>
        IN INDIA IT WAS <span style={{ color: "#ff5a1f" }}>EASIER TO ACCEPT CASH</span> THAN DIGITAL PAYMENTS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
