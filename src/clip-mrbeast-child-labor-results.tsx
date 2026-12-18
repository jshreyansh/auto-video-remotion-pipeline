/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~160:57-161:11). ~14.5s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-child-labor-results-words.json";

export const FPS = 30;
export const DURATION = Math.round(14.5 * FPS);

const LINES = [
  "7 months ago was 550 kids-ish roughly",
  "in illegal child labor. What do you",
  "think it was now? basically six, seven",
  "months later. I don't know how many",
  "we we were able to get a",
  "90% reduction and get it to where",
  "there's only uh like around 50 still",
  "in child labor with our first check-in.",
];

export const ClipMrbeastChildLaborResults: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-child-labor-results.mp4")}
    headline={
      <>
        MRBEAST'S TEAM CUT CHILD LABOR BY <span style={{ color: "#ff5a1f" }}>90%</span> ON ONE FARM NETWORK
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "90% REDUCTION", def: "~550 kids in illegal labor down to ~50, after MrBeast's supply-chain fix", startSeconds: 1, durationSeconds: 10 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);
