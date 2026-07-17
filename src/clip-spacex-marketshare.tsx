/**
 * Clip Lane #3. Source: "Brighter with Herbert" (YouTube),
 * https://youtu.be/D_1j5dVWNYI, 31:17 total. ~32s fair-use commentary
 * excerpt (~1.7% of source) per docs/CLIP_LANE_WORKFLOW.md - SpaceX's
 * dominant share of all mass launched to orbit worldwide. Picked for the
 * business-dominance angle - a different register from the "wow, big
 * rocket" stat and the comedic Kardashev joke in the same batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(32.1 * FPS);

const LINES = [
  "of what massed orbit becomes when",
  "starship is flying?",
  "It's many orders of magnitude greater",
  "than what is the case today.",
  "So even with Falcon 9, Falcon",
  "Heavy,",
  "SpaceX delivers almost 90% of all",
  "earth mass to orbit.",
  "I think it's somewhere between 85",
  "and 90% right now.",
  "And then most of the remaining",
  "mass, I think is launched by",
  "China. And then the rest of",
  "the world, including the rest of",
  "the US, is the remaining,",
  "I don't know, five to seven",
  "percent.",
];

export const ClipSpacexMarketshare: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/clip3-marketshare.mp4")}
    headline={
      <>
        ONE COMPANY LAUNCHES <span style={{ color: "#ff5a1f" }}>90%</span> OF EVERYTHING HUMANITY SENDS TO SPACE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BRIGHTER WITH HERBERT · YOUTUBE"
  />
);
