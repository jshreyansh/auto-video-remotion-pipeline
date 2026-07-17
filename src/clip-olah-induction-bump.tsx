/**
 * Chris Olah (FAR.AI) Clip Lane #4. Source: "Chris Olah - Looking Inside
 * Neural Networks with Mechanistic Interpretability" (FAR.AI),
 * https://www.youtube.com/watch?v=2Rdp9GvcYOE, 41:00 total, 14K views.
 * ~41s fair-use commentary excerpt (~1.7% of source), single contiguous
 * segment per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge/reveal-format headline per [[project_cliplane_viral_formula]]:
 * "induction heads" causing a visible bump in every transformer's loss
 * curve is a concrete, verifiable, oddly specific claim ("every
 * transformer... more than two layers") - the kind of fact a technical
 * viewer can go check for themselves, which is exactly the save-worthy
 * payoff this formula rewards.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "scaling law." -> "scaling laws.".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olah-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(40.73 * FPS);

const LINES = [
  "And it turns out those correspond",
  "to a particular type of attention",
  "head called an induction head, which",
  "searches through for previous cases where",
  "something happens and then looks forward",
  "one step and then goes and",
  "copies that and goes and outputs",
  "that. So this allows the model",
  "to sort of do in-context learning",
  "of a kind. And in fact,",
  "it turns out that sort of",
  "generalized version that seems to be",
  "the driver of in-context learning, or",
  "at least there's a non-true amount",
  "of evidence for that hypothesis. In",
  "fact, these are so important that",
  "they correspond and they create a",
  "bump in the loss curve when",
  "you train transformers. It's just a",
  "visual bump in every transformer loss",
  "curve that I've seen. If you",
  "have more than two layers, because",
  "that's what's necessary for induction, it's",
  "to form them. They also cause",
  "actually a deviation in the scaling",
  "laws.",
];

export const ClipOlahInductionBump: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olah-clip4.mp4")}
    headline={
      <>
        EVERY TRANSFORMER HAS THE SAME MYSTERIOUS <span style={{ color: "#ff5a1f" }}>BUMP</span> IN ITS TRAINING GRAPH
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Induction Head",
      def: "An attention circuit that lets AI copy patterns it's seen before",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: FAR.AI · YOUTUBE"
  />
);
