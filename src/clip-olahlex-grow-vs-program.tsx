/**
 * Chris Olah x Lex Fridman Clip Lane #1. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~44s fair-use
 * commentary excerpt (~3.2% of source), single contiguous segment per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * The philosophical opener of the batch: Olah's framing that AI models
 * are grown, not programmed - a genuinely surprising reframe for anyone
 * who assumes AI is "just code," picked to hook viewers before the
 * sharper technical/quiz clips later in the batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-grow-vs-program-words.json";

export const FPS = 30;
export const DURATION = Math.round(44.19 * FPS);

const LINES = [
  "I think one useful way",
  "to think about neural networks",
  "is that we don't program,",
  "we don't make them. We",
  "grow them. We have these",
  "neural network architectures that we",
  "design, and we have these",
  "loss objectives that we create.",
  "And the neural network architecture,",
  "it's kind of like a",
  "scaffold that the circuits grow",
  "on. And it starts off",
  "with some kind of random",
  "things, and it grows. And",
  "it's almost like the objective",
  "that we train for is",
  "this light. And so we",
  "create the scaffold that it",
  "grows on. We create the",
  "light that it grows towards.",
  "But the thing that we",
  "actually create, it's this almost",
  "biological entity or organism that",
  "we're studying.",
];

export const ClipOlahlexGrowVsProgram: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-grow-vs-program.mp4")}
    headline={
      <>
        DO YOU KNOW WHY SCIENTISTS SAY THEY <span style={{ color: "#ff5a1f" }}>GROW</span> AI INSTEAD OF PROGRAMMING IT?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
