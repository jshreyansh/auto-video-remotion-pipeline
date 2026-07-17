/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 00:53:21-00:54:24). ~63s fair-use
 * commentary excerpt — the fear-ranking reveal (job loss near the bottom,
 * overwork at the top), rank card + fear chip timed to the reveal.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-real-fear-words.json";

export const FPS = 30;
export const DURATION = Math.round(63.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "would make sense that if we",
  "had a question and one of",
  "the options to respond to that",
  "question were, I'm worried about losing",
  "my job to AI, that it",
  "would rank fairly high. But when",
  "we look at this slide and",
  "when we look at when people",
  "are asked, you know, what are",
  "your concerns and what's bothering you",
  "right now? What what are you",
  "afraid of in tech? Losing my",
  "job to AI is actually second",
  "to last on that list. And",
  "instead, what we saw rise up",
  "to the top is the expectation",
  "to do more for the same",
  "pay. It's almost as if we",
  "we're all feeling like we're being",
  "squeezed and squeeze and squeeze some",
  "more to accomplish more things in",
  "less time for the same pay.",
  "And so that fear of being",
  "overworked is by far the the",
  "dominant fear alongside the second item",
  "in this list which is that",
  "the pace is becoming unsustainable.",
];

export const ClipLennyRealFear: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-real-fear.mp4")}
    headline={
      <>
        TECH'S #1 FEAR <span style={{ color: "#ff5a1f" }}>ISN'T</span> LOSING YOUR JOB TO AI
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "SECOND TO LAST",
      def: "'Losing my job to AI' — only 22% ranked it a top fear",
      startSeconds: 14,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <TornLabel text="#1 FEAR: MORE WORK, SAME PAY" position={{ x: 540, y: 1555 }} delay={f(35.5)} color={PAPER_THEME.primary} fontSize={40} rotate={-2} seed="fear-chip" />
    }
  />
);
