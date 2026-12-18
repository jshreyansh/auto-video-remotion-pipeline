/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~47:09-48:23). ~74.1s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-overcome_today-words.json";

export const FPS = 30;
export const DURATION = 2222;

const LINES = [
  "You want your mind to be, how hard can",
  "it be? And let the suffering come to you",
  "a little bit at a time.",
  "You know, don't don't imagine how hard it's going",
  "to be and let all of that turn into",
  "anxiety and not doing something about it.",
  "You want to imagine your head, how hard can",
  "it be? You know, I've got a whole bunch",
  "of I've got a bunch of AI agents helping",
  "me anyways. And so, how hard can it be?",
  "And then you get going on working on it.",
  "And so, that's probably the the attitude of an",
  "entrepreneur. You you know you have to learn a",
  "bunch of stuff along the way.",
  "You believe in your ability to learn.",
  "Which is, you know, learning is the single greatest",
  "superpower. And if you go into it with the",
  "attitude, how hard can it be?",
  "If anybody can do it, I can do it.",
  "And just realize that it will be hard and",
  "you just have to have the resilience to overcome",
  "it every single day. You don't have to overcome",
  "life in one day. You just have to overcome",
  "that morning. That morning, you know, you have to",
  "overcome today today. And so it's not a big",
  "deal. Just get through today. Wait till right?",
  "Work towards tomorrow. Keep following your dreams.",
  "And the rest of everything if you stick if",
  "you stick with it long enough, uh you know, Nvidia happens.",
];

export const ClipJensenOvercomeToday: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-overcome_today.mp4")}
    headline={
      <>
        JENSEN HUANG'S ENTIRE PHILOSOPHY: "HOW HARD CAN IT <span style={{ color: "#ff5a1f" }}>BE?</span>"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "JUST GET THROUGH TODAY", def: "Huang's resilience trick — don't dread the whole climb, only overcome today, and \"Nvidia happens\"", startSeconds: 45, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);
