/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~17:29-19:03). ~93.8s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-founder_mode-words.json";

export const FPS = 30;
export const DURATION = 2814;

const LINES = [
  "you know, the CEO or the founders you are",
  "the you you're building a car that you are",
  "going to race. You're going to build an F1",
  "racer, but you're going to build it in a",
  "way that you can drive. You should adapt the",
  "car to you. You know, somebody I think had",
  "asked me uh you know, Jenson, if you if",
  "you don't use conventional management techniques and organizational techniques",
  "you know, what's going to happen when you leave",
  "the company? Well, you know, when I die on",
  "the job um someday uh you know, I told",
  "them they'll just have to reshape the company for",
  "the next CEO. And the reason that's wisdom is",
  "because we're the F1 drivers. You know, we're the",
  "racers. And the world is really competitive and we've",
  "got to stay we've got to you know, we've",
  "got to win. And we've got to achieve our",
  "mission. And so whatever it takes to fit the",
  "car to you whatever it takes to fit the",
  "organization to you, that's what you got to do.",
  "And the next CEO, whatever the personality is, they",
  "can figure it out. Amazing. I mean, that it",
  "does seem like um any change you make to",
  "the car will just slow you down and lose",
  "you races that you know, isn't fit to you.",
  "Yeah, or we're constantly tweaking the car to our",
  "needs. And I'm that's really what I'm doing all",
  "the time. I'm constantly tweaking the company, constantly reshaping",
  "business processes and the way things work so that",
  "I can you know, be more effective for the",
  "company. True founder mode. Yeah, founder mode.",
  "Founder mode could scale for 34 years.",
  "That's right. From",
];

export const ClipJensenFounderMode: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-founder_mode.mp4")}
    headline={
      <>
        JENSEN HUANG: "WHEN I DIE ON THE JOB, THEY'LL JUST HAVE TO <span style={{ color: "#ff5a1f" }}>RESHAPE THE COMPANY</span>"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "34 YEARS", def: "How long Jensen Huang says \"founder mode\" scaled at NVIDIA — from zero to over $5 trillion", startSeconds: 62, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
