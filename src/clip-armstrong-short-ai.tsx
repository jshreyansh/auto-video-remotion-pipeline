/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 01:27:51-01:29:21). ~90.3s
 * fair-use commentary excerpt (longer than most of this batch - the
 * hot-take needs its full reasoning to land, per
 * docs/CLIP_LANE_WORKFLOW.md's "up to 90s if justified"). Speaker IDs
 * confirmed via extracted frame: Nikhil Kamath self-identifies as "the
 * stock trader investor" delivering the take; Brian Armstrong's replies
 * are brief prompts/agreement.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/armstrong-short-ai-words.json";

export const FPS = 30;
export const DURATION = Math.round(90.3 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Like me, the stock trader investor, I'm",
  "starting to feel at this point that",
  "if I were to take every private",
  "company in AI and short their stock",
  "today, in 5 years I might make",
  "money. Okay. Why why do you feel",
  "that? Because it's a bubble or what?",
  "It feels a bit like the internet",
  "bubble. uh I'm not saying AI will",
  "not have a use case but again",
  "this is a very like immature understanding",
  "of somebody who does not who's not",
  "an expert at the science I'm not",
  "an engineer or in that domain but",
  "I feel like all of these models",
  "will get to a point where they're",
  "very similar to each other mh uh",
  "either by copying or reverse engineering or",
  "whatever there will come a point where",
  "these models become so similar to each",
  "other that more countries will go the",
  "China way where I think the world",
  "was getting globalized. The next phase is",
  "the world gets fragmented. India will have",
  "its own copy of the model. Another",
  "country will have its own copy. Mhm.",
  "Uh the tokens, the energy, all of",
  "that will sit domestically within our country.",
  "It might not be the at the",
  "cutting edge but it'll do the job.",
  "If the world goes in that direction,",
  "I don't see the reason to pay",
  "the multiples that these private companies have",
  "today.",
];

export const ClipArmstrongShortAi: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-short-ai.mp4")}
    headline={
      <>
        ZERODHA FOUNDER: I'D SHORT <span style={{ color: "#ff5a1f" }}>EVERY PRIVATE AI COMPANY TODAY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Nikhil Kamath", role: "Co-founder, Zerodha", company: "Host, People by WTF", showAtSeconds: 0.3 },
    ]}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"I MIGHT MAKE MONEY\""} position={{ x: 540, y: 1555 }} delay={f(6.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="short-ai-chip" />
      </>
    }
  />
);
