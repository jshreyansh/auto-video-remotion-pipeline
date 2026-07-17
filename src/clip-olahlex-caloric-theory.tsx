/**
 * Chris Olah x Lex Fridman Clip Lane #5. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~42s fair-use
 * commentary excerpt (~3.1% of source), single contiguous segment per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * The history-of-science beat of the batch - a completely wrong theory
 * of heat (caloric fluid) that was still useful enough to build the
 * first combustion engines, picked as a philosophical parallel to
 * working with unproven hypotheses in AI research.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-caloric-theory-words.json";

export const FPS = 30;
export const DURATION = Math.round(41.92 * FPS);

const LINES = [
  "made this really nice analogy",
  "to me of caloric theory,",
  "where once upon a time,",
  "we thought that heat was",
  "actually this thing called caloric,",
  "and the reason hot objects",
  "would warm up cool objects",
  "is like the caloric is",
  "flowing through them. Because we're",
  "so used to thinking about",
  "heat in terms of the",
  "modern and modern theory, that",
  "seems kind of silly. But",
  "it's actually very hard to",
  "construct an experiment that sort",
  "of disproves the caloric hypothesis.",
  "And you can actually do",
  "a lot of really useful",
  "work believing in caloric. For",
  "example, it turns out that",
  "the original combustion engines were",
  "developed by people who believed",
  "in the caloric theory.",
];

export const ClipOlahlexCaloricTheory: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-caloric-theory.mp4")}
    headline={
      <>
        THIS SCIENTIFICALLY <span style={{ color: "#ff5a1f" }}>WRONG</span> THEORY ACCIDENTALLY BUILT THE FIRST ENGINES
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Caloric Theory",
      def: "The old, disproven idea that heat was a physical fluid",
      startSeconds: 3,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
