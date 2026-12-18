/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~103:21-104:04). ~44.3s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-deaf-daddy-words.json";

export const FPS = 30;
export const DURATION = Math.round(44.3 * FPS);

const LINES = [
  "we we also did a video where",
  "we helped a thousand deaf people hear",
  "again. Um and a lot of them",
  "it was just giving them like really",
  "really advanced hearing aids and that you",
  "know and they just hadn't heard in",
  "years. And there's this one scene we",
  "did where um a a guy had",
  "a newborn child that was like a",
  "couple years old but was deaf since",
  "the the child was born and had",
  "never heard his child. And so we",
  "we put it in and it like",
  "really really amplified sound where he could",
  "actually hear. He hadn't heard sound in",
  "god knows how long. And then the",
  "first thing um he heard is we",
  "we had his child just say daddy",
  "and he like lost it. That was",
  "the first word he heard in years.",
  "And it was the first time he",
  "ever heard her. And um I don't",
  "even know why that memory popped my",
  "head. But yeah, that was that was",
  "a like one of the most special",
  "things we've we've ever filmed was like",
  "that moment right there. I was like,",
  "\"Wow, that's crazy.\"",
];

export const ClipMrbeastDeafDaddy: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-deaf-daddy.mp4")}
    headline={
      <>
        THE FIRST WORD A DEAF DAD <span style={{ color: "#ff5a1f" }}>EVER HEARD WAS "DADDY"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "THE HEARING PROJECT", def: "MrBeast funded advanced hearing aids for 1,000 deaf people worldwide", startSeconds: 3, durationSeconds: 11 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);
