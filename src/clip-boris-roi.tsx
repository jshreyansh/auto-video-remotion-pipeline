/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~23:52-25:18). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-roi-words.json";

export const FPS = 30;
export const DURATION = 2581;

const LINES = [
  "And I think some companies are actually thinking",
  "about it wrong because they're focused purely on",
  "the I part of it. And so they",
  "think about okay, here's my investment. How do",
  "I reduce it? How do I cost cut?",
  "Obviously, this is important and you should just",
  "do this. And you know, there's a bunch",
  "of tools for this. You can use uh",
  "opus plan mode. You can use advisor models.",
  "You can use a lower effort setting. You",
  "can use a cheaper model. So maybe everything",
  "doesn't need opus or you know maybe you",
  "can use haiku. Maybe you can use sonnet.",
  "And of course you like you write evals",
  "to kind of figure this out. But I",
  "think actually the far more important part is",
  "the r. So how do you improve the",
  "return that you're seeing from models? And and",
  "I think the biggest lesson here that we've",
  "seen from successful customers is you want to",
  "give engineers the freedom to experiment. You want",
  "to give everyone the freedom to experiment so",
  "that they come up with new use cases.",
  "You want people to experiment and you want",
  "to create this culture where people feel safe",
  "experimenting and they will surprise you. Yeah. It's",
  "not going to be your most senior engineer",
  "that comes up with like some brilliant idea.",
  "It's going to be maybe a new grad.",
  "You know, it's not going to be some",
  "engineer that figures out how do you automate",
  "this marketing process. It might be a marketing",
  "person somewhere in the corner of the org",
  "that you've never met but that comes up",
  "with a brilliant idea and they're because they're",
  "experimenting. And so the thing you want to",
  "encourage up front is this experimentation. If there's",
  "an internal use case and it takes off",
  "or there's a product and it takes off",
  "and it uses a lot of tokens but",
  "it's successful that's when you go in and",
  "you want to optimize it. But if you",
  "don't do the first part you'll never find",
  "opportunity. And um then once you find opportunity",
  "then",
];

export const ClipBorisRoi: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-roi.mp4")}
    headline={
      <>
        BORIS CHERNY: MOST COMPANIES GET AI ROI <span style={{ color: "#ff5a1f" }}>COMPLETELY BACKWARDS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "RETURN OVER INVESTMENT", def: "Stop optimizing cost first — give people freedom to experiment. The best AI use case usually comes from the person you'd least expect", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
