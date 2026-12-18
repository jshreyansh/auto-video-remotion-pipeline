/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~3:27-4:29). ~62s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-anchor_fundraise-words.json";

export const FPS = 30;
export const DURATION = 1860;

const LINES = [
  "I would say, \"Um, we don't know what like",
  "this is going to be one of the hottest",
  "deals in Silicon Valley this year.",
  "We don't know where the price is going to",
  "be, where it's going to go to, but it's",
  "at least blank.\" And I call this the uncapped",
  "anchor. Meaning, I'm never in a place where I'm",
  "negotiating with somebody where I'm here and they're here",
  "and we meet in the middle.",
  "I'm always saying it's at least this and it",
  "can go up, but I start low.",
  "So, it all go so that everybody's pumped, leaning",
  "forward. He's like, \"Okay, you can see body language.",
  "You can read. It's good.\" You go to the",
  "next The next guy literally comes to your office.",
  "An hour later, same thing happens.",
  "He's fired up. I'm showing all the analytics.",
  "It's great. Uh, okay. So, we're interested.",
  "What's What are you thinking about price?",
  "Whatever. I'm like, it's if the last one was",
  "at least 2x our previous round.",
  "It just became 3x. I'll say, \"We don't know. One of",
];

export const ClipKalanickAnchorFundraise: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-anchor_fundraise.mp4")}
    headline={
      <>
        THE FUNDRAISING TRICK KALANICK CALLS THE <span style={{ color: "#ff5a1f" }}>UNCAPPED ANCHOR</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "UNCAPPED ANCHOR", def: "Never naming a price, only a rising floor — to whipsaw investors against each other", startSeconds: 15, durationSeconds: 12 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
