/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~4:38-5:26,
 * with The Economist's own mid-roll subscribe bumper cut out via a
 * two-segment splice — see clip_windows notes). ~37.8s fair-use commentary
 * excerpt with definition-card commentary layer. Headline leads with the
 * speaker's name per the 2026-07-29 permanent convention
 * (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-money-2036-words.json";

export const FPS = 30;
export const DURATION = 1133;

const LINES = [
  "I'll make another prediction. Money won't matter in 2036.",
  "I'm not sure that the people who bought your",
  "shares think that money won't matter in 2036. What",
  "do you want money for? You you want money",
  "for goods and services, right? You want money for",
  "obviously food, housing, transport, entertainment. Um well, if that",
  "is so abundant that uh there's more that the",
  "robots and AI are providing more goods and services",
  "than you than any human could possibly consume. What",
  "do you need money for in that case?",
];

export const ClipMuskMoney2036: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-money-2036.mp4")}
    headline={
      <>
        ELON MUSK: <span style={{ color: "#ff5a1f" }}>MONEY WON'T MATTER BY 2036</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "2036", def: "The year Musk predicts money stops mattering — once robots and AI outproduce anything humans could consume", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);
