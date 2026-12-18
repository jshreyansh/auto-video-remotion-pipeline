/**
 * Clip-lane batch, 2026-07-27. Source: "Boris Cherny: Building Claude
 * Code" (Y Combinator), https://youtu.be/qyPCVqFUyDo (excerpt
 * ~18:52-19:14). ~21.9s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/boris-opus_draws-words.json";

export const FPS = 30;
export const DURATION = 658;

const LINES = [
  "someone figured out that you can give Opus 5",
  "Open CV. Oh and you can have a draw.",
  "And so something you can do is you can",
  "ask Opus like hey use open open CV to",
  "like draw this image and it's actually quite good.",
  "It can do like portraits. It can draw like",
  "animals. It can do like landscapes.",
  "And we didn't train the model to draw like",
  "it's just like the solicitation gap.",
  "Like if you ask it to do it the",
  "right way, it",
];

export const ClipBorisOpusDraws: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/boris-opus_draws.mp4")}
    headline={
      <>
        NOBODY TRAINED IT TO DRAW. <span style={{ color: "#ff5a1f" }}>IT CAN DRAW ANYWAY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Boris Cherny", role: "Creator", company: "Claude Code, Anthropic", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE SOLICITATION GAP", def: "Opus 5 can draw portraits, animals, and landscapes via OpenCV — a capability nobody trained, just never asked for right", startSeconds: 8, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
