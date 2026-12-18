/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: tech-news.
 * Hook style: reframe. Source: "Apple is Suing OpenAI!" (Waveform Clips), https://www.youtube.com/watch?v=y-gqIq__29E
 * (excerpt ~0:23-2:02). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/waveform-apple-openai-words.json";

export const FPS = 30;
export const DURATION = 3572;

const LINES = [
  "Yeah, I agree but apparently open AI didn't",
  "and their best thought was well, let's just",
  "steal the iPhone. [laughter] That's dumb. In a",
  "suit filed last week, the iPhone maker alleges",
  "that open AI asked former Apple employees even",
  "potential recruits to bring information about unreleased products.",
  "They also are claiming that open AI Recruits?",
  "instructed hires on how to evade security procedures.",
  "I'll get to that in a second. That's",
  "a really funny image though of someone being",
  "like, \"Hey, uh your interview for with open",
  "AI is tomorrow. Oh, what did they tell",
  "you to bring?\" Uh bring my resume, bring",
  "trade secrets from Apple. Are you Did you",
  "read the rest of what I wrote because",
  "you're it's worse somehow. Somehow worse. Okay, everything",
  "I'm going to do here is basically allegedly.",
  "Just well, yes, allegedly but things I pulled",
  "from there's a Bloomberg article, there's an Ars",
  "Technica article. Everyone covered this. I'm just going",
  "to tell you some of the things that",
  "open AI is allegedly doing um because some",
  "of them are wild. So, one of the",
  "crazier things I read is that um Tang",
  "Yu Tan, a formal Apple VP of the",
  "iPhone and Apple Watch product design who's there",
  "for 29 years by the way. Yep, he",
  "is now the chief hardware officer at open",
  "AI. He I mean like first of all,",
  "you can swap Tech swaps jobs all the",
  "time. We're all used to that. But in",
  "the suit, it's alleging that um Is it",
  "a three-piece suit or a This man became",
  "the chief hardware officer at a company that",
  "makes no hardware. [laughter] Well, they're working on",
  "Um Apple's alleging that he took information about",
  "Apple suppliers to him with open AI and",
  "encourages interviewees at open AI to divulge confidential",
  "company information. He has quote directed job candidates",
  "still working for Apple to bring in actual",
  "parts from Apple to their interviews for show",
  "and tell sessions. What? Okay, [laughter] that's hilarious.",
  "Unrelated to the show and tell session we'll",
  "be doing later in this episode. Yes, yeah.",
  "Um And then yeah, [laughter] I'm bringing in",
  "trade secrets. No, not I'm bringing in the",
  "physical products. Um I'll get my MacBook Pro.",
  "He's relied",
];

export const ClipWaveformAppleOpenaiReframe: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/waveform-apple-openai.mp4")}
    headline={
      <>
        THIS ISN'T A HIRING DISPUTE — <span style={{ color: "#ff5a1f" }}>IT'S ALLEGED CORPORATE ESPIONAGE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{ term: "THE ALLEGATIONS", def: "From Apple's real trade-secret lawsuit against OpenAI, filed July 2026 — real commentary, not a recap", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: WAVEFORM: THE MKBHD PODCAST · YOUTUBE'
    endCardOnly
  />
);
