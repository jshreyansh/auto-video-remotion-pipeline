/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~26.5s fair-use commentary excerpt -
 * full moment with its own build-up/context (matches this pipeline's
 * established clip-lane length, per 2026-07-11 direction), plus a real
 * definitionCard commentary layer on top of the caption.
 *
 * Speaker confirmed via on-camera framing + direct name-address in the
 * source dialogue, cross-checked against a multi-panel grid frame (not
 * assumed from room/visual similarity alone - two different speakers in
 * this episode share a near-identical home-office setup).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/allin-zuck-flubbed-words.json";

export const FPS = 30;
export const DURATION = Math.round(26.5 * FPS);

const LINES = [
  "The meta thing was really intense",
  "because I thought okay you know",
  "we talked about the game theory",
  "which was Mark should scorch the",
  "earth with open source. I think",
  "they flubbed that play but then",
  "I think he is now said",
  "he's going to create a price",
  "war and so if you look",
  "at the tweet or the quote",
  "there was a post Jason I",
  "don't know Nick if you can",
  "find it I got it announcing",
  "it he was basically like hey",
  "guys I'm going to give you",
  "the same quality at like 1/100th",
];

export const ClipAllinZuckFlubbed: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-zuck-flubbed.mp4")}
    headline={
      <>
        ZUCKERBERG JUST STARTED AN <span style={{ color: "#ff5a1f" }}>"AI PRICE WAR"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE COST WAR",
      def: "Undercutting rivals on price, not just capability",
      startSeconds: 16,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "Chamath Palihapitiya", role: "Host", company: "All-In Podcast", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
