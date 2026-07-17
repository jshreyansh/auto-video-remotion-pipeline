/**
 * Lenny's Podcast clip-lane batch. Source: "Why the tech workforce is
 * quietly splitting in two | Annual AI sentiment survey (Noam Segal)",
 * https://youtu.be/_cmpIveXnvE (excerpt 00:47:34-00:48:36). ~62s fair-use
 * commentary excerpt — the "my brain is rotting" finding + cognitive rot
 * explanation, quote chip timed to the line + definition card.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/lenny-brain-rot-words.json";

export const FPS = 30;
export const DURATION = Math.round(62.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "And perhaps the even more concerning",
  "effect which we heard about the",
  "the deeper cost of all of",
  "this is the cost of using",
  "AI on thinking and judgment. People",
  "essentially told us my brain is",
  "rotting my work feels worse. And",
  "this this is related to phenomenon",
  "I've heard about recently like um",
  "is it cognitive rot I think",
  "is what what I've heard. Basically",
  "this phenomenon where you sort of",
  "see the initial output of an",
  "AI model and you sort of",
  "just accept it. You don't apply",
  "your judgment to it. You don't",
  "apply thinking to it and you",
  "slowly let your your mind, your",
  "involvement in your work, your agency",
  "sort of collapse into this rotting",
  "state, so to speak.",
];

export const ClipLennyBrainRot: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lenny-brain-rot.mp4")}
    headline={
      <>
        TECH WORKERS ARE ADMITTING: <span style={{ color: "#ff5a1f" }}>"MY BRAIN IS ROTTING"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "COGNITIVE ROT",
      def: "Accepting AI's first output without applying your own thinking or judgment",
      startSeconds: 28,
      durationSeconds: 9,
    }}
    speakers={[
      { name: "Noam Segal", role: "Researcher — ran the survey", company: "Lenny's Podcast", showAtSeconds: 0.4 },
    ]}
    sourceLabel="SOURCE: LENNY'S PODCAST · YOUTUBE"
    overlays={
      <TornLabel text={'"MY BRAIN IS ROTTING"'} position={{ x: 540, y: 1555 }} delay={f(15.0)} color={PAPER_THEME.primary} fontSize={44} rotate={-2} seed="rot-chip" />
    }
  />
);
