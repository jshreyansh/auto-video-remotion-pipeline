/** Seven fair-use excerpts from Steve Jobs — The Lost Interview (1995). */
import "react";
import React from "react";
import {staticFile} from "remotion";
import {ClipLaneVideoWithOutro} from "./components/clip-lane-outro";
import businessWords from "../public/audio/clip-lane/steve-jobs-business-folklore-words.json";
import mouseWords from "../public/audio/clip-lane/steve-jobs-300-dollar-mouse-words.json";
import processWords from "../public/audio/clip-lane/steve-jobs-process-not-product-words.json";
import playersWords from "../public/audio/clip-lane/steve-jobs-a-players-words.json";
import feedbackWords from "../public/audio/clip-lane/steve-jobs-blunt-feedback-words.json";
import microsoftWords from "../public/audio/clip-lane/steve-jobs-microsoft-no-taste-words.json";
import artistsWords from "../public/audio/clip-lane/steve-jobs-great-artists-steal-words.json";

export const FPS = 30;
export const STEVE_JOBS_DURATIONS = {business: 661, mouse: 525, process: 1097, players: 1013, feedback: 643, microsoft: 720, artists: 961} as const;
const speaker = [{name: "Steve Jobs", role: "Co-founder", company: "Apple", showAtSeconds: 0.3}];
const sourceLabel = "SOURCE: STEVE JOBS — THE LOST INTERVIEW (1995) · YOUTUBE";
const captionLines = (items: {word: string}[]) => {
  const result: string[] = [];
  for (let index = 0; index < items.length; index += 9) result.push(items.slice(index, index + 9).map(({word}) => word).join(" "));
  return result;
};

export const ClipSteveJobsBusinessFolklore: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-business-folklore.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>MOST BUSINESS RULES ARE FOLKLORE</span></>}
  lines={["So in business, a lot of things are, I call it folklore,", "they're done because they were done yesterday and the day before.", "And so what that means is if you're willing to sort of", "ask a lot of questions and think about things and work really hard,", "you can learn business pretty fast, it's not the hardest thing", "in the world. Not rocket science. It's not rocket science, you know."]}
  wordTimings={businessWords} durationInFrames={STEVE_JOBS_DURATIONS.business} fps={FPS} speakers={speaker}
  definitionCard={{term: "FIRST PRINCIPLES", def: "Question rules inherited without understanding", startSeconds: 2, durationSeconds: 9}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsAPlayers: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-a-players.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>WHY A-PLAYERS MATTER</span></>}
  lines={captionLines(playersWords)} wordTimings={playersWords}
  durationInFrames={STEVE_JOBS_DURATIONS.players} fps={FPS} speakers={speaker}
  definitionCard={{term: "A-PLAYER DENSITY", def: "Exceptional software talent compounds in teams", startSeconds: 3, durationSeconds: 10}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsFeedback: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-blunt-feedback.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>CLEAR FEEDBACK GETS RESULTS</span></>}
  lines={captionLines(feedbackWords)} wordTimings={feedbackWords}
  durationInFrames={STEVE_JOBS_DURATIONS.feedback} fps={FPS} speakers={speaker}
  definitionCard={{term: "CLEAR FEEDBACK", def: "High performers need precise standards, not ego protection", startSeconds: 2, durationSeconds: 9}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsMicrosoft: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-microsoft-no-taste.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>TASTE SHAPES THE PRODUCT</span></>}
  lines={captionLines(microsoftWords)} wordTimings={microsoftWords}
  durationInFrames={STEVE_JOBS_DURATIONS.microsoft} fps={FPS} speakers={speaker}
  definitionCard={{term: "TASTE", def: "Culture and originality are product inputs", startSeconds: 2, durationSeconds: 9}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsArtists: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-great-artists-steal.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>GREAT ARTISTS STEAL</span></>}
  lines={captionLines(artistsWords)} wordTimings={artistsWords}
  durationInFrames={STEVE_JOBS_DURATIONS.artists} fps={FPS} speakers={speaker}
  definitionCard={{term: "CREATIVE SYNTHESIS", def: "Borrow the best ideas across disciplines and transform them", startSeconds: 3, durationSeconds: 10}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsMouse: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-300-dollar-mouse.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>A $300 MOUSE BECAME $15</span></>}
  lines={["people screaming at me that it would take us five years", "to engineer a mouse and it would cost $300 to build.", "And I finally got fed up. I just went outside and found", "David Kelley Design and asked him to design me a mouse.", "And in 90 days we had a mouse we could build", "for 15 bucks that was phenomenally reliable."]}
  wordTimings={mouseWords} durationInFrames={STEVE_JOBS_DURATIONS.mouse} fps={FPS} speakers={speaker}
  definitionCard={{term: "EXECUTION", def: "A five-year, $300 estimate became 90 days and $15", startSeconds: 1.5, durationSeconds: 8}}
  sourceLabel={sourceLabel} endCardOnly />;

export const ClipSteveJobsProcess: React.FC = () => <ClipLaneVideoWithOutro
  videoSrc={staticFile("video/clip-lane/steve-jobs-process-not-product.mp4")}
  headline={<>STEVE JOBS: <span style={{color: "#ff5a1f"}}>PROCESS IS NOT THE PRODUCT</span></>}
  lines={["It's that people get confused, companies get confused.", "When they start getting bigger, they want to replicate their initial success.", "And a lot of them think there's some magic in the process", "of how that success was created. So they start to try", "to institutionalize process across the company. And before very long,", "people get very confused that the process is the content.", "And that's ultimately the downfall of IBM. IBM has the best", "process people in the world. They just forgot about the content."]}
  wordTimings={processWords} durationInFrames={STEVE_JOBS_DURATIONS.process} fps={FPS} speakers={speaker}
  definitionCard={{term: "CONTENT > PROCESS", def: "Systems cannot substitute for product judgment", startSeconds: 3, durationSeconds: 10}}
  sourceLabel={sourceLabel} endCardOnly />;
