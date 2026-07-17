/**
 * The Hollywood Hill clip-lane batch. Source: "Elon Musk 2008 SpaceX
 * Presentation to The Hollywood Hill (PART 1)", published by The Hollywood
 * Hill (the event's own host/recorder - original publisher, not a
 * third-party reupload), https://youtu.be/ZuKUOBvIKE4. Filmed Dec 6, 2008
 * at Victoria & Dennis Hopper's home. ~13.5s fair-use commentary
 * excerpt with definitionCard framing layer.
 *
 * Per user direction 2026-07-11: source credit made prominent - full
 * event/channel attribution in sourceLabel, not just a watermark.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/hhill-reusable-rocket-words.json";

export const FPS = 30;
export const DURATION = Math.round(13.5 * FPS);

const LINES = [
  "now with Falcon 1 our intent",
  "is to recover the first stage",
  "uh which unfortunately we weren't able",
  "to do in this fight uh",
  "the the the cemetry coming down",
  "showed that that the it didn't",
  "have enough thermal protection so it",
  "actually ended up burning up",
];

export const ClipHhillReusableRocket: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/hhill-reusable-rocket.mp4")}
    headline={
      <>
        2008: SPACEX BOOSTERS <span style={{ color: "#ff5a1f" }}>"BURNED UP"</span> COMING HOME
      </>
    }
    musicVolumeDb={-22}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "17 YEARS LATER",
      def: "Falcon 9 boosters now land themselves - 500+ successful landings",
      startSeconds: 1,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "Elon Musk", role: "CEO, SpaceX (2008)", company: "The Hollywood Hill talk", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ELON MUSK 2008 SPACEX PRESENTATION · THE HOLLYWOOD HILL · YOUTUBE"
  />
);
