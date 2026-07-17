/**
 * Demis Hassabis mini-documentary — REBUILT 2026-07-15 (3rd pass) per
 * review: video was running 130s ("keep it under 1:30"), several article
 * screenshots were tiny 1-2 line strips that clipped mid-sentence, and
 * the visual language was "just tags and stamps" — no real animated
 * data-visualization. This pass:
 *
 * 1. Cuts the script to 10 narration segments (~86.5s total): the old
 *    2-scene biography + name-reveal is now ONE scene; the old separate
 *    "proposal name" (FINRA) and "board/Frontier Lab" scenes are merged
 *    into one; the old separate "testing regime" and "global standard"
 *    scenes are merged into one. Nothing essential was cut, just the
 *    padding between related ideas.
 * 2. Every article screenshot is now a genuine 4+ line crop with the
 *    quoted line in full sentence context (public/images/hassabis-story/
 *    article2-*.png, cropped from the user's 7 full-resolution scrolling
 *    captures of the real post) — none of them clip a line anymore.
 * 3. New reusable Vox-style data-viz components (added to
 *    src/components/paper.tsx and LIBRARY/component-registry.json this
 *    round): DualBarChart (real comparison bars for "10x the Industrial
 *    Revolution at 10x the speed" — S03), RaceTrack (lab logos actually
 *    racing along lanes toward a finish line — S05), ProgressTimeline (an
 *    animated fill bar + live count for "tested for 30 days" — S07).
 *    Researched via PremiumBeat's and Critica's Vox-motion-graphics
 *    breakdowns before designing these (camera pans/zooms, hand-drawn
 *    call-outs, deliberate pacing, real data visualization over flat
 *    icon stamps — see this repo's own docs/PRODUCTION_WORKFLOW.md for
 *    where these lessons got folded into the shared pipeline defaults).
 * 4. "fah-shock" removed from every cue in this file per direct
 *    instruction — it read wrong for this tone. "chime" also removed
 *    (read as an 8-bit/gameboy blip, wrong tone) after a further review
 *    pass. Sfx now draws only from camera-click/flash, pop, whoosh-1/2,
 *    riser, thud, tick, vine-boom, swish-whoosh.
 * 5. VO/music balance fixed — VO raised to -2dB, music dropped to -24dB
 *    (was -6dB/-16dB) after a review pass found the music competing with
 *    the voiceover instead of sitting under it.
 *
 * 4th pass (2026-07-15, same day): the Ali-Abdaal-inspired bold color-block
 * backgrounds (teal/red/gold/blue cycling per scene) got reverted — they
 * clashed with the ink stamps/seals, which were designed against cream
 * paper. Back to one consistent PaperBackground across every scene, which
 * now also carries a subtle graph-paper grid (paper.tsx) matching the Vox
 * reference stills. Added a pencil-scribble sfx (public/audio/sfx/
 * pencil-scribble.mp3) that fires at every ScribbleCircle's delay. Also
 * added a "scrapbook" component set to paper.tsx per a Pinterest/Magnific
 * moodboard the user shared (PolaroidPhoto, DoodleStar, DoodleHeart,
 * Sparkle, SpeechBubble, DoodleSquiggle, plus a bundled Caveat handwriting
 * font) and applied them at the AGI reveal (S00), chess/Nobel beats (S01),
 * the "miraculous" beat (S02), and the closing quote (S09).
 *
 * 5th pass (2026-07-15, same day): per review, merged every scene that was
 * "screenshot shot, then cut to a separate visual shot" into ONE shot per
 * beat (S00, S02, S03, S04, S05, S08) — the screenshot now stays on screen
 * while its supporting visual lands underneath it, giving the reader time
 * to read both together instead of cutting away. S00 also dropped the
 * colorful AGI LetterTiles reveal (looked out of place/too playful for
 * this beat) and merged the Hassabis-photo shot with the headline-
 * screenshot+stamp shot into one. Sourced 4 new Pexels photos (free
 * license, via scripts/pexels-search.sh + pexels-download.sh) to replace
 * bare icon+text visuals with real imagery: agi-concept.jpg (a digital/
 * glowing-code face, for "AGI probably just a few years away" — S00),
 * economy-society.jpg + collective-hands.jpg (for the post-scarcity/
 * "not a question for engineers alone" beat — S08), golden-age.jpg (a
 * silhouette holding up the sun, for the closing "golden age of human
 * flourishing" line — S09, replacing a text-only treatment). S06's
 * colorful "FRONTIER" LetterTiles ransom-note treatment ("looks like bday
 * shit") was replaced with a plain TornLabel tag matching "STANDARDS
 * BODY"; its ScribbleCircle was also shrunk — it was oversized past the
 * screenshot's own edges, smearing over the whole heading illegibly.
 *
 * 6th pass (2026-07-15, same day): S08's two sourced photos didn't land
 * ("shitty photo") — removed, and "NOT A QUESTION FOR ENGINEERS ALONE" is
 * now a big bold SerifStamp instead of two small TornLabel tags. S07's
 * earth-blue-marble.jpg swapped for a user-supplied flag-globe image
 * (world-flags-globe.jpg) — better fit for "GLOBAL STANDARD." S09's
 * closing quote redone as a plain typographic quote card per a reference
 * screenshot — real curly quotation marks, bigger serif text, a new
 * "— Demis Hassabis" Attribution line, no more photo/hearts. S00's cold
 * open now leads with an immediate headline ("THE RACE TO AGI," frame 0 —
 * first 3 seconds are the make-or-break moment for a skip decision) and
 * the AGI-concept photo is now ringed by the four major labs' logos
 * (openai/anthropic/xai/metaai) so it reads as "the race between these
 * labs," not a lone stock photo.
 *
 * 7th pass (2026-07-16, re-review): S00's whole cold-open chapter (headline
 * + hook screenshot + AGI-concept stock photo) got cut — the scene now
 * opens directly on Hassabis's own photo (a better TIME100 portrait,
 * re-cutout via scripts/cutout-sticker.py as hassabis-time100-cutout.png,
 * replacing the old stock photo entirely). Added a LogoMark component
 * (paper.tsx-style, defined locally in this file) for standalone company
 * logos — no white StickerCutout card behind them, just the mark + a drop
 * shadow, since a logo doesn't need another card the way a photo does;
 * applied to Google/DeepMind (S00), DeepMind (S01), FINRA (S06), and the
 * four labs' logos (S00), all bigger than their old boxed versions.
 * generate-voiceover.sh's script now spells out "a game designer BY 17"
 * (with a brief pause) instead of only speaking the chess age out loud —
 * the AGE 17 on-screen tag was landing with nothing said. Every
 * screenshot's ScribbleCircle got wider/taller across every scene — they
 * were cutting through the specific line being read out (worst offender:
 * S06's FINRA circle sliced through "Financial Industry Regulatory
 * Authority"). VO regenerated twice this pass (one-take, so all 10
 * segments re-render together each time) — durations/D and every
 * downstream Chapter boundary were re-derived from the actual new
 * segment00-09.json word timings, not assumed.
 *
 * 8th pass (2026-07-16, same day): switched Cartesia voices to the
 * "official" voice (86e30c1d-714b-4074-a1f2-1cb6b552fb49, added to
 * scripts/cartesia-voices.json) per direct request. Also rewrote every
 * narration line that was a run of short sentence fragments ("Curing
 * disease. Clean energy. An age of abundance.") into a single flowing
 * clause joined by commas/conjunctions — those fragments were landing as
 * a string of hard falling-tone stops, the "sudden stops" that read as
 * synthetic. Regenerating changed BOTH the voice and the wording, so
 * every segment's duration shifted meaningfully this time (not the
 * ~1-2s drift of a same-script rerun) — D, every Chapter boundary, and
 * every word-timed delay in S00-S07 were fully re-derived from the new
 * segment00-07.json word timings (S08/S09 text didn't change, so only
 * their durations needed updating). L (the caption text arrays) was
 * also rewritten to match the new wording word-for-word — KineticCaption
 * requires the total word count across `lines` to exactly equal
 * wordTimings.length, or it silently falls back to approximate
 * proportional timing instead of real per-word sync. Total runtime grew
 * from ~91s to ~99s (slower voice + fuller sentences) — flagged to the
 * user, not silently absorbed.
 *
 * Sources: biography facts verified 2026-07-14 (Academy of Achievement,
 * ChessBase, Wikipedia, NobelPrize.org, DeepMind blog). Article: Demis
 * Hassabis (@demishassabis) on X, "A Framework for Frontier AI and the
 * Dawning of a New Age," posted 2026-07-14 — every quote/screenshot here
 * is his own real post, not a paraphrase or mockup.
 *
 * Image provenance notes carried over from prior rounds: chess-young-*
 * and teen-gamepad/deepmind-alphafold-presentation.jpg are user-supplied
 * archival/press photos with unconfirmed clean licensing — used at
 * explicit user direction (same trust basis as this project's Tyler
 * track), ASSET_SOURCING.md's Getty/wire exclusion knowingly overridden.
 * gamedev-rig-screenshot.jpg is illustrative only, never captioned as
 * Hassabis's own work. openai/anthropic/xai/metaai logos are Wikimedia
 * PD/CC0 marks; earth-blue-marble.jpg is NASA PD; silicon-chip.jpg and
 * the scale, risk, and foothills-person photos are Pexels, free license.
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, interpolate, random } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider,
  CutoutPhoto, ScribbleCircle, RectStamp, Chapter, HighlightSwipe, ArrowDoodle, KenBurnsDrift,
  DualBarChart, RaceTrack, ProgressTimeline, PageCurl, OldFilmStutter,
  PolaroidPhoto, DoodleStar, Sparkle, SpeechBubble, DoodleSquiggle,
  CircleFrame, LogoMark, Attribution,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { RefreshCw, Award, Brain, Sparkles, Heart, UserPlus } from "lucide-react";
import seg00 from "../public/audio/hassabis-story/segment00.json";
import seg01 from "../public/audio/hassabis-story/segment01.json";
import seg02 from "../public/audio/hassabis-story/segment02.json";
import seg03 from "../public/audio/hassabis-story/segment03.json";
import seg04 from "../public/audio/hassabis-story/segment04.json";
import seg05 from "../public/audio/hassabis-story/segment05.json";
import seg06 from "../public/audio/hassabis-story/segment06.json";
import seg07 from "../public/audio/hassabis-story/segment07.json";
import seg08 from "../public/audio/hassabis-story/segment08.json";
import seg09 from "../public/audio/hassabis-story/segment09.json";

const T = PAPER_THEME;
// Reverted 2026-07-15: the per-scene bold color-block backgrounds (teal/
// red/gold/blue cycling) clashed with the ink stamps/seals, which were
// designed against cream paper. Back to one consistent PaperBackground
// (now with a subtle grid, see paper.tsx) across every scene; these two
// constants remain in use as ink colors on specific stamps/labels.
const COLOR_GOLD = T.accent;
const COLOR_CREAM = T.surface;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20); // raised from -6dB — VO was getting buried under music
const MUSIC_VOLUME = 10 ** (-24 / 20); // dropped from -16dB — music was competing with the VO instead of sitting under it
const SFX_VOLUME = 10 ** (-12 / 20);
const vo = (s: string) => staticFile(`audio/hassabis-story/${s}.wav`);
const img = (n: string) => staticFile(`images/hassabis-story/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = SFX_VOLUME }) => (
  <Sequence from={f(at)} durationInFrames={f(2.5)}>
    <Audio src={sfx(name)} volume={volume} />
  </Sequence>
);

const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
// Pencil-scribble foley, added 2026-07-15 per direct instruction: fires at
// the exact same frame as every ScribbleCircle's `delay` — the sound of a
// hand actually circling the thing, not a generic sfx cue. `frame` takes a
// raw frame number (ScribbleCircle's `delay` prop is already frame-based
// via f()/f()+offset), unlike `Sfx` which takes seconds.
const ScribbleSfx: React.FC<{ frame: number }> = ({ frame }) => (
  <Sequence from={Math.max(0, frame)} durationInFrames={f(1)}>
    <Audio src={sfx("pencil-scribble")} volume={SCRIBBLE_VOLUME} />
  </Sequence>
);

const LogoBadge: React.FC<{ src: string; bg?: string; pad?: number }> = ({ src, bg = "#fdfbf6", pad = 20 }) => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: bg, padding: pad }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
  </div>
);

// CircleFrame / LogoMark / Attribution now live in ./components/paper —
// promoted 2026-07-17 after this same bug (a circular photo/logo sitting
// in StickerCutout's square white card) recurred across videos.

// Updated 2026-07-15 (re-review) to the actual durations of the
// regenerated one-take VO (segment00/01 text changed; the whole take was
// regenerated together per generate-voiceover.sh's one-take convention, so
// segments 02-09 shifted a little too even though their text didn't change
// — Cartesia's prosody isn't perfectly reproducible run to run).
// Updated 2026-07-16 for the voice change (Cartesia "official" voice,
// 86e30c1d-714b-4074-a1f2-1cb6b552fb49) + narration rewrite (fragmented
// staccato sentences smoothed into flowing clauses, which read as
// "sudden stops" with the old voice/script) — every duration below is
// the real length of that regeneration, not assumed.
const D = {
  s00: f(8.359) + 6,
  s01: f(13.107) + 6,
  s02: f(8.199) + 6,
  s03: f(10.879) + 6,
  s04: f(7.848) + 6,
  s05: f(6.641) + 6,
  s06: f(11.099) + 6,
  s07: f(8.696) + 6,
  s08: f(7.895) + 6,
  s09: f(7.742) + 20,
  s10: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 58, maxWidth: 1000, theme: T };

const L = {
  s00: ["The CEO of Google DeepMind has", "just released the most important AI", "essay of 2026 — and the", "labs aren't ready for it."],
  s01: ["He was a chess master by", "13, a game designer by 17,", "then built an AI that cracked", "a 50 year challenge and won", "the Nobel Prize. And he's now", "CEO of Google DeepMind."],
  s02: ["In his own words: \"We are", "standing in the foothills of the", "singularity.\" We've found a way to", "make sand think, and it's miraculous."],
  s03: ["He says this could be 10", "times the Industrial Revolution, at 10", "times the speed, curing disease, powering", "clean energy, and ushering in an", "age of abundance."],
  s04: ["But he's warning us too, about", "cybersecurity threats, bio risks, and", "systems that could recursively improve", "themselves faster than we control."],
  s05: ["Right now, we're locked in an", "intense global race between labs and", "nations, and nobody knows for sure", "what happens next."],
  s06: ["His proposal: a Frontier AI Standards", "Body, modeled on FINRA, with an", "independent board funded by industry —", "and any lab that passes becomes", "a Frontier Lab."],
  s07: ["Before release, models get tested for", "30 days, for cybersecurity and bioweapon", "risk, then updated regularly, until it", "becomes a global standard."],
  s08: ["But the hardest questions aren't technical.", "What happens to an economy with", "no scarcity? That's not a question", "for engineers alone."],
  s09: ["In his own words: \"The future", "is not yet written.\" We have", "a narrow window to build a", "golden age of human flourishing."],
};

export const HassabisStoryBlueprint: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — COLD OPEN: 2026-07-16 re-review dropped the old lead-in
        chapter entirely ("no need of the start screenshot and the human
        [stock] photo") — this scene now opens cold on Hassabis's own real
        photo (a better TIME100 portrait than the old cutout, re-processed
        through scripts/cutout-sticker.py into hassabis-time100-cutout.png)
        plus the Google/DeepMind logos, then the headline screenshot+stamp,
        then the four major labs' logos landing exactly on "the labs
        aren't ready for it" — word-timed off the regenerated
        segment00.json, not guessed. One continuous shot, not two chapters. */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <PaperBackground theme={T} />
      <PageCurl color={COLOR_CREAM} direction="left" />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Sfx name="camera-click" at={0.1} />
      <Sfx name="pop" at={0.19} />
      <Sfx name="whoosh-1" at={1.9} />
      <Sfx name="camera-flash" at={2.0} />
      <Sfx name="whoosh-2" at={5.7} />
      <Sfx name="riser" at={6.2} />

      <Chapter from={0} durationInFrames={D.s00}>
        <CutoutPhoto src={img("hassabis-time100-cutout.png")} position={{ x: 540, y: 360 }} width={480} delay={3} rotate={-1} seed="s00-hassabis" />
        <LogoMark src={img("google-logo.svg")} position={{ x: 150, y: 360 }} width={190} delay={f(0.2)} rotate={-4} />
        <LogoMark src={img("deepmind-logo-transparent.png")} position={{ x: 930, y: 360 }} width={230} delay={f(0.35)} rotate={4} />
        <TornLabel text="CEO — GOOGLE DEEPMIND" position={{ x: 540, y: 690 }} color={T.secondary} fontSize={36} delay={f(0.55)} rotate={-1.5} seed="s00-ceo" />
        <DoodleSquiggle position={{ x: 540, y: 712 }} width={460} delay={f(0.7)} color={T.secondary} seed="s00-ceo-sq" />
        <StickerCutout position={{ x: 540, y: 900 }} width={950} height={314} delay={f(2.0)} rotate={-1} seed="s00-article">
          <Img src={img("x-article-crop.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 90, y: 745 }} delay={f(2.05)} rotate={-35} />
        <TapeStrip position={{ x: 990, y: 740 }} delay={f(2.1)} rotate={33} />
        <RectStamp text="MOST IMPORTANT AI ESSAY OF 2026" position={{ x: 540, y: 1200 }} width={700} delay={f(5.0)} rotate={-4} seed="s00-stamp" />
        <LogoMark src={img("openai-logo.svg")} position={{ x: 300, y: 1430 }} width={125} delay={f(6.5)} rotate={-4} />
        <LogoMark src={img("anthropic-logo.svg")} position={{ x: 460, y: 1430 }} width={125} delay={f(6.62)} rotate={4} />
        <LogoMark src={img("xai-logo.svg")} position={{ x: 620, y: 1430 }} width={125} height={135} delay={f(6.74)} rotate={4} />
        <LogoMark src={img("metaai-logo.svg")} position={{ x: 780, y: 1430 }} width={125} delay={f(6.86)} rotate={-4} />
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — BIO + NAME (merged): chess/games, then AlphaFold/Nobel, then
        the name reveal — three tight beats instead of two whole scenes. */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.52} />
      <Sfx name="camera-click" at={1.17} />
      <Sfx name="swish-whoosh" at={2.22} />
      <Sfx name="camera-flash" at={2.7} />
      <Sfx name="whoosh-2" at={3.38} />
      <Sfx name="pop" at={4.91} />
      <Sfx name="camera-click" at={5.8} />
      <Sfx name="whoosh-1" at={7.77} />
      <Sfx name="whoosh-1" at={8.9} />

      {/* 2026-07-16: chapter boundaries + AGE tag timings re-derived off the
          regenerated segment01.json — the narration now spells out "a game
          designer BY 17" (with a short <break/>) instead of only saying his
          chess age out loud, so the AGE 17 tag lands on the actual word
          instead of arriving silently. */}
      <Chapter from={0} durationInFrames={f(5.2)}>
        <StickerCutout position={{ x: 290, y: 540 }} width={420} height={275} delay={3} rotate={-2} seed="s01-chess">
          <OldFilmStutter seed="s01-chess-film">
            <Img src={img("chess-young-trophies.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </OldFilmStutter>
        </StickerCutout>
        <RectStamp text="CHESS MASTER" position={{ x: 290, y: 780 }} width={400} delay={f(0.6)} rotate={-5} seed="s01-master" />
        <TornLabel text="AGE 13" position={{ x: 290, y: 875 }} fontSize={28} delay={f(1.7)} rotate={2} seed="s01-master-age" />
        <DoodleStar position={{ x: 460, y: 400 }} size={40} delay={f(0.75)} seed="s01-chess-star" />
        <StickerCutout position={{ x: 800, y: 540 }} width={420} height={462} delay={f(2.8)} rotate={2} seed="s01-gamepad">
          <OldFilmStutter seed="s01-gamepad-film">
            <Img src={img("teen-gamepad.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </OldFilmStutter>
        </StickerCutout>
        {/* same RectStamp seal as CHESS MASTER, not TornLabel — 2026-07-15
            review: the two facts read as a pair, they should match visually. */}
        <RectStamp text="GAME DESIGNER" position={{ x: 800, y: 860 }} width={400} delay={f(3.0)} rotate={5} seed="s01-designer" />
        <TornLabel text="AGE 17" position={{ x: 800, y: 955 }} fontSize={28} delay={f(4.0)} rotate={-2} seed="s01-designer-age" />
        <Sparkle position={{ x: 990, y: 350 }} size={32} delay={f(3.3)} seed="s01-gamepad-spark" />
      </Chapter>

      <Chapter from={f(5.2)} durationInFrames={f(10.1) - f(5.2)}>
        <StickerCutout position={{ x: 540, y: 540 }} width={640} height={422} delay={3} rotate={-1} seed="s01-alphafold">
          <Img src={img("deepmind-alphafold-presentation.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 260, y: 350 }} delay={6} rotate={-35} />
        <TapeStrip position={{ x: 860, y: 345 }} delay={8} rotate={34} />
        <RectStamp text="50 YEAR CHALLENGE" position={{ x: 540, y: 900 }} width={560} delay={f(0.85)} rotate={-4} seed="s01-challenge" />
        <PolaroidPhoto src={img("hassabis-nobel-ceremony.jpg")} position={{ x: 540, y: 1170 }} width={280} height={340} caption="Nobel Prize, 2024" delay={f(3.13)} rotate={2} seed="s01-nobel" />
        <Sparkle position={{ x: 690, y: 1010 }} size={30} delay={f(3.4)} seed="s01-nobel-spark" />
      </Chapter>

      <Chapter from={f(10.1)} durationInFrames={D.s01 - f(10.1)}>
        <CutoutPhoto src={img("hassabis-cutout.png")} position={{ x: 540, y: 540 }} width={420} delay={3} rotate={-1} seed="s01-hassabis" />
        <TornLabel text="Demis Hassabis" position={{ x: 540, y: 900 }} fontSize={44} delay={f(0.3)} seed="s01-name" />
        <Sparkle position={{ x: 275, y: 875 }} size={30} delay={f(0.45)} seed="s01-name-spark1" />
        <Sparkle position={{ x: 810, y: 925 }} size={26} delay={f(0.65)} seed="s01-name-spark2" />
        <LogoMark src={img("deepmind-logo-transparent.png")} position={{ x: 540, y: 1090 }} width={340} delay={f(1.5)} rotate={-2} />
        <TornLabel text="now CEO — GOOGLE DEEPMIND" position={{ x: 540, y: 1240 }} color={T.secondary} fontSize={32} delay={f(0.55)} rotate={1.5} seed="s01-ceo" />
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE SINGULARITY: same real screenshot as the hook (it already
        contains the foothills line in full context), circled differently,
        then his "made sand think" line over the silicon chip. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="left" />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.52} />
      <Sfx name="riser" at={1.53} />
      <Sfx name="whoosh-1" at={3.9} />
      <Sfx name="camera-click" at={4.1} />
      <Sfx name="riser" at={6.55} />

      {/* Merged into one shot (2026-07-15 review): the screenshot and the
          chip/stamp visual used to be sequential shots — now the reader
          keeps the quote on screen while the "made sand think" visual
          lands underneath it. */}
      <Chapter from={0} durationInFrames={D.s02}>
        <StickerCutout position={{ x: 540, y: 380 }} width={950} height={173} delay={3} rotate={-1} seed="s02-shot">
          <Img src={img("article2-hook-agi.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 90, y: 297 }} delay={5} rotate={-35} />
        <TapeStrip position={{ x: 990, y: 292 }} delay={7} rotate={33} />
        <ScribbleCircle position={{ x: 560, y: 423 }} width={660} height={100} delay={f(2.5)} color={T.accent} seed="s02-circ" />
        <ScribbleSfx frame={f(2.5)} />
        <TornLabel text="foothills of the singularity" position={{ x: 540, y: 540 }} fontSize={30} delay={f(4.5)} rotate={1.5} seed="s02-foothills-tag" />

        <StickerCutout position={{ x: 540, y: 800 }} width={520} height={347} delay={f(5.0)} rotate={-1} seed="s02-chip">
          <Img src={img("silicon-chip.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TornLabel text="MADE SAND THINK" position={{ x: 540, y: 1020 }} color={T.primary} fontSize={40} delay={f(6.3)} rotate={-1.5} seed="s02-sand" />
        <RectStamp text="MIRACULOUS" position={{ x: 540, y: 1180 }} width={420} delay={f(7.5)} rotate={-4} seed="s02-miraculous" />
        <SpeechBubble text="wow." position={{ x: 850, y: 870 }} delay={f(7.7)} fontSize={32} tailDir="bl" seed="s02-wow" />
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — THE SCALE: real screenshot of the "10x" paragraph, then the
        NEW DualBarChart — actual comparison bars, not text stamps. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.95} />
      <Sfx name="whoosh-1" at={3.6} />
      <Sfx name="camera-flash" at={3.8} />
      <Sfx name="pop" at={4.11} />
      <Sfx name="pop" at={5.18} />
      <Sfx name="swish-whoosh" at={6.04} />

      {/* Merged into one shot (2026-07-15 review): screenshot stays on
          screen while the DualBarChart and example photos land below it. */}
      <Chapter from={0} durationInFrames={D.s03}>
        <StickerCutout position={{ x: 540, y: 340 }} width={950} height={194} delay={3} rotate={-1} seed="s03-shot">
          <Img src={img("article2-scale.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 90, y: 245 }} delay={5} rotate={-35} />
        <TapeStrip position={{ x: 990, y: 240 }} delay={7} rotate={33} />
        <ScribbleCircle position={{ x: 540, y: 316 }} width={920} height={72} delay={f(1.0)} color={T.accent} seed="s03-circ" />
        <ScribbleSfx frame={f(1.0)} />

        <DualBarChart
          position={{ x: 540, y: 800 }}
          width={920}
          rowHeight={160}
          gap={50}
          rows={[
            { label: "IMPACT", baseline: 1, ai: 10 },
            { label: "SPEED", baseline: 1, ai: 10 },
          ]}
          baselineLabel="INDUSTRIAL REVOLUTION"
          aiLabel="AI, HE SAYS"
          baselineColor="#f2ded0"
          aiColor={COLOR_GOLD}
          delay={f(5.5)}
          stagger={f(0.9)}
          seed="s03-bars"
        />
        <StickerCutout position={{ x: 300, y: 1330 }} width={190} height={190} delay={f(5.8)} rotate={-3} seed="s03-disease">
          <Img src={img("scale-medical.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <StickerCutout position={{ x: 540, y: 1330 }} width={190} height={190} delay={f(7.4)} rotate={2} seed="s03-energy">
          <Img src={img("scale-energy.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <StickerCutout position={{ x: 780, y: 1330 }} width={190} height={190} delay={f(9.9)} rotate={-2} seed="s03-abundance">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.accent }}>
            <Sparkles size={95} strokeWidth={1.6} />
          </div>
        </StickerCutout>
      </Chapter>

      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — THE WARNING: real screenshot of the risks paragraph (cyber,
        nuclear, bio — the article names all three even though the VO
        trims to the two most visual + recursion), then the photo trio. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="left" />
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="thud" at={0.22} />
      <Sfx name="pop" at={1.45} />
      <Sfx name="pop" at={3.05} />
      <Sfx name="whoosh-1" at={3.6} />
      <Sfx name="pop" at={4.7} />
      <Sfx name="riser" at={6.28} />

      {/* Merged into one shot (2026-07-15 review): screenshot stays visible
          while the cyber/bio/recursion photo trio lands below it. */}
      <Chapter from={0} durationInFrames={D.s04}>
        <StickerCutout position={{ x: 540, y: 340 }} width={950} height={171} delay={3} rotate={-1} seed="s04-shot">
          <Img src={img("article2-risks.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 90, y: 260 }} delay={5} rotate={-35} />
        <TapeStrip position={{ x: 990, y: 255 }} delay={7} rotate={33} />
        <ScribbleCircle position={{ x: 540, y: 320 }} width={920} height={70} delay={f(1.6)} color={T.accent} seed="s04-circ" />
        <ScribbleSfx frame={f(1.6)} />

        <StickerCutout position={{ x: 290, y: 600 }} width={260} height={260} delay={f(1.9)} rotate={-4} seed="s04-cyber">
          <Img src={img("risk-cyber.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TornLabel text="cybersecurity" color={T.primary} position={{ x: 290, y: 790 }} fontSize={30} delay={f(2.1)} seed="s04-cyber-l" />
        <StickerCutout position={{ x: 790, y: 600 }} width={260} height={260} delay={f(3.1)} rotate={4} seed="s04-bio">
          <Img src={img("risk-bio.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TornLabel text="bio risk" color={T.primary} position={{ x: 790, y: 790 }} fontSize={30} delay={f(3.3)} seed="s04-bio-l" />
        <StickerCutout position={{ x: 540, y: 1060 }} width={260} height={260} delay={f(5.0)} rotate={-2} seed="s04-recursive">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
            <RefreshCw size={125} strokeWidth={1.6} />
          </div>
        </StickerCutout>
        <TornLabel text="recursive self-improvement" color={T.primary} position={{ x: 540, y: 1250 }} fontSize={28} delay={f(5.3)} seed="s04-recursive-l" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — THE RACE: real screenshot, then the NEW RaceTrack component —
        the four labs actually racing along lanes, not a static grid. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.29} />
      <Sfx name="pop" at={1.64} />
      <Sfx name="whoosh-2" at={2.4} />
      <Sfx name="tick" at={3.61} />
      <Sfx name="vine-boom" at={4.59} />

      {/* Merged into one shot (2026-07-15 review): screenshot stays visible
          above the RaceTrack instead of cutting away to it. */}
      <Chapter from={0} durationInFrames={D.s05}>
        <StickerCutout position={{ x: 540, y: 240 }} width={950} height={228} delay={3} rotate={-1} seed="s05-shot">
          <Img src={img("article2-race.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 90, y: 130 }} delay={5} rotate={-35} />
        <TapeStrip position={{ x: 990, y: 125 }} delay={7} rotate={33} />
        <ScribbleCircle position={{ x: 650, y: 308 }} width={600} height={80} delay={f(1.8)} color={T.accent} seed="s05-circ" />
        <ScribbleSfx frame={f(1.8)} />

        {/* logos made bigger (2026-07-15 review: "make these logos bigger") */}
        <RaceTrack
          position={{ x: 540, y: 760 }}
          width={950}
          laneHeight={190}
          delay={f(2.0)}
          stagger={5}
          raceFrames={40}
          seed="s05-race"
          entrants={[
            { icon: <LogoBadge src={img("openai-logo.svg")} pad={20} /> },
            { icon: <LogoBadge src={img("anthropic-logo.svg")} pad={18} /> },
            { icon: <LogoBadge src={img("xai-logo.svg")} pad={26} /> },
            { icon: <LogoBadge src={img("metaai-logo.svg")} pad={18} /> },
          ]}
        />
        <RectStamp text="NOBODY KNOWS FOR SURE" position={{ x: 540, y: 1230 }} width={640} delay={f(4.2)} rotate={-4} seed="s05-nobody" />
      </Chapter>

      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — THE PROPOSAL (name + FINRA + board, merged): three quick
        beats, each paired with the real paragraph that makes the claim. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="left" />
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.24} />
      <Sfx name="whoosh-1" at={2.94} />
      <Sfx name="camera-click" at={3.1} />
      <Sfx name="pop" at={4.82} />
      <Sfx name="whoosh-2" at={6.34} />
      <Sfx name="riser" at={7.4} />
      <Sfx name="riser" at={8.05} />

      {/* Chapter boundaries + internal delays re-derived off the
          regenerated segment06.json (2026-07-16 voice/script change). */}
      <Chapter from={0} durationInFrames={f(4.1)}>
        <StickerCutout position={{ x: 540, y: 460 }} width={950} height={109} delay={3} rotate={-1} seed="s06-heading-shot">
          <Img src={img("article2-proposal-heading.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 540, y: 462 }} width={780} height={95} delay={f(1.6)} color={T.accent} seed="s06-heading-circ" />
        <ScribbleSfx frame={f(1.6)} />
        <TornLabel text="A FRONTIER AI" position={{ x: 540, y: 760 }} color={T.primary} fontSize={40} delay={f(2.0)} rotate={-1.5} seed="s06-frontier-tag" />
        <TornLabel text="STANDARDS BODY" position={{ x: 540, y: 910 }} color={T.primary} fontSize={58} delay={f(3.0)} rotate={1.5} seed="s06-standards" />
      </Chapter>

      <Chapter from={f(4.1)} durationInFrames={f(8.0) - f(4.1)}>
        <StickerCutout position={{ x: 540, y: 420 }} width={950} height={161} delay={3} rotate={-1} seed="s06-finra-shot">
          <Img src={img("article2-proposal-finra.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 650, y: 400 }} width={650} height={72} delay={f(0.5)} color={T.accent} seed="s06-finra-circ" />
        <ScribbleSfx frame={f(0.5)} />
        <LogoMark src={img("finra-logo.svg")} position={{ x: 540, y: 720 }} width={420} delay={f(2.0)} rotate={-1} />
        <TornLabel text="modeled on financial regulators" position={{ x: 540, y: 930 }} fontSize={32} delay={f(0.9)} rotate={-1.5} seed="s06-modeled" />
      </Chapter>

      <Chapter from={f(8.0)} durationInFrames={D.s06 - f(8.0)}>
        <StickerCutout position={{ x: 540, y: 400 }} width={950} height={162} delay={3} rotate={-1} seed="s06-lab-shot">
          <Img src={img("article2-frontierlab.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 460, y: 339 }} width={600} height={68} delay={f(0.3)} color={T.accent} seed="s06-lab-circ" />
        <ScribbleSfx frame={f(0.3)} />
        <StickerCutout position={{ x: 540, y: 660 }} width={240} height={240} delay={f(0.5)} rotate={-2} seed="s06-award">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.accent }}>
            <Award size={120} strokeWidth={1.4} />
          </div>
        </StickerCutout>
        <RectStamp text="FRONTIER LAB" position={{ x: 540, y: 940 }} width={480} delay={f(1.9)} rotate={-4} seed="s06-frontierlab" />
      </Chapter>

      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — TESTING + GLOBAL STANDARD (merged): the NEW ProgressTimeline
        actually fills 30 days rather than just stamping the number, then
        the Earth photo paired with the real "shared international
        standards" line. */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <Sfx name="pop" at={1.96} />
      <Sfx name="tick" at={2.87} />
      <Sfx name="whoosh-1" at={4.9} />
      <Sfx name="whoosh-2" at={6.58} />

      {/* Chapter boundary + delays re-derived off the regenerated
          segment07.json (2026-07-16 voice/script change). */}
      <Chapter from={0} durationInFrames={f(5.3)}>
        <ProgressTimeline totalUnits={30} unitLabel="DAYS" position={{ x: 540, y: 560 }} width={840} height={72} delay={f(1.0)} durationInFrames={f(2.5)} fillColor={COLOR_GOLD} seed="s07-timeline" />
        <StickerCutout position={{ x: 540, y: 900 }} width={840} height={143} delay={f(2.8)} rotate={-1} seed="s07-shot">
          <Img src={img("article2-testing-eval.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 540, y: 846 }} width={880} height={66} delay={f(3.0)} color={T.accent} seed="s07-circ" />
        <ScribbleSfx frame={f(3.0)} />
        <TornLabel text="tested for cyber & bio risk" position={{ x: 540, y: 990 }} fontSize={30} delay={f(5.0)} rotate={-1.5} seed="s07-tested-tag" />
      </Chapter>

      {/* 2026-07-15 review: the circular globe photo used to sit inside
          StickerCutout's square white sticker card — since the photo is
          already circular, the square card's corners were obviously
          visible around it. CircleFrame clips + shadows it directly, no
          square backing. */}
      <Chapter from={f(5.3)} durationInFrames={D.s07 - f(5.3)}>
        <CircleFrame src={img("world-flags-globe.jpg")} position={{ x: 540, y: 480 }} size={420} delay={3} rotate={-1} />
        <RectStamp text="GLOBAL STANDARD" position={{ x: 540, y: 800 }} width={520} color={COLOR_GOLD} delay={f(0.5)} rotate={-4} seed="s07-global" />
        <StickerCutout position={{ x: 540, y: 1020 }} width={840} height={145} delay={f(1.8)} rotate={-1} seed="s07-global-shot">
          <Img src={img("article2-global.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 540, y: 1020 }} width={880} height={70} delay={f(2.0)} color={T.accent} seed="s07-global-circ" />
        <ScribbleSfx frame={f(2.0)} />
      </Chapter>

      <KineticCaption lines={L.s07} startFrame={0} totalDuration={D.s07} wordTimings={seg07} {...captionProps} />
    </Sequence>

    {/* S08 — THE REAL STAKES: the full 7-line real paragraph (post-scarcity
        through "engineers alone") as the hero, then the one visual beat
        that matters most — this isn't a question for engineers alone. */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="left" />
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <Sfx name="thud" at={0.21} />
      <Sfx name="pop" at={2.09} />
      <Sfx name="whoosh-1" at={4.0} />
      <Sfx name="riser" at={5.55} />

      {/* Merged into one shot: screenshot stays visible above the visual
          instead of cutting away to it. 2026-07-15 re-review: the two
          sourced photos here didn't work ("shitty photo") — dropped them
          and made the actual question big and bold instead, which is the
          beat that matters. */}
      <Chapter from={0} durationInFrames={D.s08}>
        <StickerCutout position={{ x: 540, y: 460 }} width={880} height={281} delay={3} rotate={-1} seed="s08-shot">
          <Img src={img("article2-stakes.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 120, y: 330 }} delay={5} rotate={-35} />
        <TapeStrip position={{ x: 960, y: 325 }} delay={7} rotate={33} />
        <ScribbleCircle position={{ x: 650, y: 440 }} width={460} height={78} delay={f(2.86)} color={T.accent} seed="s08-circ" />
        <ScribbleSfx frame={f(2.86)} />
        <TornLabel text="an economy with no scarcity" position={{ x: 540, y: 645 }} fontSize={28} delay={f(2.86) + 10} rotate={-1.5} seed="s08-scarcity-tag" />

        <StickerCutout position={{ x: 540, y: 810 }} width={220} height={220} delay={f(4.0) + 3} rotate={-1} seed="s08-brain">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.accent }}>
            <Brain size={110} strokeWidth={1.4} />
          </div>
        </StickerCutout>
        <SerifStamp text={"NOT A QUESTION\nFOR ENGINEERS ALONE"} position={{ x: 540, y: 1090 }} delay={f(4.0) + f(0.92)} fontSize={58} color={T.primary} burst />
      </Chapter>

      <KineticCaption lines={L.s08} startFrame={0} totalDuration={D.s08} wordTimings={seg08} {...captionProps} />
    </Sequence>

    {/* S09 — CLOSE: same real closing paragraph reused for both chapters
        (it contains both quotes already), circle repositioned each time. */}
    <Sequence from={START.s09} durationInFrames={D.s09}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <Audio src={vo("segment09")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.34} />
      <Sfx name="riser" at={2.24} />
      <Sfx name="whoosh-1" at={4.0} />
      <Sfx name="riser" at={5.67} />

      <Chapter from={0} durationInFrames={f(4.0)}>
        <CutoutPhoto src={img("hassabis-cutout.png")} position={{ x: 540, y: 400 }} width={320} delay={3} rotate={-1} seed="s09-hassabis" />
        <StickerCutout position={{ x: 540, y: 720 }} width={880} height={230} delay={f(1.4)} rotate={-1} seed="s09-shot">
          <Img src={img("article2-close.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 500, y: 624 }} width={520} height={62} delay={f(1.4) + 12} color={T.accent} seed="s09-circ" />
        <ScribbleSfx frame={f(1.4) + 12} />
        <SerifStamp text={"\"The future is\nnot yet written.\""} position={{ x: 540, y: 1080 }} delay={f(2.24)} fontSize={56} burst />
      </Chapter>

      <Chapter from={f(4.0)} durationInFrames={D.s09 - f(4.0)} exitFrames={4}>
        <StickerCutout position={{ x: 540, y: 480 }} width={880} height={230} delay={3} rotate={-1} seed="s09-shot2">
          <Img src={img("article2-close.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 550, y: 557 }} width={720} height={100} delay={f(1.67)} color={T.accent} seed="s09-circ2" />
        <ScribbleSfx frame={f(1.67)} />
        {/* Redone as a plain typographic quote card (2026-07-15 re-review:
            "remove these shitty hearts and the photo... make the text
            bigger written like a quote with double quotes with author mark
            below") — quotation marks + bigger serif text + a "— Demis
            Hassabis" attribution line, no photo/hearts/burst clutter. */}
        <SerifStamp text={"“A golden age of\nhuman flourishing.”"} position={{ x: 540, y: 880 }} delay={f(1.67)} fontSize={72} color={T.secondary} />
        <HighlightSwipe position={{ x: 540, y: 1060 }} width={720} height={64} delay={f(1.67) + 18} seed="s09-hl" />
        <Attribution text="— Demis Hassabis" position={{ x: 540, y: 1160 }} delay={f(2.1)} />
      </Chapter>

      <KineticCaption lines={L.s09} startFrame={0} totalDuration={D.s09} wordTimings={seg09} {...captionProps} />
    </Sequence>

    {/* S10 — OUTRO (shared brand outro — same pattern as every other video
        in this pipeline, not custom per-video copy). */}
    <Sequence from={START.s10} durationInFrames={D.s10}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="s10-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s10-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s10-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s10-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s10-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s10-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s10-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s10-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s10-circ" />
        <ScribbleSfx frame={f(4.2)} />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s10-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);
