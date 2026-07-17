/**
 * Spotify/Claude Agents Clip Lane #4. Source: "How Spotify runs agents
 * across 20M+ lines of code, with Niklas Gustavsson" (YouTube channel
 * "Claude"), https://www.youtube.com/watch?v=9DHZLw5653E, 26:11 total.
 * ~32s fair-use commentary excerpt (~2.0% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - the ROI question landing on two hard
 * numbers: a 75%+ jump in PR frequency and 73% of PRs now AI-authored.
 * Picked as the business-impact/ROI entry in the batch - short, dense,
 * pure numbers.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/spotify-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(31.52 * FPS);

const LINES = [
  "How do you think about, as you do all",
  "this stuff, how do you think about ROI measurements,",
  "just making sure you're moving in the right direction?",
  "In terms of measuring ROI, it's been easy and",
  "we've seen very clear signals in that space.",
  "We're seeing a 75% plus improvement in PR frequency,",
  "for example, that we can directly attribute to AI",
  "tooling. And I think by now, 73-ish percent of",
  "PRs are directly attributed to being AI authored.",
];

export const ClipSpotifyAiAuthored: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/spotify-ai-authored.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>73%</span> OF THIS COMPANY'S CODE IS NOW WRITTEN BY AI
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: CLAUDE · YOUTUBE"
  />
);
