/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~37.0s fair-use commentary excerpt -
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
import words from "../public/audio/clip-lane/allin-china-restrict-words.json";

export const FPS = 30;
export const DURATION = Math.round(37.0 * FPS);

const LINES = [
  "big scoop that CCP officials, Chinese",
  "Communist Party, are reportedly considering restricting",
  "overseas access to China's top models.",
  "So two Chinese regulators met with",
  "Alibaba, Bite Dance and Z.AI. They",
  "are the ones who are doing",
  "GLM 5.2 that we keep referencing.",
  "They're discussing limiting access to the",
  "top open and closed models outside",
  "of China. Why are they doing",
  "this? Well, they're they're making uh",
  "any theft or leaks of AI",
  "research a national security offense and",
  "they want to control who can",
  "fund Chinese AI AI labs. And",
  "we saw this with Manis which",
  "was a Chinese company tried to",
  "go to Singapore.",
];

export const ClipAllinChinaRestrict: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-china-restrict.mp4")}
    headline={
      <>
        CHINA IS QUIETLY <span style={{ color: "#ff5a1f" }}>"BANNING ITS OWN AI"</span> FROM THE WORLD
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE REVERSAL",
      def: "China once open-sourced these models - now restricting them",
      startSeconds: 20,
      durationSeconds: 9,
    }}
    speakers={[
    { name: "David Sacks", role: "Host", company: "All-In Podcast", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
