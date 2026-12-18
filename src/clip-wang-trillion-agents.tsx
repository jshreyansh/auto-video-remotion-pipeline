/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~25:01-25:21). Fair-use commentary excerpt with definition-card commentary layer, explaining the reference in Wang's own words for viewers new to it. Per current
 * batch convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-trillion-agents-words.json";

export const FPS = 30;
export const DURATION = 628;

const LINES = [
  "when I started a company back in my",
  "day, we wrote code. Um And now, you",
  "know, I'm sure nobody here writes code anymore.",
  "That's ridiculous. But um but now it's about",
  "how do you orchestrate the agents together? And",
  "then it's like, how do you develop these",
  "organizations of agents? Like, how do you get",
  "like a million agents to work together well?",
  "And then it'll be, how do you get",
  "like a trillion agents to work together well?",
  "Like,",
];

export const ClipWangTrillionAgents: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-trillion-agents.mp4")}
    headline={
      <>
        ALEXANDR WANG: CODE, THEN AGENTS, THEN <span style={{ color: "#ff5a1f" }}>A TRILLION AGENTS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "AGENT ORCHESTRATION", def: "Wang's read on where engineering work is headed: from writing code, to orchestrating agents, to organizing millions — then trillions — of agents working together.", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
