/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~145:11-145:51). ~39.9s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-onlyfans-stat-words.json";

export const FPS = 30;
export const DURATION = Math.round(39.9 * FPS);

const LINES = [
  "Like nobody even thought Only Fans would",
  "be a possibility that there'd be a",
  "large amount of girls that just show",
  "their naked body for a living. Yeah.",
  "I mean, and not even for a",
  "living. Like most of them don't even",
  "get paid very much, but a lot",
  "of them have Only Fans pages. Something",
  "some crazy number. It's like 10% of",
  "girls 18 to whatever have Only Fans.",
  "Is that in the US? Yeah. Yeah.",
  "Wow. That's a nutty number. It's crazy.",
  "Yeah. And an enormous number of people",
  "subscribe. Yeah. I think it's like literally",
  "half of American males have at one",
  "point in time subscribed to Only Fans.",
  "That can't be real. That's Yeah, I",
  "think it's like 150 million. Holy crap.",
];

export const ClipMrbeastOnlyfansStat: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-onlyfans-stat.mp4")}
    headline={
      <>
        HALF OF AMERICAN MEN HAVE SUBSCRIBED TO <span style={{ color: "#ff5a1f" }}>ONLYFANS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "~150 MILLION", def: "Estimated U.S. men who've subscribed to OnlyFans at some point, per this claim", startSeconds: 20, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);
