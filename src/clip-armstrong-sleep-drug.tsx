/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 02:04:07-02:04:56). ~49.4s
 * fair-use commentary excerpt. Speaker IDs confirmed via extracted
 * frames: Nikhil Kamath pushes the question, Brian Armstrong answers
 * with the sleep-supplement story.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/armstrong-sleep-drug-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.4 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "but you didn't answer my question, bro.",
  "Which part? What is the one thing",
  "I should take? Oh, the part you",
  "should take, eat, ingest. Um, well, okay.",
  "So, I'm not I'm not a doctor,",
  "but I the the general ones are",
  "I actually think like, you know, sleep",
  "if if sleep was a drug on",
  "the market, it would be like the",
  "most effective drug on the market and",
  "it's free. So, it's nice. Everyone should",
  "probably get better sleep, track that. Um,",
  "so I love supermarkets. Wherever whenever I",
  "travel, the first thing I do is",
  "go to a supermarket. Yeah. I went",
  "to Awan and they had these like",
  "jellies called sleep. They have melatonin, theanine,",
  "and GABA. Yeah. So, you meant to",
  "take one. I've been taking four, five,",
  "six. Okay. And sleep is solved. Okay.",
  "Even with the jet lag and don't",
  "overdo it.",
];

export const ClipArmstrongSleepDrug: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-sleep-drug.mp4")}
    headline={
      <>
        COINBASE CEO: SLEEP IS <span style={{ color: "#ff5a1f" }}>THE MOST EFFECTIVE DRUG ON EARTH</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Brian Armstrong", role: "Co-founder & CEO", company: "Coinbase", showAtSeconds: 7.7 },
    ]}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"FREE. EFFECTIVE. UNDERUSED."} position={{ x: 540, y: 1555 }} delay={f(15.0)} color={PAPER_THEME.primary} fontSize={36} rotate={-2} seed="sleep-drug-chip" />
      </>
    }
  />
);
