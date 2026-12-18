/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~42:20-43:14). ~55.8s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-death_star-words.json";

export const FPS = 30;
export const DURATION = 1675;

const LINES = [
  "well, first of all, I love that scene from",
  "the movie. Like the Death Star is coming out",
  "of hyperspace and there's this dramatic music and it's",
  "like a great it's like a great scene.",
  "Um, I thought it was a funny like I",
  "was it was like, you know, I was scrolling",
  "Twitter. I think it was late at night.",
  "I don't really remember. This is where the conspiracy",
  "theories happen. Like that you're you're like you're feeding",
  "the fire here. I just thought it was it",
  "amused me at the time. There was like it",
  "was I don't know. It was not a great",
  "tweet to be honest to be clear.",
  "Uh I actually thought it was great.",
  "I thought it was funny. I thought it was",
  "funny. I think I thought it was funny.",
  "Yeah. Um I do feel like this is more",
  "and more what the world feels like.",
  "Uh yes. Uh yes. Okay. Yes.",
  "That's a good That's a good meme. The way",
];

export const ClipAltmanDeathStar: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-death_star.mp4")}
    headline={
      <>
        SAM ALTMAN'S "DEATH STAR" TWEET: <span style={{ color: "#ff5a1f" }}>"NOT A GREAT TWEET"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE DEATH STAR TWEET", def: "Altman's viral Star Wars meme, in his own words: fun in the moment, \"not a great tweet\" in hindsight", startSeconds: 24, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);
