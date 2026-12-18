/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~3:31-4:33). ~61.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-deleted_80-words.json";

export const FPS = 30;
export const DURATION = 1846;

const LINES = [
  "You actually deleted over 80% of the system prompt",
  "from clock code. Yes. Tell us more about that.",
  "I think something that a lot of people might",
  "not realize is um Claude Code as a product",
  "and as a harness is just always changing.",
  "We're always adding stuff. We're always deleting stuff.",
  "Every time that a new model comes out, we",
  "delete a bunch of the system prompt.",
  "Change a bunch of the system prompt.",
  "We change the set of tools all the time.",
  "We change the prompts for the tools all the",
  "time. And the reason is every model is very",
  "different. So something that you did for one model",
  "maybe three months ago, it just might not translate",
  "at all to the next model.",
  "And so one thing about Opus 5 is it's",
  "just really intelligent. And a lot of the stuff",
  "in the system prompt was correcting for these behaviors",
  "that the model should have known, but uh it",
  "didn't. Now, Opus 5 just does it.",
  "So, yeah, we deleted 80% of the system prompt.",
];

export const ClipBorisDeleted80: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-deleted_80.mp4")}
    headline={
      <>
        CLAUDE CODE'S CREATOR JUST <span style={{ color: "#ff5a1f" }}>DELETED 80%</span> OF ITS SYSTEM PROMPT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "80% DELETED", def: "How much of Claude Code's system prompt got cut once Opus 5 no longer needed the extra hand-holding", startSeconds: 25, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
