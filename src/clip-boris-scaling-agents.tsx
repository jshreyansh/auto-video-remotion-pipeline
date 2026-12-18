/**
 * Clip-lane batch, 2026-08-02. Source: "Loop Engineering to Graph
 * Engineering" (Phi Long Tran / AMD's "Innovation Unlocked" w/ Mark
 * Papermaster interviewing Boris Cherny), https://youtu.be/BOOfy3Yshtw
 * (excerpt ~18:16-19:42). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the loop/graph-engineering
 * concept in Boris's own words for viewers new to the term. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-scaling-agents-words.json";

export const FPS = 30;
export const DURATION = 2575;

const LINES = [
  "and our job is to to help companies",
  "along the way. You know, like one thing",
  "that I've seen companies go through is this",
  "kind of natural transition from not using AI",
  "to, you know, every engineer running one agent",
  "to every engineer running 10 agents, then a",
  "100 agents, then a thousand agents. And there",
  "there's sort of these like traits that go",
  "with each of these. So, you know, with",
  "one agent, uh, engineers are using this agent",
  "to kind of like write the code and",
  "you're kind of focused on it. You're still",
  "kind of singlethreaded. You're working on one task.",
  "Then at some point you kind of get",
  "to the point where you kind of trust",
  "the agent and you're like okay maybe maybe",
  "it's actually doing the right thing. Maybe while",
  "it works I can start a second one.",
  "Yeah. And engineers kind of naturally figure this",
  "out like maybe you'll have like multiple checkouts",
  "of the same repository or you know multiple",
  "views of the same code. So while the",
  "agent works you can uh you know work",
  "on something else and maybe you can scale",
  "up to like 10 agents. This way what",
  "you're doing is you're essentially roundroining through the",
  "agents. You start the work in one you",
  "move on to the second you you do",
  "the work there you move on to the",
  "third. And this is kind of the workflow",
  "that we've now support really well in uh",
  "the the desktop app. Um so both for",
  "quad code and for co-work you start a",
  "session you just start a second session you",
  "can you can move on you can have",
  "multiple stuff running in parallel but then it",
  "gets really interesting once you scale this up",
  "a little bit more and I I think",
  "like when I look at most companies they're",
  "still somewhere between step one and two. Yes.",
  "And uh when I look at anthropic we're",
  "probably somewhere around step three on average. So",
  "most engineers are running dozens or hundreds of",
  "agents",
];

export const ClipBorisScalingAgents: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-scaling-agents.mp4")}
    headline={
      <>
        BORIS CHERNY: MOST COMPANIES STILL RUN <span style={{ color: "#ff5a1f" }}>JUST 1-2 AI AGENTS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE AGENT SCALING CURVE", def: "1 agent, then 10, then 100s — Boris Cherny's real framework for how engineers actually scale up AI agent usage, stage by stage", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: AMD "INNOVATION UNLOCKED" · YOUTUBE'
    endCardOnly
  />
);
