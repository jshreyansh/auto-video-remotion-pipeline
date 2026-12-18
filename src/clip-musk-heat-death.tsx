/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~3:30-4:08). ~38.6s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-heat_death-words.json";

export const FPS = 30;
export const DURATION = 1157;

const LINES = [
  "Well, in the long run, we're all dead of",
  "course. Um, you know, um, so I mean, so",
  "I mean like according to the standard model of",
  "physics, the end of the universe is um a",
  "long boring sort of thin gray soup of uh",
  "gradual cooling. um meaning the sort of the heat",
  "death of the universe it's called.",
  "So now if if the heat death of the",
  "universe is in fact the outcome for our reality,",
  "then it really is all about the journey because",
  "the destination is terrible. But 10 years is not very",
];

export const ClipMuskHeatDeath: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-heat_death.mp4")}
    headline={
      <>
        ELON MUSK: THE UNIVERSE ENDS AS A <span style={{ color: "#ff5a1f" }}>BORING GRAY SOUP</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "HEAT DEATH", def: "Physics' name for the universe's final, cold, silent fate — Musk's baseline for \"the destination is terrible\"", startSeconds: 14, durationSeconds: 13 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
