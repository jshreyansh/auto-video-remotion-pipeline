/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~16:08-16:38). ~30.3s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-breakup_metaphor-words.json";

export const FPS = 30;
export const DURATION = 910;

const LINES = [
  "there's that feeling that's so horrible at the time,",
  "you know? Yeah. It was there was a love",
  "affair there and that's almost the way I would",
  "put it. And a lot of people talk about",
  "well you know are you mad about this or",
  "that? You upset that that happened and I'm like",
  "when you when you fall in love again you",
  "don't think about the ex very much.",
  "Yeah. That's it. So then you can just be",
  "like it was a good time.",
  "Yeah. She got a little crazy at the end.",
];

export const ClipKalanickBreakupMetaphor: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-breakup_metaphor.mp4")}
    headline={
      <>
        HOW KALANICK MAKES PEACE WITH LOSING <span style={{ color: "#ff5a1f" }}>UBER</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE EX ANALOGY", def: "\"When you fall in love again, you don't think about the ex very much\"", startSeconds: 18, durationSeconds: 10 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
