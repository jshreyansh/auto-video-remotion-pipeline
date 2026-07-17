/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~24.3s fair-use commentary excerpt.
 *
 * Speaker confirmed via on-camera framing: matches Garry Tan's glasses/
 * goatee/tan-blazer appearance established at his introduction earlier.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Graber" -> "Graeber" (David Graeber, author
 * of "Bullshit Jobs", both instances).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-fortune500-words.json";

export const FPS = 30;
export const DURATION = Math.round(24.3 * FPS);

const LINES = [
  "So I have good news for",
  "you guys. Have you ever worked",
  "at a Fortune 500 company? Those",
  "things are so stupid. Nobody has.",
  "Oh yes. I worked at Microsoft.",
  "Nobody has a table. No, no,",
  "no. I mean like nobody there",
  "works. Yes, exactly. It's already all",
  "make work jobs anyway. It's like",
  "how much of the population is",
  "working and then how much of",
  "that is working for the private",
  "sector and then how much of",
  "that is not working in some",
  "bullshit job anyway. But Graeber was",
  "right. Graeber was always right. Very",
  "few people are actually working.",
];

export const ClipNavalPanelFortune500: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-fortune500.mp4")}
    headline={
      <>
        HE SAYS <span style={{ color: "#ff5a1f" }}>MOST FORTUNE 500 JOBS</span> ARE ALREADY FAKE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Garry Tan", role: "CEO", company: "Y Combinator", showAtSeconds: 1.8 },
      { name: "Naval Ravikant", role: "Host", company: "Naval Podcast", showAtSeconds: 19.1 },
    ]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);
