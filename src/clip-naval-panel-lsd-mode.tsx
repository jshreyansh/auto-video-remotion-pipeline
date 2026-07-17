/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~49.6s fair-use commentary excerpt.
 *
 * Speaker confirmed via on-camera framing at this timestamp (grey henley,
 * dark cap, matches Naval's established on-camera appearance) - initially
 * assumed to be a continuation of Garry Tan's earlier personal-tooling
 * story based on conversational flow, corrected after checking the actual
 * frame at this timestamp. Visual confirmation over inferred flow.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-lsd-mode-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.6 * FPS);

const LINES = [
  "I don't think this replaces people,",
  "but I can have now a",
  "high bandwidth conversation with a relatively",
  "smart AI model all of the",
  "time. No, and you should do",
  "that. You should talk to the",
  "AI model all you want, but",
  "I'm saying when you write something",
  "that's meant to be consumed by",
  "other humans, if that's written by",
  "an AI, that's a disservice to",
  "the other human. You're wasting their",
  "time. Everything the AI wrote should",
  "instead be compressed down by you,",
  "or you should really take the",
  "time to make the point as",
  "succinctly as possible for the other",
  "person to respect their time. Otherwise,",
  "their AI is going to end",
  "up reading your AI, and neither",
  "of you are in the loop.",
  "You're not even involved. There's just",
  "one reason I enjoy Twitter less",
  "lately, is because so many replies",
  "are there. I think in the",
  "future, people will just have really,",
  "really impressive skill files that actually",
  "extract the style, and the diction,",
  "and I mean...",
];

export const ClipNavalPanelLsdMode: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-lsd-mode.mp4")}
    headline={
      <>
        LETTING AI WRITE FOR YOU IS <span style={{ color: "#ff5a1f" }}>"A DISSERVICE"</span> TO OTHER HUMANS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Garry Tan", role: "CEO", company: "Y Combinator", showAtSeconds: 0.3 },
      { name: "Naval Ravikant", role: "Host", company: "Naval Podcast", showAtSeconds: 7.5 },
    ]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);
