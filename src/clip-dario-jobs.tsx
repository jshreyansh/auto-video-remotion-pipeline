/**
 * Dario Amodei Clip Lane #3. Source: "Inside the Mind of Anthropic CEO
 * Dario Amodei | The Circuit | Extended Interview" (Bloomberg Originals),
 * https://youtu.be/x2VHFgyawPE, 70:04 total. ~45s fair-use commentary
 * excerpt (~1.1% of source) per docs/CLIP_LANE_WORKFLOW.md - two
 * non-contiguous ranges jump-cut together: the "fast GDP growth +
 * high unemployment" thesis and his "half of entry-level white-collar
 * jobs" claim, then his direct response to the "doom is coming"
 * framing. Picked as the economic-disruption entry in the batch, next
 * to the philosophical, cybersecurity, existential-risk, and
 * compute-math clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/dario-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(44.92 * FPS);

const LINES = [
  "I think we could have this very",
  "unusual combination of very fast GDP growth",
  "and high unemployment or at least underemployment",
  "or, you know, low-wage jobs, a lot",
  "of low-wage jobs, high inequality. You've been",
  "really direct about job loss. AI could",
  "eliminate half of all entry-level white-collar jobs",
  "in the next one to five years.",
  "That was a year ago. AI has",
  "moved incredibly fast. Is it still 50%",
  "or is it high? But, you know,",
  "somehow there's this tendency in the human",
  "psychology to clip the three seconds of",
  "like, doom is coming. So my message",
  "is just definitely not doom is coming.",
  "My message is like, this is something,",
  "you know, that we should see coming,",
  "that we're worried about and that we",
  "need to actually respond to positively.",
];

export const ClipDarioJobs: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/dario-clip3.mp4")}
    headline={
      <>
        IS HALF OF <span style={{ color: "#ff5a1f" }}>WHITE-COLLAR</span> WORK REALLY ABOUT TO DISAPPEAR?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: BLOOMBERG ORIGINALS · YOUTUBE"
  />
);
