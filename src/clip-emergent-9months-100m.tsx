/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~26.3s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-9months-100m-words.json";

export const FPS = 30;
export const DURATION = Math.round(26.3 * FPS);

const LINES = [
  "How long since you launched the",
  "current version of the product? Yeah,",
  "we launched about nine months back.",
  "Nine months. Okay, so keep in",
  "mind, this is basically a nine",
  "-month -old company. Tell us about",
  "the scale that you're operating at,",
  "just nine months in. Yeah, so",
  "we have close to about eight",
  "and a half million users on",
  "the platform, and we are well",
  "over 100 million in analyzed revenue",
  "run rate. And again, I think",
  "the",
];

export const ClipEmergent9monthsHundredM: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-9months-100m.mp4")}
    headline={
      <>
        THIS COMPANY HIT <span style={{ color: "#ff5a1f" }}>$100M+ REVENUE</span> IN JUST 9 MONTHS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
