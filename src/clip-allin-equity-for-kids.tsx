/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~40.0s fair-use commentary excerpt -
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
import words from "../public/audio/clip-lane/allin-equity-for-kids-words.json";

export const FPS = 30;
export const DURATION = Math.round(40.0 * FPS);

const LINES = [
  "way better than social security. Brad,",
  "I have an idea. I have",
  "to go sell some enterprise software",
  "so I have to leave. But",
  "I'm I'm really proud of you.",
  "I think this is incredible. You",
  "should convince OpenAI and Anthropic to",
  "give the equity of those companies",
  "if this is going to be",
  "as big as you say 100",
  "billion, 300 billion, zillion, trillion, put",
  "it into the uh accounts of",
  "every kid. Can you just explain",
  "how that works against the $5,000",
  "limit? I got to go. Love",
  "you guys. See you later. All right.",
  "Good luck on the sales call.",
  "Yeah. Always be closing. Chimath. Always",
  "be Chimath closing. APC. Chamath always",
  "be closing.",
];

export const ClipAllinEquityForKids: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-equity-for-kids.mp4")}
    headline={
      <>
        CHAMATH'S WILD IDEA: <span style={{ color: "#ff5a1f" }}>"OPENAI STOCK FOR EVERY KID"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "JUST A JOKE?",
      def: "An aside on the show - not an actual policy proposal",
      startSeconds: 20,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "Chamath Palihapitiya", role: "Host", company: "All-In Podcast", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
