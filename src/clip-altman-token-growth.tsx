/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~35:17-36:04). ~47.2s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-token_growth-words.json";

export const FPS = 30;
export const DURATION = 1416;

const LINES = [
  "Six and a half years ago, the world",
  "token leader was an OpenAI employee using about",
  "a 100,000 tokens a month. And this seemed",
  "ludicrous at the time. The worldwide average uh",
  "per capita was like zero. Uh now the",
  "worldwide average of tokens per month which I",
  "think tokens are the dumbest metric but it's",
  "what what we have is like a 100",
  "thousand and the token leader at OpenAI uses",
  "something in the hundreds of billions. If that",
  "happens again which I think it probably will",
  "uh then in another six and a half",
  "years the average person uses let's say 500",
  "billion tokens a month and the token leader",
  "uses a quadrillion or quadrillions of tokens a",
  "month. Um, and I think that will just",
  "become the expectation.",
];

export const ClipAltmanTokenGrowth: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-token_growth.mp4")}
    headline={
      <>
        SAM ALTMAN: THE AVERAGE PERSON WILL USE <span style={{ color: "#ff5a1f" }}>500 BILLION AI TOKENS</span> A MONTH WITHIN 6 YEARS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "TOKENS", def: "The basic unit of AI text processing — today the average person uses ~100,000 a month; OpenAI's heaviest user burns through hundreds of billions", startSeconds: 3, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);
