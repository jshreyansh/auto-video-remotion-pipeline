/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~28:11-29:46). ~94.2s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-abstraction_police-words.json";

export const FPS = 30;
export const DURATION = 2827;

const LINES = [
  "thing that we've started doing is um we actually",
  "have quad maintaining itself now. And the way we",
  "do this is we have a Slack channel where",
  "we just had Cloud start a bunch of different",
  "routines to maintain its own codebase.",
  "And we actually do this for the CLI, for",
  "the iOS app, for the Android app, uh for",
  "the desktop app. And for example, one routine is",
  "clean up dead code. This is a single prompt.",
  "It's like one sentence. Cloud runs this every day.",
  "It'll look for dead code across all the code",
  "bases using static and dynamic analysis.",
  "We didn't prompt that. It just kind of figured",
  "it out. and it'll put a pull request every",
  "day to delete the dead code.",
  "Another example is uh shipping experiments that should go",
  "out. Um so the experiment's already out to 100%.",
  "It'll delete it from the codebase and it'll just",
  "ship it. Another one is writing tests for areas",
  "of the codebase that need test coverage.",
  "Another one is deleting tests that don't need to",
  "be there because you know they were kind of",
  "useless tests added by older models or added by",
  "people at some point. One that one that I",
  "really love is this um I forgot what we",
  "called it. I think we called it abstraction police.",
  "And the idea is there are often in a",
  "big codebase there's kind of the same abstraction and",
  "it appears multiple times and if you kind of",
  "squint it actually maybe should just be the same",
  "abstraction but kind of over time for whatever reason",
  "you rebuilt it multiple ways in different parts of",
  "the codebase. So cloud kind of goes out every",
  "day across all our code bases it finds these",
  "nearly duplicated abstractions and it unifies them.",
  "And so now we have every day maybe 20",
  "or 30 of these routines. It's running across all",
  "of our code bases.",
];

export const ClipBorisAbstractionPolice: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-abstraction_police.mp4")}
    headline={
      <>
        CLAUDE NOW RUNS ITS OWN <span style={{ color: "#ff5a1f" }}>"ABSTRACTION POLICE"</span> ON ITSELF, EVERY DAY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"ABSTRACTION POLICE"', def: "One of ~20-30 daily routines where Claude finds duplicated code patterns across the codebase and unifies them — unprompted", startSeconds: 55, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
