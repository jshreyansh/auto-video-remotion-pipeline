/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~13:00-13:52). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-8x-bottleneck-words.json";

export const FPS = 30;
export const DURATION = 1552;

const LINES = [
  "And you know since the beginning of this",
  "year at Anthropic, we've seen an 8x increase",
  "in code output per engineer. Mhm. And this",
  "is just unheard of in the industry like",
  "you know typically companies see something like a",
  "few% a year. And you know now our",
  "biggest customers that are using cloud code now",
  "they're starting to see something like this. They're",
  "seeing like you know 50 100% 150% improvement.",
  "And the thing that we did to get",
  "to the, you know, the 8x is we",
  "systematically improve a bottleneck at a time. So,",
  "you know, first coding is the bottleneck. We",
  "we throw quad at it and quad does",
  "the coding. The next bottleneck is the code",
  "review and, you know, then we have quad",
  "do that. Um, the next bottleneck is, you",
  "know, like generating materials for GTM. You know,",
  "maybe we throw quad at that. And so,",
  "just like one step at a time, we",
  "unbott every part of the process. Well,",
];

export const ClipBoris8xBottleneck: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-8x-bottleneck.mp4")}
    headline={
      <>
        BORIS CHERNY: ANTHROPIC'S CODE OUTPUT JUMPED 8X <span style={{ color: "#ff5a1f" }}>— HERE'S WHY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "BOTTLENECK-BY-BOTTLENECK", def: "Anthropic's real method for their 8x code-output jump: point Claude at one bottleneck at a time — coding, then review, then GTM materials", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
