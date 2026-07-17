/**
 * Spotify/Claude Agents Clip Lane #5. Source: "How Spotify runs agents
 * across 20M+ lines of code, with Niklas Gustavsson" (YouTube channel
 * "Claude"), https://www.youtube.com/watch?v=9DHZLw5653E, 26:11 total.
 * ~42s fair-use commentary excerpt (~2.7% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - a personal, vulnerable moment: worrying
 * agents would take away the mental-challenge part of coding he loved,
 * then concluding he was wrong about what actually mattered to him.
 * Picked as the personal/philosophical closer for the batch - contrasts
 * with the stat-driven clips elsewhere in the set.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/spotify-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(41.9 * FPS);

const LINES = [
  "In the back of my head, I was always",
  "a bit worried, like we were talking about before,",
  "like how this was completely changing the way we",
  "were working. And I was pretty worried about that",
  "from just my personal point of view,",
  "like I'm not gonna miss that part of like",
  "the hard mental challenge of solving problems.",
  "And now I find myself having, you know,",
  "five agents working in the background and my way",
  "of interacting with them is very different from the",
  "way that I was working a year or two",
  "ago. And for me, that's been turned out that",
  "I was wrong and I like the thing that",
  "I like to do is solving problems and the",
  "way that I solve those problems turned out to",
  "not be the most critical piece for me.",
];

export const ClipSpotifyLovedPart: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/spotify-loved-part.mp4")}
    headline={
      <>
        DID AI KILL THE PART OF CODING HE <span style={{ color: "#ff5a1f" }}>LOVED MOST</span>?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: CLAUDE · YOUTUBE"
  />
);
