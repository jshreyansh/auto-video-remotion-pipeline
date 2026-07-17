/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 00:07:43-00:08:36). ~53s fair-use
 * commentary excerpt — the survey's headline finding with Lenny's
 * reaction, plus definitionCard + paper stat-chip commentary layer.
 *
 * Speakers confirmed against the transcript's turn structure (Noam
 * presents every survey slide; Lenny's reply "I didn't expect it to be
 * so even" is on-camera at ~45s), not from visual similarity alone.
 * First use of paper TornLabel stat chips over clip footage (overlays
 * prop) — a number chip timed to the spoken stat.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-split-in-two-words.json";

export const FPS = 30;
export const DURATION = Math.round(53.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "the company they work for, the",
  "company size, their level etc. Half",
  "of the people in tech are",
  "feeling incredible, energized, amplified, excited about",
  "the technology and the future of,",
  "you know, their role. And the",
  "other half feel like the future",
  "is unclear. They feel destabilized. They",
  "feel diminished. Um, other negative emotions",
  "around that. It's uh it's a",
  "very interesting picture that really cuts",
  "the tech workforce in half and",
  "that's what we'll see in a",
  "second. It feels so like yes,",
  "this feels correct as we we",
  "look at people in tech. Like",
  "it just uh is so clear",
  "that this happening and what's interesting",
  "is it's 50/50 in the results.",
  "I didn't expect to be so",
  "even. That was a really interesting",
  "takeaway.",
];

export const ClipLennySplitInTwo: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-split-in-two.mp4")}
    headline={
      <>
        6,000 TECH WORKERS SURVEYED: THE INDUSTRY IS <span style={{ color: "#ff5a1f" }}>SPLITTING IN TWO</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE SURVEY",
      def: "~6,000 tech workers, 2nd annual run — Lenny's Newsletter × Noam Segal",
      startSeconds: 3,
      durationSeconds: 7,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
      { name: "Lenny Rachitsky", role: "Host", company: "Lenny's Podcast", showAtSeconds: 39.6 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <TornLabel text="EXACTLY 50 / 50" position={{ x: 540, y: 1555 }} delay={f(46.0)} fontSize={46} rotate={-2} seed="split-chip" />
    }
  />
);
