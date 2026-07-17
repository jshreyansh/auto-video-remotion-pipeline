/**
 * Spotify/Claude Agents Clip Lane #3. Source: "How Spotify runs agents
 * across 20M+ lines of code, with Niklas Gustavsson" (YouTube channel
 * "Claude"), https://www.youtube.com/watch?v=9DHZLw5653E, 26:11 total.
 * ~40s fair-use commentary excerpt (~2.6% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - the reveal that Spotify's 20M+ line
 * backend monorepo, which they worried would break AI coding agents,
 * instead works "amazingly well" with them. Picked as the raw-scale/
 * wow-stat entry in the batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/spotify-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(40.32 * FPS);

const LINES = [
  "Do you feel like one Monorepo or poly repo",
  "is a better fit for Quad or...?",
  "I was a bit worried, to be honest,",
  "about the Monorepo setup and agents originally because I",
  "think with some of the prior tools we've been",
  "using, we've been seeing issues with indexing and things",
  "like that. And these are fairly large repositories that",
  "are back in Monorepo is more than 20 million",
  "lines of code. But turns out that Cloud works",
  "amazingly well in those repositories. And I think one",
  "of the things we found is how good Cloud",
  "is looking at other code in the repository to",
  "get, I guess, inspiration for the problem you're trying",
  "to solve.",
];

export const ClipSpotifyMonorepoScale: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/spotify-monorepo-scale.mp4")}
    headline={
      <>
        THE <span style={{ color: "#ff5a1f" }}>20 MILLION</span> LINE CODEBASE AI HANDLES WITH EASE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: CLAUDE · YOUTUBE"
  />
);
