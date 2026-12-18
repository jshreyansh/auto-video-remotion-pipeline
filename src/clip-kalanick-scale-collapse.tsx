/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~56:36-57:12). ~36.7s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-scale_collapse-words.json";

export const FPS = 30;
export const DURATION = 1102;

const LINES = [
  "the last all hands I did had 20,000 people",
  "the next all hands I did and it's the",
  "only company I was in had six and I",
  "stood in front just like the same and I'm",
  "like Let's go, guys. Let's do this.",
  "Charts, you know, like here what's happening.",
  "We're, you know, let's roll. Let's do it.",
  "And um these guys who like I just walked",
  "in. They're like, \"What the just happened?\" They went",
  "to work that morning at a sixperson startup and",
  "an hour later, the founder of Uber is now",
  "the CEO. Yeah. Yeah. Yeah. That is wild.",
];

export const ClipKalanickScaleCollapse: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-scale_collapse.mp4")}
    headline={
      <>
        FROM A 20,000-PERSON ALL-HANDS TO <span style={{ color: "#ff5a1f" }}>6 PEOPLE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "20,000 → 6", def: "Kalanick's headcount collapse the week he went from Uber CEO to starting over", startSeconds: 3, durationSeconds: 10 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);
