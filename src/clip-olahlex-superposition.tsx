/**
 * Chris Olah x Lex Fridman Clip Lane #4. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~29s fair-use
 * commentary excerpt (~2.1% of source), single contiguous segment per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * The mind-bending technical-reveal beat of the batch - a single neuron
 * secretly stashing a "car" concept inside what look like dog-detector
 * neurons, the clearest concrete illustration of the superposition
 * hypothesis in this conversation.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-superposition-words.json";

export const FPS = 30;
export const DURATION = Math.round(29.15 * FPS);

const LINES = [
  "The problem is that not",
  "all of the neurons are",
  "interpretable, and there's reason to",
  "think – we can get",
  "into this more later –",
  "that there's this superposition hypothesis.",
  "There's reason to think that",
  "sometimes the right unit to",
  "analyze things in terms of",
  "is combinations of neurons. So",
  "sometimes it's not that there's",
  "a single neuron that represents,",
  "say, a car, but it",
  "actually turns out after you",
  "detect the car, the model",
  "sort of hides a little",
  "bit of the car in",
  "the following layer and a",
  "bunch of dog detectors.",
];

export const ClipOlahlexSuperposition: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-superposition.mp4")}
    headline={
      <>
        THIS AI NEURON SECRETLY HIDES A <span style={{ color: "#ff5a1f" }}>CAR</span> INSIDE A BUNCH OF DOG DETECTORS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Superposition",
      def: "When one neuron secretly represents multiple unrelated things at once",
      startSeconds: 6,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
