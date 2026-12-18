/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~12:06-13:29). ~83s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-birth_story-words.json";

export const FPS = 30;
export const DURATION = 2489;

const LINES = [
  "one example of this was the original quad code.",
  "When I first started working on it, this was",
  "um you know, like a year and a half,",
  "two years ago, something like that.",
  "This was like SA 3.5 at the time.",
  "That was an incredible coding model.",
  "That was like the best coding model that exists.",
  "Nowadays, it's, you know, a pretty terrible coding model",
  "by modern standards. But I think that was like",
  "the first great coding model that that we built",
  "as Enthropic. And at the time, if if you",
  "looked at the coding products of the time, what",
  "were what were they doing? They were doing like",
  "single line autocomplete. They were doing sometimes multi-line autocomplete.",
  "That was sort of a new idea.",
  "Um, they were they were doing chat.",
  "So, you can talk to the agent, but it",
  "wasn't uh write access. You could only read.",
  "You could ask about the codebase.",
  "And so the the feeling was that there wasn't",
  "really a product that was fully eliciting the model's",
  "capability to write entire functions at a time, entire",
  "files at a time. At the time, it wasn't",
  "entire features. We weren't there yet, but probably entire",
  "files. That's that was the level of capability at",
  "the time. And so the idea with cloud code",
  "was all right, we think the model can probably",
  "do this, but if we get rid of all",
  "the scaffolding and just give the model the simplest",
  "possible harness so it can write an entire file",
  "at a time and build an entire feature.",
  "Um, and that that was kind of it.",
  "Like that was the product overhang of the time.",
];

export const ClipBorisBirthStory: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-birth_story.mp4")}
    headline={
      <>
        THE REAL ORIGIN STORY OF <span style={{ color: "#ff5a1f" }}>CLAUDE CODE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "PRODUCT OVERHANG", def: "When a model can already do far more than any product lets it — Claude Code was just removing the restrictions", startSeconds: 60, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
