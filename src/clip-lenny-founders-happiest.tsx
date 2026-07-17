/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 01:07:50-01:08:44). ~54s fair-use
 * commentary excerpt — founders top every happiness measure yet still
 * wouldn't recommend founding; two stat chips timed to the numbers.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-founders-happiest-words.json";

export const FPS = 30;
export const DURATION = Math.round(54.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "the question. It's very clear that",
  "founders are top of nearly every",
  "measure. They're 71% optimistic. Uh they're",
  "enjoying their jobs the most. They",
  "have the lowest burnout, the lowest",
  "layoff worry, the most AI excitement.",
  "It's a it's a medium-sized effect",
  "compared to other effects we saw.",
  "Um but very significant. And and",
  "that said, you know, if we",
  "talk about founders, even having that",
  "ownership and even having that agency",
  "has its limits, um founders are",
  "still uh you know, many founders",
  "are still moderately or at least moderately",
  "burnt out. 47% of founders that",
  "would be um and as we",
  "said earlier, even founders aren't very",
  "likely to recommend being a founder",
  "to other people right",
];

export const ClipLennyFoundersHappiest: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-founders-happiest.mp4")}
    headline={
      <>
        THE HAPPIEST PEOPLE IN TECH STILL SAY: <span style={{ color: "#ff5a1f" }}>DON'T DO WHAT I DO</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE CATCH",
      def: "Even founders wouldn't recommend founding — NPS of −3",
      startSeconds: 30,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <>
        <TornLabel text="71% OPTIMISTIC" position={{ x: 540, y: 1555 }} delay={f(6.0)} fontSize={44} rotate={-2} seed="founders-chip1" />
        <TornLabel text="...AND 47% STILL BURNT OUT" position={{ x: 540, y: 1665 }} delay={f(42.0)} color={PAPER_THEME.primary} fontSize={38} rotate={1.5} seed="founders-chip2" />
      </>
    }
  />
);
