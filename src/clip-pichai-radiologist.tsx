/**
 * Clip-lane batch, 2026-07-13. Source: "Sundar Pichai on A.I. Backlash, the Future of Work and Google's Next Era (Hard Fork)",
 * https://youtu.be/RgV57kDzcng (excerpt 00:15:19-00:16:13). ~54.0s fair-use commentary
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
import words from "../public/audio/clip-lane/pichai-radiologist-words.json";

export const FPS = 30;
export const DURATION = Math.round(54.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "The radiologist analogy has been a",
  "fascinating. It's been now a decade",
  "running. I look at myself and",
  "I say, \"Well, I've gotten a",
  "lot more scans in my life",
  "than my dad ever did.\" And",
  "each of the scans have like",
  "10x the amount of information than",
  "his scans had because they were",
  "constrained by a printing film versus",
  "us being digital. And I think",
  "that number is going to be",
  "10x in 10 years. So, where",
  "is that projection going into? You",
  "know, you are actually going to",
  "need AI to keep up, right?",
  "With the with that demand coming.",
  "So, I think it's non-linear how",
  "the impact of all this will",
  "be. This is not I don't",
  "want to be um I don't",
  "want in any way to minimize",
  "every technology shift brings disruption with",
  "it. And, you know, I think",
  "it you know, there will be",
  "disruption and we as a society",
  "need to be super serious about",
];

export const ClipPichaiRadiologist: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/pichai-radiologist.mp4")}
    headline={
      <>
        AI WAS SUPPOSED TO REPLACE RADIOLOGISTS. <span style={{ color: "#ff5a1f" }}>THE OPPOSITE HAPPENED</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE 2016 BET",
      def: "Hinton said stop training radiologists - a decade later, demand grew",
      startSeconds: 3,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Sundar Pichai", role: "CEO, Google & Alphabet", company: "Hard Fork", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: HARD FORK (NYT) · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"10X THE SCANS → 10X AGAIN IN 10 YEARS"} position={{ x: 540, y: 1555 }} delay={f(26.0)} color={PAPER_THEME.primary} fontSize={34} rotate={-2} seed="p4-chip" />
      </>
    }
  />
);
