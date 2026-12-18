/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~59:32-60:18). ~45.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-tiktok-words.json";

export const FPS = 30;
export const DURATION = 1366;

const LINES = [
  "And I deleted Tik Tok because it was just",
  "like too powerful. Uh, you were addicted to Tik",
  "Tok. You know, I uh, so here's a crazy",
  "thing that happened. When we were building the Sora",
  "app, I made myself get addicted to Tik Tok",
  "cuz I wanted to just like learn.",
  "I was like, you know, I I had never",
  "really used it before. I mean, I like people",
  "would send me a TikTok or whatever, but I",
  "never got sucked into it. And I was like,",
  "I really don't want to build something that is",
  "going to have that kind of thing, absorb people's",
  "time, but not and I loved it.",
  "I love Tik Tok. I really thought it was",
  "great. Um, and then I thought I could like",
  "control it. I was like, \"Oh, you know, it's",
  "actually kind of fun, but I only use it",
  "for like 10 minutes to wind down before bed",
  "and I'm like totally in control of it.\" And",
  "then it was like an hour one night and",
  "then some Saturday afternoon I was on the couch",
  "for like 3 hours and I was",
];

export const ClipAltmanTiktok: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-tiktok.mp4")}
    headline={
      <>
        OPENAI'S CEO GOT <span style={{ color: "#ff5a1f" }}>ADDICTED TO TIKTOK</span> ON PURPOSE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "3 HOURS", def: "How long Altman says he once spent on the couch on TikTok — deliberately, to study it while building Sora", startSeconds: 22, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);
