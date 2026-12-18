/**
 * Caption-style A/B test — Cycle 3, Variant A (per-word pop-in + active-word
 * highlight — the control, i.e. every clip this account has ever posted).
 * See experiments/hook-test-log.json.
 *
 * Source: "The full-length interview with Elon Musk" (The Economist),
 * https://youtu.be/XuoqKYxDHVc (excerpt ~4:38-5:26, with The Economist's own
 * mid-roll subscribe bumper cut out via a two-segment splice). ~37.8s
 * fair-use commentary excerpt, same cut as clip-musk-money-2036.tsx.
 *
 * All three cycle-3 variants share source, footage, cut bounds, captions
 * text, headline, speaker tag, sourceLabel and duration. The ONLY difference
 * is how the caption line is presented:
 *   A — per-word pop-in, spoken word tinted brand-orange (this file, control)
 *   B — per-word pop-in, NO active-word tint (all words in theme text color)
 *   C — whole line arrives as one block, no per-word stagger, no tint
 * A-vs-B isolates the color highlight; B-vs-C isolates the per-word stagger.
 *
 * Two prior findings are APPLIED here rather than re-tested:
 *  - Cycle 1: headline held at the contrarian-claim / stated-verdict
 *    archetype ("MONEY WON'T MATTER BY 2036"), led by the recognition
 *    anchor (speaker name) per the 2026-07-29 convention.
 *  - Cycle 2: no definition card. The early card (2.0s) measurably hurt
 *    retention vs. the no-card control, so the card is dropped entirely -
 *    which also keeps the first 3 seconds free of any visual element
 *    competing with the captions under test.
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

export const ClipMuskCaptionTestA: React.FC = () => (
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
    captionRevealMode="word"
    captionHighlightActiveWord
  />
);
