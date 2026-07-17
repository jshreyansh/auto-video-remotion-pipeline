/**
 * Adam Mosseri (Instagram) on Lenny's Podcast Clip Lane #1. Source: "Adam
 * Mosseri: Building Instagram for an AI world" (Lenny's Podcast),
 * https://youtu.be/yQ_EWmtfWvQ, 68:29 total. ~56s fair-use commentary
 * excerpt (~1.4% of source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): frames
 * Instagram's own head of product revealing that the algorithm doesn't
 * semantically "know" you the way people assume — direct curiosity-gap
 * challenge, especially sharp for an audience that posts on Instagram.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/mosseri-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(60.0 * FPS);

const LINES = [
  "What's something that the Instagram algorithm knows about",
  "human behavior that people may not realize?",
  "One of the most common misconceptions is actually",
  "in the opposite direction. I think people assume",
  "that there's a much more detailed semantic understanding",
  "of everybody's interests and preferences in the algorithm",
  "than there is. Most of what's really driven",
  "the progress in the world of recommenders over",
  "the last five, 10 years have been, you",
  "know, these large embedding models and these other",
  "techniques that basically produce artifacts that cannot be",
  "read by people. They're not legible.",
  "They're like giant vectors. It's like, sure, I",
  "can show you the vector, but it's just",
  "going to be a bunch of numbers and",
  "like a seven dimensional space. It's like.",
  "And so when when we talk about does",
  "the algorithm know something usually we think in",
  "these more semantic terms. It knows I like",
  "surfing and it's like it doesn't.",
  "It just has this big ass number that",
  "happens to correlate with surfing.",
];

export const ClipMosseriAlgorithmSecret: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/mosseri-clip1.mp4")}
    headline={
      <>
        GUESS WHAT INSTAGRAM'S ALGORITHM <span style={{ color: "#ff5a1f" }}>ACTUALLY KNOWS</span> ABOUT YOU
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Embedding",
      def: "A giant vector of numbers — not words a person could read",
      startSeconds: 20,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
  />
);
