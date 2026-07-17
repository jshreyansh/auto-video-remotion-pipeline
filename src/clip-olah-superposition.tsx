/**
 * Chris Olah (FAR.AI) Clip Lane #1. Source: "Chris Olah - Looking Inside
 * Neural Networks with Mechanistic Interpretability" (FAR.AI),
 * https://www.youtube.com/watch?v=2Rdp9GvcYOE, 41:00 total, 14K views.
 * ~31s fair-use commentary excerpt (~1.3% of source), jump-cut from two
 * non-contiguous ranges per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): the
 * concrete "5 features packed into 2 dimensions" toy-model result is the
 * most quotable, specific-number moment in the whole talk - leads the
 * batch as the sharpest "how is that even possible" hook.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/olah-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(31.17 * FPS);

const LINES = [
  "And one hypothesis for why this",
  "is is that the features are",
  "in superposition. The model wants to",
  "represent more features than it has",
  "neurons, possibly many more features than",
  "it has. If you just start",
  "at 0% sparsity, if the features",
  "are just completely dense, you only",
  "get as many features as you",
  "have dimensions. But as you make",
  "the features sparser, then because they're",
  "probably not going to go and",
  "co-occurring to be with each other,",
  "the model starts to go and",
  "pack more things in. And eventually",
  "you end up with five features",
  "in a two-dimensional space.",
];

export const ClipOlahSuperposition: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/olah-clip1.mp4")}
    headline={
      <>
        HOW DO YOU FIT <span style={{ color: "#ff5a1f" }}>5 FEATURES</span> INTO JUST 2 DIMENSIONS?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Superposition",
      def: "When a model packs more features than it has neurons for",
      startSeconds: 1,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: FAR.AI · YOUTUBE"
  />
);
