/**
 * Spotify/Claude Agents Clip Lane #1. Source: "How Spotify runs agents
 * across 20M+ lines of code, with Niklas Gustavsson" (YouTube channel
 * "Claude"), https://www.youtube.com/watch?v=9DHZLw5653E, 26:11 total.
 * ~36s fair-use commentary excerpt (~2.3% of source) per
 * docs/CLIP_LANE_WORKFLOW.md - the cold-open exchange about a prediction
 * ("no one will use an IDE by year end") that everyone assumed was wild
 * but came true in two months, not two years. Picked as the personal
 * hook/cold-open entry in the batch - a specific, surprising claim with
 * no technical jargon required to land.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/spotify-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.28 * FPS);

const LINES = [
  "I actually remember talking to you back in,",
  "I think, September last year. And you said something",
  "like, yeah, I don't think at the end of",
  "the year no one is going to be using",
  "an ID. And in my head I was thinking",
  "like, that's crazy, that's never going to happen.",
  "I could imagine that happening on a two-year time",
  "frame, something like that. But two months seemed extreme.",
  "And then two months later I found myself not",
  "using an ID anymore. And the way that I",
  "was working had completely changed. It changed that I",
  "had not seen in the 30 years that I've",
  "been doing this type of work. It's funny,",
  "internally it felt exactly the same way that it",
  "did externally.",
];

export const ClipSpotifyIdePrediction: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/spotify-ide-prediction.mp4")}
    headline={
      <>
        THE PREDICTION THAT CAME TRUE IN <span style={{ color: "#ff5a1f" }}>TWO MONTHS</span>, NOT TWO YEARS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: CLAUDE · YOUTUBE"
  />
);
