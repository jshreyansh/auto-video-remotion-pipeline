/**
 * Caption-style A/B test — Cycle 3, Variant C (phrase-chunked: the whole
 * line arrives as one block, no per-word stagger, no active-word highlight).
 * See experiments/hook-test-log.json and the full design comment in
 * clip-musk-caption-test-a.tsx.
 *
 * Source: "The full-length interview with Elon Musk" (The Economist),
 * https://youtu.be/XuoqKYxDHVc (excerpt ~4:38-5:26). ~37.8s fair-use
 * commentary excerpt, byte-identical cut/captions/headline to variants A
 * and B. Line switching still comes from the real per-word timings, so the
 * captions stay in sync with speech - only the within-line stagger is gone.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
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

export const ClipMuskCaptionTestC: React.FC = () => (
  <ClipLaneVideo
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
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    captionRevealMode="line"
    captionHighlightActiveWord={false}
  />
);
