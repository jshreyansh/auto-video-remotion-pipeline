/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~111:00-111:15). ~15s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Speaker: Joe Rogan tells the story, MrBeast reacts. Per user direction
 * this batch skips the standard outro CTA narration/chips (endCardOnly)
 * — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-zuck-colosseum-words.json";

export const FPS = 30;
export const DURATION = Math.round(15.0 * FPS);

const LINES = [
  "well, you know, they were going to",
  "do Elon Musk versus Mark Zuckerberg in",
  "the Roman coliseum, but it was going",
  "to cost $150 million just to secure",
  "the venue and and set everything up.",
  "I mean, I could have hooked him",
  "up. Also, it would have been a terrible",
  "fight. Would have been destroyed.",
];

export const ClipMrbeastZuckColosseum: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-zuck-colosseum.mp4")}
    headline={
      <>
        ELON VS ZUCKERBERG IN THE <span style={{ color: "#ff5a1f" }}>ROMAN COLOSSEUM</span> ALMOST HAPPENED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Joe Rogan", role: "Host", company: "The Joe Rogan Experience", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "$150,000,000", def: "What it reportedly would've cost just to secure the Colosseum for the fight", startSeconds: 2, durationSeconds: 8 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);
