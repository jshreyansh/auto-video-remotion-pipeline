/**
 * The Hollywood Hill clip-lane batch. Source: "Elon Musk 2008 SpaceX
 * Presentation to The Hollywood Hill (PART 1)", published by The Hollywood
 * Hill (the event's own host/recorder - original publisher, not a
 * third-party reupload), https://youtu.be/ZuKUOBvIKE4. Filmed Dec 6, 2008
 * at Victoria & Dennis Hopper's home. ~117.5s fair-use commentary
 * excerpt with definitionCard framing layer.
 *
 * Per user direction 2026-07-11: source credit made prominent - full
 * event/channel attribution in sourceLabel, not just a watermark.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/hhill-multiplanetary-life-words.json";

export const FPS = 30;
export const DURATION = Math.round(117.5 * FPS);

const LINES = [
  "if you look at things on",
  "an historical time scale and the",
  "further you zoom out more the",
  "important stuff stays behind and the",
  "unimportant stuff you can't see it",
  "anymore and if you look at",
  "the the span of of life's",
  "Evolution on Earth you know the",
  "multi-billion year history of Earth itself",
  "uh of life on Earth itself",
  "um you can really point to",
  "about about half a dozen major",
  "steps on on the evolution of",
  "life there's obviously single cell life",
  "multicellular life differentiation to plants and",
  "animals uh um life moving from",
  "the oceans to land uh mammals",
  "Consciousness you know those are sort",
  "of like the big ones and",
  "um that's why we're here talking",
  "um and uh on that scale",
  "also would fit I think the",
  "extension of life to multiple planets",
  "so life becoming multiplanetary um it",
  "would be at least as important",
  "if not more important than life",
  "going from the oceans to land",
  "um you at least oceans to",
  "land you could jump back in",
  "the ocean if you got uncomfortable",
  "um but uh going to another",
  "planet you've got to go of",
  "a you know billions of miles",
  "of of hostile space and then",
  "land and try to create an",
  "ecology on a planet that um",
  "is nothing like the planet that",
  "that we live on on today",
  "um well it might current Planet",
  "may become more like that planet",
  "we not careful um but you",
  "know that's so so if you",
  "have something which arguably uh could",
  "fit on the important scale of",
  "the evolution of life itself then",
  "it's it's reasonable to say it's",
  "important um and should get some",
  "of our resources um and they",
  "say well what is some of",
  "our resources well probably like you",
  "know less than what we spend",
  "on Medicare and more than what",
  "we spend on lipstick you know",
  "you can sort of bracket it",
  "um so we spent a lot",
  "on lipstick",
];

export const ClipHhillMultiplanetaryLife: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/hhill-multiplanetary-life.mp4")}
    headline={
      <>
        ELON'S CASE FOR MARS: BIGGER THAN <span style={{ color: "#ff5a1f" }}>"LIFE LEAVING THE OCEAN"</span>
      </>
    }
    musicVolumeDb={-22}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "THE BUDGET ASK",
      def: "\"Less than Medicare, more than lipstick\" - his 2008 framing",
      startSeconds: 100,
      durationSeconds: 12,
    }}
    speakers={[
    { name: "Elon Musk", role: "CEO, SpaceX (2008)", company: "The Hollywood Hill talk", showAtSeconds: 0.2 },
    ]}
    sourceLabel="SOURCE: ELON MUSK 2008 SPACEX PRESENTATION · THE HOLLYWOOD HILL · YOUTUBE"
  />
);
