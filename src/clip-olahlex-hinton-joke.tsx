/**
 * Chris Olah x Lex Fridman Clip Lane #6. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~50s fair-use
 * commentary excerpt (~3.6% of source), single contiguous segment per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * The closer of the batch - a running joke about Geoffrey Hinton
 * "discovering how the brain works" every year for 50 years, landing
 * on his actual Nobel Prize, a warm/human beat to end the batch on
 * versus the harder technical clips earlier.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-hinton-joke-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.59 * FPS);

const LINES = [
  "You know, there's a way",
  "in which I think it",
  "can be really useful for",
  "society to have people almost",
  "irrationally dedicated to investigating particular",
  "hypotheses because, well, it takes",
  "a lot to sort of",
  "maintain scientific morale and really",
  "push on something when, you",
  "know, most scientific hypotheses end",
  "up being wrong. You know,",
  "a lot of science doesn't",
  "work out. And yet, it's",
  "very useful to go into,",
  "you know, there's a joke",
  "about Jeff Hinton, which is",
  "that Jeff Hinton has discovered",
  "how the brain works every",
  "year for the last 50",
  "years. But, you know, I",
  "say that with, like, you",
  "know, with really deep respect",
  "because, in fact, that's actually,",
  "you know, that led to",
  "him doing some really great",
  "work. Yeah, he won the",
  "Nobel Prize now, who's laughing",
  "now.",
];

export const ClipOlahlexHintonJoke: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-hinton-joke.mp4")}
    headline={
      <>
        HIS <span style={{ color: "#ff5a1f" }}>50-YEAR</span> RUNNING JOKE ENDED WITH HIM WINNING A NOBEL PRIZE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
