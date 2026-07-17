/**
 * All-In Podcast clip-lane batch. Source: "OpenAI vs Anthropic IPOs,
 * Anthropic $3T, Zuck's Price War, China Ends Open Source?, Trump
 * Accounts" (All-In Podcast, Brad Gerstner filling in for Friedberg),
 * https://youtu.be/PHL1j2ti420. ~24.1s fair-use commentary excerpt -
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
import words from "../public/audio/clip-lane/allin-trump-accounts-words.json";

export const FPS = 30;
export const DURATION = Math.round(24.1 * FPS);

const LINES = [
  "accounts. This is really about making",
  "every child a capitalist. In fact,",
  "the president suggested that we're going",
  "to autocreate uh accounts for all",
  "50 million kids or upwards of",
  "70 million kids under the age",
  "of 18. So he called on",
  "us to get the accounts open",
  "faster for more people to have",
  "more impact to make sure no",
  "child is left behind.",
];

export const ClipAllinTrumpAccounts: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/allin-trump-accounts.mp4")}
    headline={
      <>
        EVERY AMERICAN KID JUST BECAME <span style={{ color: "#ff5a1f" }}>"A CAPITALIST"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE POLICY",
      def: "A $1,000 government-seeded account for every American child",
      startSeconds: 10,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "Brad Gerstner", role: "CEO", company: "Altimeter Capital", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
  />
);
