/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~28:40-29:41). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-evals-vibes-words.json";

export const FPS = 30;
export const DURATION = 1840;

const LINES = [
  "So I think it's exactly this. There's there's",
  "actually two tools. One is evals so benchmarks.",
  "So then one is Vibes and I think",
  "both have their place. Um for something like",
  "a workflow that you're going to repeat maybe",
  "thousands, tens of thousands, hundreds of thousands, millions",
  "of times, you definitely want to have evals",
  "because the eval measure, let's say a new",
  "model comes out, you swap it in in",
  "the harness and you want to make sure",
  "that it improves. Um and this gives you",
  "a way to measure it. for other things",
  "like maybe a product experience. Uh vibes actually",
  "go pretty far because there's a cost to",
  "writing evals. You don't want to write it",
  "for everything. Um so you kind of want",
  "to like pick and choose when when can",
  "intuition when you use something when when when",
  "does that tell you something? And then when",
  "do you actually need eval to tell you",
  "something? And when you have this bifurcation and",
  "all these different products, I think one of",
  "the the blessings of uh you know like",
  "having having a model is it's actually very",
  "easy to migrate and merge code. And so",
  "like when you know you pick the approach",
  "that you want usually it's quite easy to",
  "just ask cloud like hey like migrate all",
  "these other call sites to this you know",
  "workflow and",
];

export const ClipBorisEvalsVibes: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-evals-vibes.mp4")}
    headline={
      <>
        BORIS CHERNY: <span style={{ color: "#ff5a1f" }}>EVALS VS. VIBES</span> — WHEN TO TRUST YOUR GUT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "EVALS VS. VIBES", def: "Boris Cherny's framework for when to benchmark an AI workflow rigorously vs. when to just trust intuition — both have their place", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
