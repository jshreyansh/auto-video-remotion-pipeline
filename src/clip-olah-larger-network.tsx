/**
 * Chris Olah (FAR.AI) Clip Lane #2. Source: "Chris Olah - Looking Inside
 * Neural Networks with Mechanistic Interpretability" (FAR.AI),
 * https://www.youtube.com/watch?v=2Rdp9GvcYOE, 41:00 total, 14K views.
 * ~36s fair-use commentary excerpt (~1.5% of source), single contiguous
 * segment per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Reveal-format headline (no clean number to challenge on here, but same
 * "can't look away" energy per [[project_cliplane_viral_formula]]): the
 * idea that a model is secretly simulating a bigger, sparser network
 * folded on top of itself is the single wildest claim in the talk -
 * picked as the tonal "whoa" beat of the batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olah-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.35 * FPS);

const LINES = [
  "And in fact, the picture gets",
  "kind of crazier where if you",
  "take that really seriously what it",
  "starts just is that the model",
  "is actually sort of simulating a",
  "larger neural network. There is some",
  "larger sparser neural network, and then",
  "it gets projected down and folded",
  "on top of itself to go",
  "and create the network that we",
  "actually observe and then of course",
  "the neurons don't correspond to features",
  "they correspond to your linear combinations",
  "of features. And so it's hard",
  "to really directly study this in",
  "real models, but it turns out",
  "we can show that this is",
  "exactly what happens in toy models,",
  "and then there's suggestive evidence that",
  "this happens in large models.",
];

export const ClipOlahLargerNetwork: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olah-clip2.mp4")}
    headline={
      <>
        SCIENTISTS THINK AI SECRETLY SIMULATES A <span style={{ color: "#ff5a1f" }}>LARGER BRAIN</span> INSIDE ITSELF
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: FAR.AI · YOUTUBE"
  />
);
