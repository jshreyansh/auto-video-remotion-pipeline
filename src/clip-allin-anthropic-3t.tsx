/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~29.0s fair-use commentary excerpt -
 * full moment with its own build-up/context (matches this pipeline's
 * established clip-lane length, per 2026-07-11 direction), plus a real
 * definitionCard commentary layer on top of the caption.
 *
 * Speaker confirmed via on-camera framing + direct name-address in the
 * source dialogue, cross-checked against a multi-panel grid frame (not
 * assumed from room/visual similarity alone - two different speakers in
 * this episode share a near-identical home-office setup).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/allin-anthropic-3t-words.json";

export const FPS = 30;
export const DURATION = Math.round(29.0 * FPS);

const LINES = [
  "chance Anthropics IPO will happen this",
  "year on light volume 360K. And",
  "uh two weeks ago, Gavin Baker,",
  "another bestie, said he thinks they're",
  "going to end 2026 with over",
  "a hundred billion dollars in revenue",
  "and very profitable. He said a",
  "couple of us guests on the",
  "program that he thinks it would",
  "trade at three trillion right now",
  "if it went public. Chimath, you",
  "made a great call on the",
  "pod.",
];

export const ClipAllinAnthropic3T: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-anthropic-3t.mp4")}
    headline={
      <>
        ANTHROPIC COULD BE WORTH <span style={{ color: "#ff5a1f" }}>"$3 TRILLION"</span> RIGHT NOW
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE CLAIM",
      def: "A hedge fund CEO's estimate - not a confirmed valuation",
      startSeconds: 8,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "David Sacks", role: "Host", company: "All-In Podcast", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
