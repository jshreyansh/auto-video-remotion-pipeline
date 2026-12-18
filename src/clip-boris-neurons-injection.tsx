/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~2:12-3:12). ~60.4s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-neurons_injection-words.json";

export const FPS = 30;
export const DURATION = 1812;

const LINES = [
  "people have talked about this like lethal trifecta for",
  "a long time and this really affects kind of",
  "harness design and agent design and and and product",
  "design because if the model reads some instruction on",
  "the internet that's like you know do x and",
  "y and z and also delete everything on the",
  "user's computer a year ago the model would have",
  "just done it but nowadays opus does not and",
  "this has actually been the case since like opus",
  "4.7 4.8 eight uh sonnet 5 has been quite",
  "good at this table was quite good at it",
  "but opus 5 just hits like a new frontier",
  "on this. So essentially if you combine a well-",
  "aligned model so this is like essentially three years",
  "of research into alignment with a prompt injection classifier",
  "which we run for all traffic and what this",
  "is doing is it's based on Chrisola's mechanistic interpretability",
  "work where it's it's literally we're looking at neurons",
  "in the model's brain that light up when prompt",
  "injection happens. So the model won't even tell you,",
  "but we can actually see those neurons and we",
  "can figure out and diagnose",
];

export const ClipBorisNeuronsInjection: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-neurons_injection.mp4")}
    headline={
      <>
        ANTHROPIC WATCHES THE <span style={{ color: "#ff5a1f" }}>NEURONS LIGHT UP</span> WHEN AI GETS HACKED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "MECHANISTIC INTERPRETABILITY", def: "Literally watching which neurons fire inside the model when a prompt-injection attack happens", startSeconds: 30, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
