/**
 * Clip-lane batch, 2026-07-29. Source: "The $1/Hour Robot Is Coming: Four
 * Industry Leaders Explain What's Next" (All-In Podcast),
 * https://youtu.be/TqNiSTeNtb0 (excerpt ~42:56-43:29, Boston Dynamics'
 * Amanda McMaster segment). ~32.7s fair-use commentary excerpt with
 * definition-card commentary layer. Headline leads with the company name
 * (Boston Dynamics) — the most recognizable brand in this batch, per the
 * 2026-07-29 refinement to the headline convention
 * (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/bd-china-no-words.json";

export const FPS = 30;
export const DURATION = 982;

const LINES = [
  "Under any circumstances, should we allow humanoid robotics from",
  "China in the United States? No. No. Why? It's",
  "not safe. Right. We've already we've already heard um",
  "about leaks that are happening with some of the",
  "quadripeds that you're seeing um in the United States",
  "and it's being back channelled back to China. Listen,",
  "we we have seen what happens if we let",
  "China win in the semiconductor space. You know, we",
  "can't do that with robotics. So, we need to",
  "have a concerted effort to protect our IP to",
  "um make sure that we are bringing manufacturing of",
  "of this ecosystem into the United States or into",
  "our allied countries.",
];

export const ClipBdChinaNo: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/bd-china-no.mp4")}
    headline={
      <>
        BOSTON DYNAMICS: <span style={{ color: "#ff5a1f" }}>NO CHINESE HUMANOID ROBOTS IN THE US</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Amanda McMaster", role: "Interim CEO", company: "Boston Dynamics", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "NATIONAL SECURITY", def: "Boston Dynamics' interim CEO says Chinese robot data is already being leaked back to China", startSeconds: 4, durationSeconds: 13 }}
    sourceLabel="SOURCE: ALL-IN PODCAST · YOUTUBE"
    endCardOnly
  />
);
