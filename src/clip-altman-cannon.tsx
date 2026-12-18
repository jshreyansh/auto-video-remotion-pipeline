/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~38:42-40:14). ~92s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-cannon-words.json";

export const FPS = 30;
export const DURATION = 2760;

const LINES = [
  "the fifth day after Chad GBT launched was the",
  "day we crossed a million users and I had",
  "like watched it go up the first day and",
  "then come down in the afternoon and then go",
  "up the second day to a higher peak and",
  "then come down, go up the third day to",
  "a higher peak and then come down.",
  "And each of these days the researchers were like,",
  "\"Oh, that was some crazy flash in the pan",
  "PR thing. This is like over and you know",
  "that's not going to happen.\" And I had seen",
  "enough at YC that I knew that when something",
  "was growing like that completely organically, it this had",
  "all of the spectral signature to me of something",
  "that is like was going to happen.",
  "And then on the fifth day, it crossed a",
  "million users and I came home and that was",
  "when it really hit me that like we were",
  "about to become a company and it was going",
  "to go very fast and it was going to",
  "be a crazy like a like we were just",
  "going to turn into like a big company real",
  "quick. And I had watched what these founders went",
  "through and I came home and Ollie was like,",
  "\"Oh, I saw that you crossed a million years.",
  "Congratulations.\" I was like, \"You have no idea how",
  "bad this is. You have no idea what's about",
  "to happen. It's not just bad for me, it's",
  "bad for you, too. Like we have this nice",
  "quiet life, you know, it's really wonderful.",
  "It's about to like kind of go through a",
  "cannon. And that is what happened.",
  "But it was like a very abrupt transition.",
  "I knew it was going to come and I",
  "had watched other people go through it and I",
  "knew that it was like not a pleasant experience,",
  "but I was like, well, we're being shot at",
  "the cannon. Here we go.",
];

export const ClipAltmanCannon: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-cannon.mp4")}
    headline={
      <>
        THE NIGHT SAM ALTMAN KNEW HIS LIFE WAS ABOUT TO <span style={{ color: "#ff5a1f" }}>GO THROUGH A CANNON</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "DAY 5", def: "When ChatGPT crossed 1 million users — the moment Altman says he knew everything was about to change", startSeconds: 34, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);
