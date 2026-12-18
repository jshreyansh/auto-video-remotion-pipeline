/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~34:39-35:41). ~61.4s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-google_survive-words.json";

export const FPS = 30;
export const DURATION = 1843;

const LINES = [
  "But with the benefit of hindsight, we were clearly",
  "right. And I don't understand the like deep mental",
  "block and lack of conviction from everybody else.",
  "It's very strange. I I have I have spent",
  "a lot of time trying to understand this.",
  "Did you find any explanation in your you know",
  "man's search for why or no?",
  "Um I mean there's all the obvious stuff about",
  "like group think and like the big transformations just",
  "come don't come along that often and exponential curves",
  "don't stay powerful for so long for so often.",
  "But like you know maybe between 2016 and 2018",
  "we had to get really lucky and it required",
  "like a lot of great belief but then by",
  "2019 certainly by 2020 we shouldn't have really gotten",
  "to exist. Google should have just run away with",
  "it. Yeah. I think Jeff Bezos called it like",
  "a business miracle that they built",
];

export const ClipAltmanGoogleSurvive: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-google_survive.mp4")}
    headline={
      <>
        SAM ALTMAN: <span style={{ color: "#ff5a1f" }}>"GOOGLE SHOULD HAVE JUST RUN AWAY WITH IT"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"BUSINESS MIRACLE"', def: "Jeff Bezos's own description of how OpenAI survived long enough to beat Google", startSeconds: 22, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);
