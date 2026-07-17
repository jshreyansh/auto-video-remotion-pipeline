/**
 * Clip Lane #2. Source: "Brighter with Herbert" (YouTube),
 * https://youtu.be/D_1j5dVWNYI, 31:17 total. ~29s fair-use commentary
 * excerpt (~1.6% of source) per docs/CLIP_LANE_WORKFLOW.md - Starship
 * described as the largest/heaviest/most powerful flying object ever
 * made, with more than double the thrust of the Saturn V. Picked for
 * being a fully self-contained "wow stat" moment - no setup needed,
 * pure awe/scale hook, distinct in tone from the other clips in this
 * batch (business-dominance stat, comedic self-deprecating joke).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(29.4 * FPS);

const LINES = [
  "That's what makes Starship so profound.",
  "It also happens to be the",
  "largest flying object ever made, the",
  "heaviest flying object ever made. The",
  "most powerful moving object of any",
  "kind.",
  "Starship V3 is more than double",
  "the thrust of it, the Saturn",
  "V moon rocket.",
  "By version 4, we'll be pretty",
  "much three times the thrust of",
  "the Saturn V moon rocket.",
  "And we expect Starship to be",
  "flying more than once per hour",
  "down the road.",
];

export const ClipSpacexStarship: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/clip2-starship.mp4")}
    headline={
      <>
        THE MOST POWERFUL FLYING OBJECT <span style={{ color: "#ff5a1f" }}>EVER MADE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BRIGHTER WITH HERBERT · YOUTUBE"
  />
);
