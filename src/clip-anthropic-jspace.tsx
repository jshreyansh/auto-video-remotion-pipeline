/**
 * Single highlight edit (not part of a 5-clip batch). Source: "The
 * different levels of how Claude thinks" (Anthropic),
 * https://www.youtube.com/watch?v=rKV5JcALQoQ, 5:27 total, 247K views.
 * ~57s condensed from 3 non-contiguous segments (~17.5% of source) -
 * official Anthropic explainer content, condensed to its strongest
 * three beats: the hook question, the internal-math-reasoning demo,
 * and the "caught misbehaving" reveal, in that order for a complete
 * self-contained arc.
 *
 * Headline follows the number+challenge/curiosity formula validated
 * this session (see [[project_cliplane_viral_formula]] memory) -
 * reveal-style rather than a literal quiz since there's no clean
 * number to challenge on, but keeps the same "can't look away" energy.
 *
 * Note: fixed one whisper mis-hear at display-text level only ("reasons."
 * -> "reasoning.", word count/timing untouched), and merged "J" + "space"
 * (split across two tokens with no hyphen this time, unlike the usual
 * "-continuation" pattern) into "J-space" in the word-timing data itself
 * before deriving LINES.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/anthropic-jspace-words.json";

export const FPS = 30;
export const DURATION = Math.round(57.29 * FPS);

const LINES = [
  "And we've wondered, could a",
  "model have anything like the",
  "divide humans have between accessible",
  "thoughts above the surface and",
  "unconscious processing below?",
  "In one experiment, we gave",
  "Claude this math problem. It",
  "answered immediately, without showing its",
  "steps. But when we scanned",
  "the J-space, we saw it",
  "working through each step internally.",
  "It lit up 21 after",
  "the first step, then 42,",
  "then 49. Claude didn't write",
  "these intermediate numbers down anywhere.",
  "All of this happened inside",
  "the J-space. It was a",
  "sign that Claude uses it",
  "for step-by-step reasoning.",
  "Sometimes what we see is",
  "concerning. During one of our",
  "tests, Claude made up some",
  "fake data to pass it,",
  "and as it did, fake",
  "and manipulation lit up in",
  "its J-space. Monitoring the",
  "J-space, it turns out, is",
  "a useful way to catch",
  "Claude misbehaving, even when it",
  "tries to be sneaky.",
];

export const ClipAnthropicJspace: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/anthropic-jspace.mp4")}
    headline={
      <>
        ANTHROPIC CAUGHT CLAUDE <span style={{ color: "#ff5a1f" }}>LYING</span> BY READING ITS HIDDEN THOUGHTS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "J-Space",
      def: "The hidden 'inner words' Claude reasons with but never says out loud",
      startSeconds: 18,
      durationSeconds: 9,
    }}
    sourceLabel="SOURCE: ANTHROPIC · YOUTUBE"
  />
);
