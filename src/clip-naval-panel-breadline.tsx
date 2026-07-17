/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~33.3s fair-use commentary excerpt.
 *
 * Speaker confirmed via on-camera framing at this timestamp: matches
 * Naval's established on-camera appearance (grey henley, dark cap) from
 * his opening host introduction earlier in the video.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-breadline-words.json";

export const FPS = 30;
export const DURATION = Math.round(33.3 * FPS);

const LINES = [
  "and engineering and health, great, yes.",
  "But then, you know, that's taking",
  "the average person out on the",
  "street, working them up into a",
  "frenzy, they're getting angry and scared",
  "because fear is a precursor to",
  "being afraid and angry. Try to",
  "get all my smart friends to",
  "go work at Anthropic so that",
  "then I'll have lots of friends",
  "there who will get me into",
  "the Anthropic level two bread line.",
  "Yeah, exactly, yeah. Because right now,",
  "I feel like pretty solidly in",
  "level three, and then, you know,",
  "like, I don't know, level one",
  "seems - There's only two jobs,",
  "all right? It'll be Anthropic employee",
  "and sex worker for Anthropic employees,",
  "all right? Oh my God.",
];

export const ClipNavalPanelBreadline: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-breadline.mp4")}
    headline={
      <>
        HE JOKES THERE WILL ONLY BE <span style={{ color: "#ff5a1f" }}>2 JOBS LEFT</span> IN AN AI ECONOMY
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Naval Ravikant", role: "Host", company: "Naval Podcast", showAtSeconds: 0.3 },
      { name: "Garry Tan", role: "CEO", company: "Y Combinator", showAtSeconds: 14.5 },
    ]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);
