/**
 * Y Combinator clip-lane batch #4 (Giga ML). Source: "Why Two IIT Engineers
 * Turned Down $550K Jobs To Build A Startup" (Y Combinator, Varun),
 * https://youtu.be/2Ap1dnv-GXA. ~32.4s fair-use commentary excerpt.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "chart board" -> "chatbot", "reflection" ->
 * "deflection" (both instances, the real customer-support industry term).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/iit-deflection-rates-words.json";

export const FPS = 30;
export const DURATION = Math.round(32.4 * FPS);

const LINES = [
  "The traditional way that support works",
  "is, whenever it is called the",
  "support, it actually get to an",
  "IVR or a chat bot, then",
  "goes to a human. The deflection",
  "rates are closer to like 10",
  "% to 15%. With AI, it's",
  "just like you call. It's entirely",
  "like human -like experience, closer to",
  "like 60 % to 70 %",
  "deflection rates. We're aiming to get",
  "it closer to like 90 %",
  "to 95 % for top of",
  "the customers. It's just like a",
  "better experience. You have never need",
  "to be in hold again. You",
  "can just call and get the",
  "issue resolved like really fast.",
];

export const ClipIitDeflectionRates: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/iit-deflection-rates.mp4")}
    headline={
      <>
        NORMAL AI SUPPORT: <span style={{ color: "#ff5a1f" }}>15%</span>. THEIRS: <span style={{ color: "#ff5a1f" }}>70%</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Deflection Rate",
      def: "The % of support calls AI resolves without ever reaching a human",
      startSeconds: 4,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);
