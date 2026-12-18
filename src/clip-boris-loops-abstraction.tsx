/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~14:29-15:33). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-loops-abstraction-words.json";

export const FPS = 30;
export const DURATION = 1921;

const LINES = [
  "Stepping back a little bit, engineering is this",
  "thing that it's just always been changing. And",
  "you know, as engineers, we're no strangers to",
  "this. You know, my my grandfather actually programmed",
  "punch cards in the in the Soviet Union.",
  "Um, you know, like I I grew up",
  "I I programmed like basic and assembly growing",
  "up and then, you know, I kind of",
  "learned higher level languages like as as I",
  "went. I I worked in JavaScript for a",
  "while and in JavaScript every every engineer knows",
  "the frameworks change like every month there's a",
  "new set of frameworks and everyone has to",
  "learn new skills and so so I think",
  "like for for engineers the it's always been",
  "changing the languages have always been changing the",
  "frameworks have always been changing what's happening now",
  "is it's accelerating and so we went up",
  "a level of abstraction we went from you",
  "know hardware to punch cards then we went",
  "from punch cards to source code now we",
  "went from manipulating source code to agents and",
  "now we're going up a level again from",
  "managing agents to managing like loops and routines.",
  "And the crazy thing is that these last",
  "two steps happened in the span of two",
  "years. It's just it's faster than than it",
  "was before. And I think it'll continue to",
  "accelerate.",
];

export const ClipBorisLoopsAbstraction: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-loops-abstraction.mp4")}
    headline={
      <>
        BORIS CHERNY: THE NEW SKILL ISN'T CODING — <span style={{ color: "#ff5a1f" }}>IT'S AGENT LOOPS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "LOOP ENGINEERING", def: "The next level up from managing individual AI agents — managing the loops and routines that run them, a jump Boris says took just 2 years", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
