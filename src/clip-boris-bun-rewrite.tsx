/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~16:50-18:08). ~77.8s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-bun_rewrite-words.json";

export const FPS = 30;
export const DURATION = 2333;

const LINES = [
  "And then at some point Jared on the team",
  "was like, \"Okay, let's just like rewrite it.",
  "Maybe the model can do this.\" And I I",
  "think this is like one of these test problems",
  "that he kind of threw at the model with",
  "every new model generation. And starting with Fable, the",
  "model started to be able to do it.",
  "And so I think Opus 5 could do it",
  "as well. And so what he did was essentially",
  "he defined a test suite. The nice thing about",
  "bun is it's very very well tested.",
  "There's a big test suite in bun.",
  "There's a big testuite in Node.js.",
  "So it's easy to know if you did the",
  "right thing. And he had the model rewrite it",
  "from Zig to Rust. It was one prompt.",
  "It was a dynamic workflow. And a dynamic referrals",
  "are a feature in cloud code that essentially let",
  "you orchestrate, you know, dozens, hundred, thousands of agents",
  "to do work productively. And it ran for 11",
  "days and it rewrote the entire codebase.",
  "And this was one shot. It was one shot",
  "with no it wasn't one shot, but there was",
  "steering. There was steering. Um, but previous models just",
  "couldn't do this. Even even with the steering, it",
  "just wouldn't have been possible. Just 11 days.",
  "Oh my god. This would have taken in the",
  "past even with the best engineers multiple months, years",
  "over definitely over a year. Yeah.",
  "Yeah. Over a year. This is like over 100,000",
  "like JavaScript runtime is really complicated.",
];

export const ClipBorisBunRewrite: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-bun_rewrite.mp4")}
    headline={
      <>
        ONE PROMPT. 11 DAYS. CLAUDE REWROTE A <span style={{ color: "#ff5a1f" }}>100,000-LINE CODEBASE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "11 DAYS", def: "How long Claude Code took to rewrite the bun runtime from Zig to Rust — a job Boris says would've taken engineers over a year", startSeconds: 45, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
