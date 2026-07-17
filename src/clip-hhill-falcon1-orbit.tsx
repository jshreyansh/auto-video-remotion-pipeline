/**
 * The Hollywood Hill clip-lane batch. Source: "Elon Musk 2008 SpaceX
 * Presentation to The Hollywood Hill (PART 1)", published by The Hollywood
 * Hill (the event's own host/recorder - original publisher, not a
 * third-party reupload), https://youtu.be/ZuKUOBvIKE4. Filmed Dec 6, 2008
 * at Victoria & Dennis Hopper's home. ~27.6s fair-use commentary
 * excerpt with definitionCard framing layer.
 *
 * Per user direction 2026-07-11: source credit made prominent - full
 * event/channel attribution in sourceLabel, not just a watermark.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/hhill-falcon1-orbit-words.json";

export const FPS = 30;
export const DURATION = Math.round(27.6 * FPS);

const LINES = [
  "it's about 70 times harder to",
  "get to orbit than to get",
  "to space and that's why there's",
  "only been about half a dozen",
  "countries in the world that have",
  "actually reached over it so this",
  "is actually the first completely privately",
  "developed rocket uh to to reach",
  "orbit um and uh also the",
  "first privately developed liquid fuel rocket",
  "to reach orbit oh this is",
  "it's named this is the Falcon",
  "one it's named Falcon after the",
  "Millennium Falcon from Star Wars",
];

export const ClipHhillFalcon1Orbit: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/hhill-falcon1-orbit.mp4")}
    headline={
      <>
        GETTING TO ORBIT IS <span style={{ color: "#ff5a1f" }}>"70X HARDER"</span> THAN REACHING SPACE
      </>
    }
    musicVolumeDb={-22}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "2008, FALCON 1",
      def: "The first privately developed liquid-fuel rocket to reach orbit",
      startSeconds: 1,
      durationSeconds: 8,
    }}
    speakers={[
    { name: "Elon Musk", role: "CEO, SpaceX (2008)", company: "The Hollywood Hill talk", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ELON MUSK 2008 SPACEX PRESENTATION · THE HOLLYWOOD HILL · YOUTUBE"
  />
);
