/**
 * Chris Olah x Lex Fridman Clip Lane #2. Source: "Mechanistic
 * Interpretability explained | Chris Olah and Lex Fridman" (Lex Clips),
 * https://youtu.be/riniamTdUSo, 22:47 total, 28K views. ~35s fair-use
 * commentary excerpt (~2.6% of source), single contiguous segment per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * The funny/shareable beat of the batch - a specific, oddly political
 * factoid (every vision model dedicates a neuron to Trump, but not
 * consistently to Obama or Clinton) picked for tonal variety against
 * the more purely technical clips elsewhere in this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olahlex-trump-neuron-words.json";

export const FPS = 30;
export const DURATION = Math.round(35.25 * FPS);

const LINES = [
  "Donald Trump. For some reason,",
  "I guess everyone likes to",
  "talk about Donald Trump and",
  "Donald Trump was very prominent,",
  "was a very hot topic",
  "at that time. So every",
  "neural network that we looked",
  "at, we would find a",
  "dedicated neuron for Donald Trump.",
  "And that was the only",
  "person who had always had",
  "a dedicated neuron. You know,",
  "sometimes you'd have an Obama",
  "neuron, sometimes you'd have a",
  "Clinton neuron, but Trump always",
  "had a dedicated neuron. So",
  "it responds to pictures of",
  "his face and the word",
  "Trump, like all these things,",
  "right? And so it's it's",
  "not responding to a particular",
  "example, or like it's not",
  "just responding to his face,",
  "it's it's abstracting over this",
  "general concept, right?",
];

export const ClipOlahlexTrumpNeuron: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olahlex-trump-neuron.mp4")}
    headline={
      <>
        EVERY AI MODEL HAS A NEURON FOR TRUMP — BUT NEVER FOR <span style={{ color: "#ff5a1f" }}>OBAMA OR CLINTON</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: LEX CLIPS · YOUTUBE"
  />
);
