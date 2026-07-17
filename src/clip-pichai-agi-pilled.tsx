/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:25:13-00:26:44). ~91.0s fair-use commentary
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
import words from "../public/audio/clip-lane/pichai-agi-pilled-words.json";

export const FPS = 30;
export const DURATION = Math.round(91.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "The last time we had you",
  "on, um we asked you about",
  "AGI and your feelings about the",
  "term, and at the time you",
  "responded that it didn't really matter",
  "whether you've reached AGI or not,",
  "because the systems are going to",
  "be very, very capable, and Google's",
  "strategy should be the same. Um",
  "I noticed that you did not",
  "say AGI in your keynote, Demis",
  "did, but but you did not.",
  "What's your relationship with the term",
  "AGI today, and sort of the",
  "idea that all of this progress",
  "is building towards something singular and",
  "world-changing? Oh, we are you know,",
  "there is inevitable progress towards AGI",
  "that's happening. I've long understood it,",
  "and you know, otherwise I wouldn't",
  "have pivoted the company 10 years",
  "ago to like put that technology",
  "at the heart and center of",
  "the company. Uh all I meant",
  "by that statement was even in",
  "the scenario AGI is going to",
  "take 10 years, the technology, which",
  "3 years out, will be so",
  "much more powerful than what we",
  "have today, that I don't want",
  "people to think because AGI is",
  "10 years out, you don't need",
  "to act or prepare. That is",
  "all my statement means in those",
  "contexts. Are you AGI-pilled? Uh well,",
  "I I absolutely, you know, uh",
  "I'm sure that the technology is",
  "making uh foundational progress towards AGI.",
  "I'm less able to predict with",
  "certainty whether it's in the 3-to-5-year",
  "time frame or 5-to-10-year time frame.",
  "The rate of progress over the",
  "last 1 to 2 years has",
  "made me feel it's on the",
  "closer side than not, and you",
];

export const ClipPichaiAgiPilled: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-agi-pilled.mp4")}
    headline={
      <>
        GOOGLE'S CEO ON AGI: "IT'S ON THE <span style={{ color: "#ff5a1f" }}>CLOSER SIDE</span> THAN NOT"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Kevin Roose & Casey Newton", role: "Hosts", company: "Hard Fork · NYT", showAtSeconds: 0.4 },
      { name: "Sundar Pichai", role: "CEO, Google & Alphabet", company: "Hard Fork", showAtSeconds: 30.0 },
    ]}
    sourceLabel="SOURCE: HARD FORK (NYT) · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"\"ARE YOU AGI-PILLED?\""} position={{ x: 540, y: 1555 }} delay={f(64.5)} color={PAPER_THEME.primary} fontSize={44} rotate={-2} seed="p6-chip" />
      </>
    }
  />
);
