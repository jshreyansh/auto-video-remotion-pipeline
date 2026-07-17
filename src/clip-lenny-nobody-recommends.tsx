/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 00:31:44-00:32:45). ~61s fair-use
 * commentary excerpt — the NPS chart reveal (every role's NPS negative)
 * with Lenny's reaction, NPS definition card + zero-promoters stat chip.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-nobody-recommends-words.json";

export const FPS = 30;
export const DURATION = Math.round(61.5 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "What you're seeing here is that",
  "no one is a promoter of",
  "their role in tech right now.",
  "Not even founders who are by",
  "far the happiest happy go-lucky people",
  "in in tech right now. Founders",
  "would not recommend their roles. Neither",
  "would people in sales or go",
  "to market. PMs, operations, engineering, and",
  "the worst of all, designers and",
  "researchers, my community are the least",
  "likely to recommend their role to",
  "other people coming into tech. It's",
  "sort of like saying, you know,",
  "I'm I'm kind of swimming in",
  "this pool. The water's kind of",
  "okay, but you shouldn't come into",
  "these these tech waters. They ain't",
  "for you. My god, what an",
  "interesting takeaway and and part of",
  "this research. So, just looking at",
  "this chart just as people are",
  "seeing this uh just like nobody",
  "everyone's like, \"Nope, don't do what",
  "I do.\"",
];

export const ClipLennyNobodyRecommends: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-nobody-recommends.mp4")}
    headline={
      <>
        <span style={{ color: "#ff5a1f" }}>NOBODY</span> IN TECH RECOMMENDS THEIR OWN JOB ANYMORE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "NPS",
      def: "Would you recommend your job? 0 = neutral · below 0 = actively wouldn't",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
      { name: "Lenny Rachitsky", role: "Host", company: "Lenny's Podcast", showAtSeconds: 50.2 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <TornLabel text="ZERO PROMOTERS — EVERY ROLE NEGATIVE" position={{ x: 540, y: 1555 }} delay={f(5.0)} color={PAPER_THEME.primary} fontSize={36} rotate={-1.5} seed="nps-chip" />
    }
  />
);
