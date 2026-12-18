/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~20:29-21:20). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-dynamic-workflows-words.json";

export const FPS = 30;
export const DURATION = 1528;

const LINES = [
  "And then you know we we we're we're",
  "continuing to iterate on this to make it",
  "even more native and to scale up to",
  "thousands of agents. And the way we get",
  "there is with dynamic workflows and this is",
  "essentially using cloud to orchestrate just very large",
  "teams of agents to do the most complex",
  "work like large codebased migrations like I think",
  "stripe just used this to migrate um it",
  "was something like like it would have taken",
  "months and then it took like 4 days",
  "to do like a 10,000 line uh Scala",
  "to Java migration. Um there's a lot of",
  "companies that are using this for large migrations",
  "like we just migrated bun from Zigg to",
  "Rust and this is like a JavaScript runtime.",
  "It's a lot of code and um so",
  "for the for these kind of like very",
  "very big workflows that would have taken weeks",
  "or months or years essentially a way to",
  "do it is this divide and conquer where",
  "you give the model a lot of agents",
  "and you just tell it like go figure",
  "it out do this big task. So",
];

export const ClipBorisDynamicWorkflows: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-dynamic-workflows.mp4")}
    headline={
      <>
        BORIS CHERNY: STRIPE REWROTE 10,000 LINES <span style={{ color: "#ff5a1f" }}>OF CODE IN 4 DAYS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "DYNAMIC WORKFLOWS", def: "Claude orchestrating large teams of agents on one huge task — real examples: Stripe's Scala-to-Java migration, Bun's rewrite from Zig to Rust", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
