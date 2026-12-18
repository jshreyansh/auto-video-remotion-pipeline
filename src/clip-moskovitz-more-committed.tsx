/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~31:04-32:11).
 * ~66.4s fair-use commentary excerpt with definition-card
 * commentary layer. Combined-speaker lecture — headline/speaker tag
 * credits whichever of the two is actually talking in this excerpt, not
 * defaulted to one name (user direction, 2026-08-01). Per current batch
 * convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/moskovitz-more-committed-words.json";

export const FPS = 30;
export const DURATION = 1991;

const LINES = [
  "um and then one thing I almost never",
  "hear people talk about is you're just a",
  "lot more committed um so if you're an",
  "employee of a startup um and you know",
  "things are stressful it's not going well you're",
  "unhappy you can just leave uh for a",
  "Founder uh you can leave but it's it's",
  "very uncool uh pretty much a black eye",
  "in the rest of your career um and",
  "so you really are committed uh you know",
  "for 10 years if it's going well uh",
  "probably more like 5 years if it's not",
  "going well um so 3 years to figure",
  "out that it's not going well and then",
  "if you find like a nice landing for",
  "your company another two years at the acquiring",
  "company um and if you leave before that",
  "again it's not only going to harm yourself",
  "financially it's going to harm all your employees",
  "so you pretty much don't um so if",
  "you're lucky and you have a bad startup",
  "idea you fail quickly um but most of",
  "the time it's not like that all right",
  "moving right along um so uh and I",
  "should say I I've had a lot of",
  "this stress in my own life uh especially",
  "in the early years of Facebook um you",
  "know I just got really unhealthy I wasn't",
  "exercising had a lot of anxiety actually like",
  "throughout my back like almost every six months",
  "like when I was like 21 22 which",
  "is like pretty crazy um and so",
];

export const ClipMoskovitzMoreCommitted: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/moskovitz-more-committed.mp4")}
    headline={
      <>
        DUSTIN MOSKOVITZ: <span style={{ color: "#ff5a1f" }}>"I GOT REALLY UNHEALTHY"</span> — THE HIDDEN COST OF BEING A FOUNDER
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Dustin Moskovitz", role: "Co-Founder", company: "Facebook & Asana", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "ALWAYS ON CALL", def: "Moskovitz says founders are committed for 5-10 years and can't just quit like an employee can — he developed severe anxiety and recurring back injuries by age 21-22 running Facebook", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
