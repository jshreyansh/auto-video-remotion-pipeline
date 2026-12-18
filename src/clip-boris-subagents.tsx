/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~19:43-20:28). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-subagents-words.json";

export const FPS = 30;
export const DURATION = 1345;

const LINES = [
  "the way you do this is you have",
  "the agent run another agent and we have",
  "a lot of tools for this. Um so",
  "for example if you're sub agents so you",
  "have agents running basically sub aents. Is that",
  "how you think about it or we've coined",
  "that phrase if if I don't know if",
  "it's industry standard. No no that's exactly it.",
  "So you have the sub aents and the",
  "sub aents can start sub agents. So it",
  "can it can actually go quite deep and",
  "for cloud code we support up to five",
  "layers now of this kind of nesting and",
  "there's different ways to support this on the",
  "product side. So you know we've been experimenting",
  "with for example cloud execution. So instead of",
  "the agent running locally on your computer it",
  "runs in the cloud and uh you can",
  "start an agent from the desktop app or",
  "from the mobile app and I actually do",
  "a lot of my coding from my phone",
  "now. I love that. And it just runs",
  "in the cloud and this is",
];

export const ClipBorisSubagents: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-subagents.mp4")}
    headline={
      <>
        BORIS CHERNY: AI AGENTS CAN NOW SPAWN <span style={{ color: "#ff5a1f" }}>AGENTS, 5 LAYERS DEEP</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "SUB-AGENT NESTING", def: "An agent running another agent, which runs another — Claude Code now supports up to 5 layers of this", startSeconds: 1, durationSeconds: 12 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
