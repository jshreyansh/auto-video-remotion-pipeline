/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~18:20-19:16). ~56.6s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-pirate_navy-words.json";

export const FPS = 30;
export const DURATION = 1697;

const LINES = [
  "You don't realize that when you get big there",
  "actually are different rules. Yeah. You and they're not",
  "just the rules, there's the there's the vibes when",
  "the when the pirate becomes the navy.",
  "We talk about this at the farm a lot.",
  "When you're the upstart and you're battling the man,",
  "you can go hard in ways that if you",
  "do it when you're the big the big dog,",
  "it's not okay. Yeah. It's very that you're viewed",
  "entirely differently. Yeah. And I didn't I hadn't consumed",
  "that information. It actually helped me because, you know,",
  "when we started the firm, we were the upstart",
  "and I I talked just crazy about the other",
  "VCs and this and that and you know, call",
  "them and but like at some point like I",
  "could feel it turning. Yeah. And I remembered what",
  "happened to him and I was like and we",
  "we actually had a whole thing like we're not",
  "the pirates anymore.",
];

export const ClipKalanickPirateNavy: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-pirate_navy.mp4")}
    headline={
      <>
        WHEN THE PIRATE BECOMES THE <span style={{ color: "#ff5a1f" }}>NAVY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "PIRATE → NAVY", def: "Startup aggression is fair game — until you're the one running the show", startSeconds: 11, durationSeconds: 11 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
