/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~12.3s fair-use commentary excerpt -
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
import words from "../public/audio/clip-lane/allin-never-seen-this-words.json";

export const FPS = 30;
export const DURATION = Math.round(12.3 * FPS);

const LINES = [
  "So let me be provocative here.",
  "If these guys end a year",
  "over a 100red billion, I think",
  "that they're on a revenue trajectory",
  "that they could 3 to 5x",
  "again next year.",
];

export const ClipAllinNeverSeenThis: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-never-seen-this.mp4")}
    headline={
      <>
        WE'VE <span style={{ color: "#ff5a1f" }}>"NEVER SEEN"</span> GROWTH LIKE THIS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE CLAIM",
      def: "No historical precedent for this growth rate, he says",
      startSeconds: 3,
      durationSeconds: 7,
    }}
    speakers={[
    { name: "Chamath Palihapitiya", role: "Host", company: "All-In Podcast", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
