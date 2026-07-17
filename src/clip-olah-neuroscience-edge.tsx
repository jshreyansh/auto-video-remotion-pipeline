/**
 * Chris Olah (FAR.AI) Clip Lane #5. Source: "Chris Olah - Looking Inside
 * Neural Networks with Mechanistic Interpretability" (FAR.AI),
 * https://www.youtube.com/watch?v=2Rdp9GvcYOE, 41:00 total, 14K views.
 * ~40s fair-use commentary excerpt (~1.6% of source), jump-cut from
 * three non-contiguous ranges (trimmed from a longer enumerated list to
 * fit the clip-lane length target) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Reveal-format headline per [[project_cliplane_viral_formula]]: closes
 * the batch on a confident, slightly provocative claim rather than a
 * pure stat - a researcher openly saying his field has an "unfair
 * advantage" over an entire adjacent science is inherently arguable/
 * shareable.
 *
 * Note: fixed two whisper mis-hears at display-text level only (word
 * count/timing untouched): "a enormous" -> "an enormous"; and trimmed a
 * leading stray fragment ("is") that bled in from the preceding sentence
 * at the cut boundary.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olah-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(40.37 * FPS);

const LINES = [
  "I think that we have an",
  "enormous advantage over neuroscience. In fact,",
  "I wrote a whole article about",
  "all the things that make my",
  "life so much better than neuroscientists.",
  "For the people who haven't thought",
  "about this, I just want to",
  "enumerate some of the advantages we",
  "have. So we have access to",
  "the ground truth of what every",
  "neuron's computational structure is. We're the",
  "same model again and again, rather",
  "than have to go and switch",
  "between models, which might be different.",
  "And when I study a model,",
  "I can give that model potentially",
  "to you or to one of",
  "my colleagues, and we can go",
  "and ask questions of exactly the",
  "same model and talk about the",
  "same neurons. The experience cycle is",
  "so much faster. There are so",
  "many things. So it's just this",
  "truly enormous difference.",
];

export const ClipOlahNeuroscienceEdge: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olah-clip5.mp4")}
    headline={
      <>
        THIS RESEARCHER SAYS HE HAS AN UNFAIR ADVANTAGE OVER EVERY <span style={{ color: "#ff5a1f" }}>NEUROSCIENTIST</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: FAR.AI · YOUTUBE"
  />
);
