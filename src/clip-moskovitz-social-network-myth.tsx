/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~26:47-28:05).
 * ~77.9s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/moskovitz-social-network-myth-words.json";

export const FPS = 30;
export const DURATION = 2336;

const LINES = [
  "you know you guys are probably pretty familiar",
  "with this concept when I wrote the medium",
  "post which a lot of you guys read",
  "a year ago uh I felt like the",
  "story in the Press was a little more",
  "unbalanced uh you know entrepreneurship just got romant",
  "sythesized quite a bit um you know the",
  "movie with social network came out had a",
  "lot of sort of like bad aspects of",
  "of you know what it's like to be",
  "an entrepreneur but mainly uh sort of painted",
  "this picture of like there's a lot of",
  "partying and you kind of moved from like",
  "one brilliant insight to another brilliant Insight um",
  "and really made it you know seem like",
  "this like really cool thing to do um",
  "and I think the reality uh is just",
  "you know not quite So Glamorous there's sort",
  "of there's an ugly side to uh being",
  "an entrepreneur uh and also just more importantly",
  "uh what what you're actually spending your time",
  "on is is just a lot of hard",
  "work uh Sam mentioned this but you're basically",
  "just sitting at your desk heads down focused",
  "um answering customer customer support emails doing sales",
  "figuring out hard engineering problems um so it's",
  "really important that you kind of like go",
  "in with with eyes wide open uh and",
  "then also it's it's really uh quite stressful",
  "um this has been a popular Topic in",
  "the Press lately uh The Economist actually ran",
  "a story just last week called like entrepreneurs",
  "Anonymous and shows like a Founder kind of",
  "like hiding under his desk um and talking",
  "about like founder depression um this is like",
  "a very real thing like you know let's",
  "be real this if you start a company",
  "it's going to be extremely hard um why",
  "is it so stressful",
];

export const ClipMoskovitzSocialNetworkMyth: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/moskovitz-social-network-myth.mp4")}
    headline={
      <>
        DUSTIN MOSKOVITZ: <span style={{ color: "#ff5a1f" }}>"THE SOCIAL NETWORK" GOT ENTREPRENEURSHIP COMPLETELY WRONG</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Dustin Moskovitz", role: "Co-Founder", company: "Facebook & Asana", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "FOUNDER DEPRESSION", def: "Moskovitz cites a 2014 Economist piece, \"Entrepreneurs Anonymous,\" on the very real mental-health toll behind the Hollywood version of startup life", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);
