/**
 * Clip-lane batch, 2026-12-15: seven excerpts from OpenAI's livestream
 * "Introducing Skydive in ChatGPT" (2026-12-14), https://youtu.be/suIHOhNhgao
 * Fair-use commentary. Captions come from YouTube json3 word timings, checked
 * against whisper small.en (auto-captions misheard "Skydive" as "Skyvern").
 * Facts on the cards come from https://openai.com/index/meet-skydive/ and the
 * stream itself. Cards appear after the first ~4s on purpose (hook-test cycle 2).
 * LostForever joins two parts of one answer (15:08-15:30 and 16:17-16:31) and
 * crops the film's burned-in subtitles so captions do not show twice.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import wordsSamYourComputer from "../public/audio/clip-lane/skydive-sam-your-computer-words.json";
import wordsTwoHours from "../public/audio/clip-lane/skydive-two-hours-words.json";
import wordsEntireScreen from "../public/audio/clip-lane/skydive-entire-screen-words.json";
import wordsWeeksOfPain from "../public/audio/clip-lane/skydive-weeks-of-pain-words.json";
import wordsRipKeyboard from "../public/audio/clip-lane/skydive-rip-keyboard-words.json";
import wordsNeverUsedIllustrator from "../public/audio/clip-lane/skydive-never-used-illustrator-words.json";
import wordsLostForever from "../public/audio/clip-lane/skydive-lost-forever-words.json";

export const FPS = 30;
export const SKYDIVE_DURATIONS = {
  SamYourComputer: 455,
  TwoHours: 276,
  EntireScreen: 543,
  WeeksOfPain: 988,
  RipKeyboard: 246,
  NeverUsedIllustrator: 369,
  LostForever: 1060,
} as const;
const SOURCE = "SOURCE: INTRODUCING SKYDIVE IN CHATGPT · OPENAI / YOUTUBE";

export const ClipSkydiveSamYourComputer: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-sam-your-computer.mp4")}
    headline={<>SAM ALTMAN JUST<br />GAVE CHATGPT{" "}<span style={{ color: "#ff5a1f" }}>YOUR<br />MOUSE AND KEYBOARD</span></>}
    headlineLineCount={3}
    lines={["Now we're letting ChatGPT", "use your computer.", "So, we're very excited", "to introduce Skydive.", "Skydive is much different", "than any computer use", "I've seen before.", "It's more than 10 times faster.", "It's much smarter.", "And bringing this together", "gets it across a sort", "of threshold that to", "me feels like magic."]}
    wordTimings={wordsSamYourComputer}
    durationInFrames={SKYDIVE_DURATIONS.SamYourComputer}
    fps={FPS}
    speakers={[{ name: "Sam Altman", role: "CEO", company: "OpenAI", showAtSeconds: 0.5 }]}
    definitionCard={{ term: "THE MISSING CONTEXT", def: "Mac only. Paid plans first. UK + EU Pro users have to wait.", startSeconds: 7.0, durationSeconds: 6.0, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveTwoHours: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-two-hours.mp4")}
    headline={<>2 HOURS OF YOUR WORK.<br /><span style={{ color: "#ff5a1f" }}>OPENAI SAYS IT NOW<br />TAKES 2 MINUTES.</span></>}
    headlineLineCount={3}
    lines={["These tasks take about", "2 hours for a human to", "do on average.", "And Skydive can do these", "tasks in just under 2 minutes.", "So that's over 50 times", "faster than a human speed."]}
    wordTimings={wordsTwoHours}
    durationInFrames={SKYDIVE_DURATIONS.TwoHours}
    fps={FPS}
    speakers={[{ name: "Hanson Wang", role: "Post-training", company: "OpenAI", showAtSeconds: 0.5 }]}
    definitionCard={{ term: "THE MISSING CONTEXT", def: "OpenAI's own benchmark test. Not your actual job. Yet.", startSeconds: 4.2, durationSeconds: 4.0, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveEntireScreen: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-entire-screen.mp4")}
    headline={<>CHATGPT CAN NOW WATCH<br /><span style={{ color: "#ff5a1f" }}>YOUR ENTIRE SCREEN. LIVE.</span></>}
    headlineLineCount={2}
    lines={["Skydive gets a live video", "feed of everything that's", "on your computer screen", "and it can also hear", "the microphone if the", "microphone is on.", "And we wanted the product", "to feel private, so we", "don't retain the video", "feed or the audio and", "we also don't train on", "that information.", "So that's a great privacy", "benefit that should make", "us all feel comfortable", "using this product."]}
    wordTimings={wordsEntireScreen}
    durationInFrames={SKYDIVE_DURATIONS.EntireScreen}
    fps={FPS}
    speakers={[{ name: "Ari Weinstein", role: "Frontier Interfaces", company: "OpenAI", showAtSeconds: 0.5 }]}
    definitionCard={{ term: "THE FINE PRINT", def: "Its launch post says: if a safety check flags you, OpenAI may keep a transcript.", startSeconds: 9.6, durationSeconds: 7.0, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveWeeksOfPain: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-weeks-of-pain.mp4")}
    headline={<>ONE DAY OF WORK COST HIM<br />WEEKS OF PAIN.{" "}<span style={{ color: "#ff5a1f" }}>SO HE WENT<br />AFTER THE KEYBOARD.</span></>}
    headlineLineCount={3}
    lines={["It eventually escalated", "to stabbing pain where", "I couldn't do a day's", "work without having potentially", "weeks of excruciating", "pain afterwards.", "And I sought doctors", "and I spent thousands", "of dollars on the existing", "technology of the time", "and was completely unable", "to effectively do my job.", "Nothing was fast enough.", "Nothing was capable enough.", "There were so many gaps", "in the technology that", "I felt completely hopeless.", "And I've spent the last", "10 years of my life building", "frontier accessibility", "technologies to help", "people in that situation."]}
    wordTimings={wordsWeeksOfPain}
    durationInFrames={SKYDIVE_DURATIONS.WeeksOfPain}
    fps={FPS}
    speakers={[{ name: "Ryan Hileman", role: "Skydive research + product", company: "OpenAI", showAtSeconds: 0.5 }]}
    definitionCard={{ term: "THE MISSING CONTEXT", def: "Ryan Hileman also built Talon, a hands-free computer tool.", startSeconds: 22.5, durationSeconds: 7.5, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveRipKeyboard: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-rip-keyboard.mp4")}
    headline={<>RIP KEYBOARD AND MOUSE.<br /><span style={{ color: "#ff5a1f" }}>OPENAI SAYS TALKING<br />IS FASTER.</span></>}
    headlineLineCount={3}
    lines={["We are now faster than", "the keyboard and mouse,", "and there is basically", "nothing we cannot do", "on computer.", "This is going to be so incredible."]}
    wordTimings={wordsRipKeyboard}
    durationInFrames={SKYDIVE_DURATIONS.RipKeyboard}
    fps={FPS}
    speakers={[{ name: "Ryan Hileman", role: "Skydive research + product", company: "OpenAI", showAtSeconds: 0.5 }]}
    definitionCard={{ term: "THE MISSING CONTEXT", def: "Same stream: they said it \"sometimes will make a mistake.\"", startSeconds: 4.0, durationSeconds: 3.2, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveNeverUsedIllustrator: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-never-used-illustrator.mp4")}
    headline={<>HE'S NEVER USED<br />ILLUSTRATOR.{" "}<span style={{ color: "#ff5a1f" }}>THE AI<br />DREW THIS ANYWAY.</span></>}
    headlineLineCount={3}
    lines={["Skydive can even use", "software it doesn't know", "about by reading manuals", "or just looking at the UI.", "Experimenting with it.", "Yeah.", "It's also kind of magical", "'cause like I don't know", "how to use Adobe Illustrator.", "I've never used it in", "my life, but now I feel", "like I could make something", "really interesting."]}
    wordTimings={wordsNeverUsedIllustrator}
    durationInFrames={SKYDIVE_DURATIONS.NeverUsedIllustrator}
    fps={FPS}
    definitionCard={{ term: "WATCH THE RIGHT SIDE", def: "It ticks off its own to-do list while they talk.", startSeconds: 4.5, durationSeconds: 5.0, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);

export const ClipSkydiveLostForever: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/skydive-lost-forever.mp4")}
    headline={<>HE LOST THE FIRST THING<br />HE EVER LOVED.<br /><span style={{ color: "#ff5a1f" }}>AI JUST GAVE IT BACK.</span></>}
    headlineLineCount={3}
    lines={["I started video editing", "when I almost died.", "And it was the first", "thing that I fell in", "love with.", "And after my injury,", "I couldn't use a keyboard", "anymore.", "But I am", "so grateful that at 35", "I now have something", "I lost forever."]}
    wordTimings={wordsLostForever}
    durationInFrames={SKYDIVE_DURATIONS.LostForever}
    fps={FPS}
    speakers={[{ name: "Steve Way", role: "Actor + activist", company: "The Good Bad Things", showAtSeconds: 1.2 }]}
    definitionCard={{ term: "THE MISSING CONTEXT", def: "Steve Way has muscular dystrophy. He now edits by voice.", startSeconds: 22.6, durationSeconds: 8.5, defFontSize: 30 }}
    headlineFontSize={60}
    transitionSeconds={0.6}
    sourceLabel={SOURCE}
    endCardOnly
  />
);
