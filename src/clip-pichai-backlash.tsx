/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:09:16-00:10:24). ~68.0s fair-use commentary
 * excerpt with headline + definition-card/stat-chip commentary layer.
 * Speaker IDs: Karpathy via on-screen lower-third, Sarah Guo via her
 * Conviction reference, Pichai unambiguous; Hard Fork hosts tagged as a
 * pair (solo shots don't safely distinguish Roose vs Newton).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/pichai-backlash-words.json";

export const FPS = 30;
export const DURATION = Math.round(68.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Let's uh, talk about public perception.",
  "Uh, the New York Times CNN",
  "did a poll this week found",
  "that only about 16% of people",
  "say that AI is mostly good,",
  "about 35% say it's mostly bad.",
  "What do you make of the",
  "AI backlash that we're seeing right",
  "now? And how much leverage do",
  "you think Google has to change",
  "that perception? Me, AI is uh",
  "you know, always viewed it as",
  "the most profound technology humanity will",
  "ever work on. It's progressing at",
  "an extraordinary pace. I you know,",
  "humans aren't evolved to process that",
  "much change. And there are I",
  "I think people rightfully so uh",
  "are anxious about you know, what",
  "what is the future that this",
  "technology will bring. So, to me,",
  "you know, I I I understand",
  "it. I think it feels to",
  "me natural with like such a",
  "profound technology shift. We've had far",
  "simpler technology shifts where there has",
  "been anxiety around those shifts. This",
  "is of a scale unlike anything",
  "we've we've seen before.",
];

export const ClipPichaiBacklash: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-backlash.mp4")}
    headline={
      <>
        ONLY 16% OF PEOPLE THINK AI IS GOOD. <span style={{ color: "#ff5a1f" }}>GOOGLE'S CEO RESPONDS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kevin Roose & Casey Newton", role: "Hosts", company: "Hard Fork · NYT", showAtSeconds: 0.4 },
      { name: "Sundar Pichai", role: "CEO, Google & Alphabet", company: "Hard Fork", showAtSeconds: 27.0 },
    ]}
    sourceLabel="SOURCE: HARD FORK (NYT) · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"16% MOSTLY GOOD · 35% MOSTLY BAD"} position={{ x: 540, y: 1555 }} delay={f(8.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="p2-chip" />
        <TornLabel text={"\"HUMANS AREN'T EVOLVED TO PROCESS THIS MUCH CHANGE\""} position={{ x: 540, y: 1655 }} delay={f(40.0)} fontSize={28} rotate={1.5} seed="p2-chip2" />
      </>
    }
  />
);
