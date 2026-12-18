/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~52:23-52:55). ~31.6s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-bezos_amazons-words.json";

export const FPS = 30;
export const DURATION = 948;

const LINES = [
  "How many had the idea for an online bookstore,",
  "online retailer, online any of that?",
  "There we go. And how many Amazons?",
  "Yeah, totally. You know, and and by the way,",
  "Jeff, like everybody who knows Jeff, everybody's heard him",
  "talk, you're like, \"Oh, he's very special.",
  "That's a special CEO right there.\" And and that",
  "look and that's our business is to invest in",
  "that kind of very very special individual.",
  "And they're super rare. And so I think in many",
];

export const ClipKalanickBezosAmazons: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-bezos_amazons.mp4")}
    headline={
      <>
        "HOW MANY <span style={{ color: "#ff5a1f" }}>AMAZONS</span> ARE THERE?"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "RARE FOUNDERS", def: "The idea is common — a generational CEO who actually executes it is not", startSeconds: 6, durationSeconds: 10 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
