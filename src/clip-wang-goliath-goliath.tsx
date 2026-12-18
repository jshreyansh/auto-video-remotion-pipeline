/**
 * Clip-lane batch, 2026-08-03. Source: Y Combinator "Startup School 2026",
 * Garry Tan interviewing Alexandr Wang (Scale AI founder, now Meta
 * Superintelligence Labs), https://youtu.be/sJ4VJWycX9M (excerpt
 * ~10:57-11:27; trimmed to end right before the interviewer's next
 * question, not mid-transition). Fair-use commentary excerpt with
 * definition-card commentary layer, explaining the reference in Wang's
 * own words for viewers new to it. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/wang-goliath-goliath-words.json";

export const FPS = 30;
export const DURATION = 885;

const LINES = [
  "it's much closer to Goliath versus Goliath. Like",
  "I think but maybe the startup is like",
  "a Mecca Goliath that is like vastly enhanced",
  "by the power of agents and AI and",
  "you know, the the large companies are the",
  "sort of like more traditional Goliath, so to",
  "speak. But I think that startups now like",
  "if you properly embrace AI agents and um",
  "figure out the way to leverage their strengths",
  "in the most like ambitious ways, you can",
  "easily outcompete incumbents.",
];

export const ClipWangGoliathGoliath: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/wang-goliath-goliath.mp4")}
    headline={
      <>
        ALEXANDR WANG: THIS ISN’T DAVID VS. GOLIATH ANYMORE — IT’S <span style={{ color: "#ff5a1f" }}>GOLIATH VS. GOLIATH</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Alexandr Wang", role: "Founder, Scale AI", company: "Meta Superintelligence Labs", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "GOLIATH VS. GOLIATH", def: "Wang's reframe of startup competition in the agent era: AI turns a scrappy startup into a “mega-Goliath” — it's no longer David vs. Goliath, it's Goliath vs. Goliath.", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
