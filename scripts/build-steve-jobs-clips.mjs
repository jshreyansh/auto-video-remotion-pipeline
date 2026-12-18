import {execFileSync} from "node:child_process";
import {mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {join} from "node:path";

const root = new URL("../", import.meta.url).pathname;
const source = join(root, "clip-lane-src/steve-jobs-lost-interview/source.mp4");
const candidateDir = join(root, "clip-lane-src/steve-jobs-lost-interview/candidates");
const videoDir = join(root, "public/video/clip-lane");
const wordsDir = join(root, "public/audio/clip-lane");

const clips = [
  {slug: "business-folklore", candidate: "business", base: 1120, start: 1207.64, end: 1229.66},
  {slug: "300-dollar-mouse", candidate: "mouse", base: 1760, start: 1793.40, end: 1810.90},
  {slug: "process-not-product", candidate: "process", base: 1830, start: 1843.08, end: 1879.66},
  {slug: "a-players", candidate: "aplayers", base: 2360, start: 2409.64, end: 2443.40},
  {slug: "blunt-feedback", candidate: "feedback", base: 2510, start: 2587.66, end: 2609.08},
  {slug: "microsoft-no-taste", candidate: "microsoft", base: 3380, start: 3405.40, end: 3429.40},
  {slug: "great-artists-steal", candidate: "taste", base: 3960, start: 3994.80, end: 4026.84},
];

mkdirSync(videoDir, {recursive: true});
mkdirSync(wordsDir, {recursive: true});

for (const clip of clips) {
  const duration = clip.end - clip.start;
  const transcript = JSON.parse(readFileSync(join(candidateDir, `${clip.candidate}.json`), "utf8"));
  const localStart = clip.start - clip.base;
  const localEnd = clip.end - clip.base;
  let words = transcript.segments
    .flatMap((segment) => segment.words ?? [])
    .filter((item) => item.end > localStart && item.start < localEnd)
    .map((item) => ({
      word: String(item.word).trim(),
      start: Math.max(0, Number((item.start - localStart).toFixed(3))),
      end: Math.min(duration, Number((item.end - localStart).toFixed(3))),
    }));

  // Tiny Whisper corrections verified against the source audio.
  if (clip.slug === "a-players") {
    words = words.filter((item) => !(item.word === "I've" && item.start < 12));
    const ampersand = words.find((item) => item.word === "&C");
    if (ampersand) ampersand.word = "& C";
    words.at(-1).word = words.at(-1).word.replace(/,$/, "");
  }
  if (clip.slug === "300-dollar-mouse") {
    const kelly = words.findIndex((item) => item.word === "Kelly");
    if (kelly >= 0) words[kelly].word = "Kelley";
    if (kelly >= 0 && words[kelly + 1]?.word === "design") words[kelly + 1].word = "Design";
  }

  writeFileSync(
    join(wordsDir, `steve-jobs-${clip.slug}-words.json`),
    `${JSON.stringify(words, null, 2)}\n`,
  );

  execFileSync("ffmpeg", [
    "-y",
    "-ss", String(clip.start),
    "-t", String(duration),
    "-i", source,
    "-map", "0:v:0",
    "-map", "0:a:0",
    "-c:v", "libx264",
    "-preset", "medium",
    "-crf", "18",
    "-pix_fmt", "yuv420p",
    "-c:a", "aac",
    "-b:a", "192k",
    "-movflags", "+faststart",
    join(videoDir, `steve-jobs-${clip.slug}.mp4`),
  ], {stdio: "inherit"});
}
