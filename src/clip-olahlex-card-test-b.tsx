/**
 * Definition-card A/B test — Cycle 2, Variant B (EARLY card).
 * See experiments/hook-test-log.json.
 *
 * Source: "Mechanistic Interpretability explained | Chris Olah and Lex
 * Fridman" (Lex Clips), https://youtu.be/riniamTdUSo — ~29s fair-use
 * commentary excerpt, single contiguous segment, same cut as
 * clip-olahlex-superposition.tsx.
 *
 * Identical to variant A in every respect EXCEPT the definition card, which
 * here appears at 2.0s — before Olah says "superposition" at 9.64s. Tests
 * whether pre-teaching the term helps retention through the jargon.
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

export const ClipOlahlexCardTestB: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-superposition.mp4")}
    headline={
      <>
        EVERYONE THINKS AI NEURONS EACH LEARN ONE THING.{" "}
        <span style={{ color: "#ff5a1f" }}>THEY'RE WRONG.</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Superposition",
      def: "When one neuron secretly represents multiple unrelated things at once",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
