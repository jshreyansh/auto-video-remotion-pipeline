/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~20:56-22:07). ~70.7s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-two_week_task-words.json";

export const FPS = 30;
export const DURATION = 2122;

const LINES = [
  "I wanted to see like what would it feel",
  "like if it was native. And so what I",
  "did is I I started a cloud tag session.",
  "And cloud tag is just you know it's a",
  "it's a new product we have.",
  "It's just quad running in Slack.",
  "My first question was, \"Hey, Tag, do you have",
  "access to a Mac OS runner on GitHub?\" And",
  "it said no. And then I I hooked up",
  "a runner. So, it was able to start a",
  "Mac virtual machine uh using GitHub.",
  "And then um my second question is uh I",
  "created this like empty codebase that was uh quad",
  "desktop app rewritten in Swift. And I asked can",
  "you access this codebase? It said no.",
  "And then uh I gave it access and it",
  "was like okay great now I have access.",
  "And then I was like, \"Okay, now I want",
  "what I want you to do is I want",
  "you to rewrite the Electron app in Swift.",
  "I want you to run the Electron app in",
  "the Mac virtual machine, screenshot it, and then look",
  "pixel by pixel, compare it to the Swift version,",
  "don't stop until you're done.\" And that was your",
  "prompt basically. That was my prompt.",
  "And how long did this take to run?",
  "It's still running. When did you start it?",
  "It's been uh it's been a little over two weeks.",
];

export const ClipBorisTwoWeekTask: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-two_week_task.mp4")}
    headline={
      <>
        HE GAVE CLAUDE ONE PROMPT. IT'S STILL RUNNING <span style={{ color: "#ff5a1f" }}>TWO WEEKS LATER</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "STILL RUNNING", def: "Boris's own experiment — rewrite our Electron app in Swift, verify pixel by pixel, don't stop — has been running for 2+ weeks", startSeconds: 40, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
