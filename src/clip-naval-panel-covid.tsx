/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~36s fair-use commentary excerpt.
 *
 * Speaker confirmed via on-camera framing at this timestamp (grey henley,
 * dark cap, matches Naval's established on-camera appearance).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-covid-words.json";

export const FPS = 30;
export const DURATION = Math.round(36.0 * FPS);

const LINES = [
  "And in fact, it's now coming",
  "out, which many of us already",
  "knew and been saying for years",
  "that the funder and creators of",
  "the coronavirus, COVID -19, were basically",
  "the US government and the Chinese",
  "government working in cahoots, right? It",
  "was basically a Fauci and crew",
  "in North Carolina. So the joke",
  "I tweeted was like, designed by",
  "NIH in North Carolina, assembled in",
  "China, right? Because it's like the",
  "old Apple line designed by Apple",
  "in California, assembled in China. But",
  "that's basically what happened with the",
  "coronavirus. They were doing gain of",
  "function research to build a vaccine.",
  "They were being total cowboys. This",
  "is crazy.",
];

export const ClipNavalPanelCovid: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-covid.mp4")}
    headline={
      <>
        HE CLAIMS COVID WAS <span style={{ color: "#ff5a1f" }}>"DESIGNED IN THE US, ASSEMBLED IN CHINA"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Naval Ravikant", role: "Host", company: "Naval Podcast", showAtSeconds: 1.9 }]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);
