/**
 * Clip Lane #4. Source: "Brighter with Herbert" (YouTube),
 * https://youtu.be/D_1j5dVWNYI, 31:17 total. ~36s fair-use commentary
 * excerpt (~1.9% of source) per docs/CLIP_LANE_WORKFLOW.md - the
 * Kardashev-scale bit landing on a self-deprecating joke about
 * humanity's civilizational power output not even amounting to "one
 * Microsoft." Two non-contiguous source ranges (question/definition,
 * then the punchline ~4.5 minutes later) - same jump-cut approach as
 * the first clip. Picked deliberately for tone variety: this is the
 * comedy entry in the batch, next to two straight "wow stat" clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(35.5 * FPS);

const LINES = [
  "What's the big picture? What is",
  "the Kardashev scale?",
  "How do you decide what progress",
  "the civilization has made?",
  "So, on Kardashev scale,",
  "we're all still...",
  "We're still failing. We're non-existent. We're",
  "non-existent. We're not even...",
  "Yeah.",
  "We're so...",
  "We're not registering.",
  "Not even in Microsoft.",
  "Yeah.",
  "We're... No.",
  "And so to actually... Microsoft would",
  "be an epic, epic achievement relative",
  "to where we are right now.",
  "Something to aspire to. Yeah.",
  "Yeah, that's our goal.",
];

export const ClipSpacexKardashev: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/clip4-microsoft.mp4")}
    headline={
      <>
        WHAT IS THE <span style={{ color: "#ff5a1f" }}>KARDASHEV SCALE</span>?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{ term: "Kardashev Scale", def: "Ranks civilizations by power harnessed", startSeconds: 4, durationSeconds: 8 }}
    sourceLabel="SOURCE: BRIGHTER WITH HERBERT · YOUTUBE"
  />
);
