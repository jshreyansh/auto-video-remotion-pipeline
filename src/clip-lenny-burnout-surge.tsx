/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 00:20:29-00:21:27). ~58s fair-use
 * commentary excerpt — the burnout/optimism year-over-year numbers with
 * Lenny's reaction, paper stat chip timed to the spoken figures.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel } from "./components/paper";
import { PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-burnout-surge-words.json";

export const FPS = 30;
export const DURATION = Math.round(58.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "we're seeing. When it comes to",
  "significant burnout, burnout that's higher than",
  "moderate, we've gone up from 44.7%",
  "in 2025 to 54.7% in 2026.",
  "So burnout is surging. More than",
  "half of our sample are feeling",
  "significantly burnt out at this point.",
  "And at the same time, optimism",
  "around the future of our roles",
  "and our careers is falling from",
  "54.8% in 2025 to 48.7% in",
  "2026. Bad news for the tech",
  "community. I don't know what to",
  "say about this other than that",
  "sucks. I don't like this. Uh",
  "I get it fully. Like I",
  "can completely understand why people are",
  "feeling this. Uh pretty worrisome. the",
  "the rise to like a massive",
  "jump like over 10% increase in",
  "burnout in just in a",
];

export const ClipLennyBurnoutSurge: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-burnout-surge.mp4")}
    headline={
      <>
        TECH BURNOUT JUST JUMPED <span style={{ color: "#ff5a1f" }}>10 POINTS</span> IN A SINGLE YEAR
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "YEAR OVER YEAR",
      def: "Same survey, same questions — 2025 vs 2026, ~6,000 tech workers",
      startSeconds: 20,
      durationSeconds: 8,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
      { name: "Lenny Rachitsky", role: "Host", company: "Lenny's Podcast", showAtSeconds: 38.7 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <TornLabel text="44.7% → 54.7%" position={{ x: 540, y: 1555 }} delay={f(7.2)} color={PAPER_THEME.primary} fontSize={48} rotate={-2} seed="burnout-chip" />
    }
  />
);
