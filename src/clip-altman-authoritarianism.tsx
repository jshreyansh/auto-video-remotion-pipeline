/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~8:58-9:19). ~20.8s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-authoritarianism-words.json";

export const FPS = 30;
export const DURATION = 624;

const LINES = [
  "one of the biggest AI risks I am worried",
  "right now is like AI authoritarianism.",
  "And you know, a small number of people or",
  "companies thinking they need to control the world.",
  "That'd be very, very bad. Um, but given this",
  "mission, we feel like we need to figure out",
  "how to make AI extremely abundant, extremely cheap, extremely",
  "powerful, put it in everyone's hands, and like have",
  "a lot of it to get",
];

export const ClipAltmanAuthoritarianism: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-authoritarianism.mp4")}
    headline={
      <>
        SAM ALTMAN'S BIGGEST FEAR ISN'T AI. IT'S <span style={{ color: "#ff5a1f" }}>AI AUTHORITARIANISM</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "AI AUTHORITARIANISM", def: "Altman's own term for a small number of people or companies controlling the world with AI", startSeconds: 3, durationSeconds: 10 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);
