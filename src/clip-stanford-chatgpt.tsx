/**
 * Stanford CS153 Clip Lane #2. Source: "Stanford CS153 Frontier Systems |
 * Scale, AGI, and the Future of Everything" (Stanford Online),
 * https://www.youtube.com/watch?v=F_7M4Hc-usM, 41:10 total. ~62s fair-use
 * commentary excerpt (~2.5% of source) per docs/CLIP_LANE_WORKFLOW.md -
 * Sam Altman's origin story of ChatGPT: a research demo meant to sell
 * developers on building chat products, and the five-day traffic pattern
 * that told him it was actually the product. Picked as the business/growth
 * origin-story entry in the batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/stanford-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(62.02 * FPS);

const LINES = [
  "kind of business, but there is this thing",
  "that people love. And under the YC principle",
  "of see what your users love and do",
  "that, we said we'll build a chat bot",
  "around it. And we put that out and",
  "we still didn't think it was gonna do",
  "that well. There was, it was really meant",
  "as like a research demo to convince other",
  "people that they should build chat like products",
  "and pass for the API. But that went",
  "like crazy viral. And another thing I had",
  "learned from YC is when something really starts",
  "growing and it's not very good, you have",
  "like a guaranteed hit on your hands.",
  "And so we had like five days where",
  "the traffic would shoot up, fall off and",
  "everybody be like, well, that was just a",
  "hype cycle. But then the next day it",
  "would get to a higher peak, fall off",
  "again later in the day, people would say",
  "that's a hype cycle. By the fourth or",
  "fifth day I was like, I know how",
  "this works. I know what's gonna happen.",
  "Like we have the potential here at a",
  "killer product. And we knew we could make",
  "it much better. We knew we had GPT-4,",
  "we knew we could keep scaling.",
  "But by that fifth day,",
];

export const ClipStanfordChatgpt: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/stanford-clip2.mp4")}
    headline={
      <>
        THE 5-DAY PATTERN THAT TOLD HIM CHATGPT WOULD BE A <span style={{ color: "#ff5a1f" }}>GUARANTEED HIT</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: STANFORD ONLINE · YOUTUBE"
  />
);
