/**
 * "Meta's AI Agent Reality Check." Reality-check angle on Zuckerberg's
 * July 2026 town hall admission that AI agent progress hasn't matched the
 * expectations behind 8,000 layoffs and up to $145B in 2026 AI capex.
 * Built per docs/PRODUCTION_WORKFLOW.md's stages: Brief -> Script -> Shot
 * Plan -> Generate -> Build.
 *
 * Facts verified against multiple real sources (Reuters-originated wire
 * story, via Yahoo Finance/TechTimes/Business Standard/The News/AI Weekly) -
 * the user's original source link (timesofindia.indiatimes.com) was blocked
 * to both WebFetch and browser navigation by safety restrictions, so this
 * confirms against the same syndicated Reuters original TOI republished.
 *
 * Shot Plan discipline: avatar only in 3 places - segment00 (hook),
 * segment03 (the admission/quote), segment06 (closing skeptical button).
 * Everything else is graphics/real-asset only.
 *
 * Image/screenshot sources (docs/ASSET_SOURCING.md):
 * - zuckerberg.jpg: Wikimedia Commons, "Mark Zuckerberg (2025).jpg", CC BY-SA 4.0,
 *   photo by Jeff Sainlar/Meta
 * - meta-hq.jpg: Wikimedia Commons, "Meta Platforms Headquarters Menlo Park
 *   California.jpg", CC0
 * - meta-logo-icon.svg / meta-logo-wordmark.svg: Wikimedia Commons,
 *   "Meta Platforms Inc. logo (cropped).svg" / "Meta Platforms Inc. logo.svg",
 *   public domain (simple shapes), trademark applies
 * - google-logo.svg: Wikimedia Commons, "Google \"G\" logo.svg", public domain
 * - microsoft-logo.svg: Wikimedia Commons, "Microsoft logo (2012).svg", public domain
 * - amazon-logo.svg: Wikimedia Commons, "Amazon 2024.svg", public domain
 * - openai-logo.svg: Wikimedia Commons, "OpenAI logo 2025 (symbol).svg", public domain
 * - article-preview.png: https://www.techtimes.com/articles/319637/20260703/
 *   meta-ai-agents-behind-schedule-zuckerberg-tells-staff-145b-bet-hasnt-delivered.htm,
 *   captured via scripts/capture-screenshot.mjs, 2026-07-05 (the Business Standard
 *   article covering the same wire story returned "Access Denied" to the headless
 *   capture script's fingerprint, so this real alternate source was used instead -
 *   same underlying Reuters story, verified facts match)
 * - meta-rename-article.png: https://www.euronews.com/next/2021/10/28/
 *   facebook-changes-its-name-to-meta-as-the-company-expands-into-the-metaverse,
 *   captured via scripts/capture-screenshot.mjs, 2026-07-05 (CNBC's original
 *   coverage of the same 2021 rename timed out under the capture script -
 *   this is a real alternate source covering the same real event)
 * - alexandr-wang.jpg: Wikimedia Commons, "Alexandr Wang, Chief A.I. Officer,
 *   Meta.jpg", CC BY-SA 4.0, Meta-supplied portrait
 * - daniel-gross.jpg: Wikimedia Commons (cropped), "TechCrunch Disrupt San
 *   Francisco 2018 - day 2 (43613758885).jpg", CC BY 2.0
 * - circuit-board-broll.mp4: reused from public/video/strix-story/ (generic
 *   tech-industry atmosphere, not project-specific, see docs/ASSET_SOURCING.md's
 *   B-roll section)
 */

import "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo } from "remotion";
import { AvatarSplitLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { CAPTION_POS } from "./components/layout";
import { KineticCaption } from "./components/kinetic-captions";
import { StampFlash } from "./components/editfx";
import { BrowserWindow, ScreenZoomPan } from "./components/chrome";
import { BarChart } from "./components/charts";
import { QuoteCard } from "./components/cinematic";
import { CommunityOutro } from "./components/community-outro";
import { PolaroidFrame, GalleryGrid, Timeline, LowerThird, SplitScreen } from "./components/gallery-media";
import { Counter } from "./components/modcontv2";
import { DEFAULT_MUSIC_TRACK } from "./components/music";
import { BRAND_ASSET_1 } from "./brands";
import seg00 from "../public/audio/meta-ai-story/segment00.json";
import seg01 from "../public/audio/meta-ai-story/segment01.json";
import seg02 from "../public/audio/meta-ai-story/segment02.json";
import seg03 from "../public/audio/meta-ai-story/segment03.json";
import seg04 from "../public/audio/meta-ai-story/segment04.json";
import seg05 from "../public/audio/meta-ai-story/segment05.json";
import seg06 from "../public/audio/meta-ai-story/segment06.json";
import seg07 from "../public/audio/meta-ai-story/segment07.json";

const T = BRAND_ASSET_1.theme;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/meta-ai-story/${segment}.wav`);
const avatarClip = (segment: string) => staticFile(`video/meta-ai-story-avatar/${segment}.mp4`);
const img = (name: string) => staticFile(`images/meta-ai-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

const Scrim = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
);

const D = {
  s00: 190, // HOOK - avatar full-bleed
  s01: 225, // THE CUT - real HQ photo + layoff stats
  s02: 245, // THE BET - real article screenshot, zoom into headline
  s03: 242, // THE ADMISSION - avatar split + real quote card
  s04: 200, // THE MISCALCULATION - timeline + leadership hires + stamp
  s05: 312, // THE BIGGER PICTURE - real big-tech logos + spend comparison
  s06: 205, // THE OUTLOOK - avatar split, skeptical button + article evidence
  s07: 320, // CTA - CommunityOutro
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor;
export const FPS = 30;

export const MetaAiStoryBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: T.bg }}>
    <Audio src={DEFAULT_MUSIC_TRACK} volume={MUSIC_VOLUME} />

    {/* Persistent brand watermark, top-left, whole video. */}
    <div style={{ position: "absolute", top: 36, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 56, objectFit: "contain" }} />
    </div>

    {/* SEG 00 — HOOK: avatar full-bleed, cold-open stat slam over it */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <AvatarFullBleed avatarSrc={avatarClip("segment00")} />
      <KineticCaption
        lines={["Meta laid off 8,000 people to build AI agents.", "The agents aren't ready.", "Zuckerberg just admitted it himself."]}
        startFrame={0}
        totalDuration={D.s00}
        wordTimings={seg00}
        position={CAPTION_POS}
        fontSize={38}
        maxWidth={940}
        theme={T}
      />
      {/* Rendered after the caption so its full-bleed occlusion actually
          covers it during the stamp's brief window - StampFlash's own
          doc: "occludes whatever else is on screen, captions included",
          which only holds if it's last in DOM stacking order. */}
      <StampFlash text="META LAYS OFF 8,000 EMPLOYEES" kicker="MAY 2025" mode="full" delay={0} durationInFrames={24} theme={T} />
    </Sequence>

    {/* SEG 01 — THE CUT: real HQ photo + real layoff numbers */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <PolaroidFrame src={img("meta-hq.jpg")} caption="1 Hacker Way, Menlo Park" rotation={-4} width={480} captionFontSize={24} position={{ x: 400, y: 620 }} delay={4} theme={T} />
      <Counter to={8000} label="Jobs Cut" position={{ x: 800, y: 460 }} fontSize={92} delay={f(1.0)} theme={T} />
      <Counter to={7000} label="Reassigned to AI Teams" position={{ x: 800, y: 780 }} fontSize={92} delay={f(1.4)} theme={T} />
      <LowerThird title="May 2025" subtitle="Meta announces workforce reorganization" position={{ x: 80, y: 1180 }} delay={f(0.3)} theme={T} />
      <KineticCaption
        lines={["In May 2025, Meta cut 8,000 jobs, 10% of the company,", "and moved 7,000 more onto AI teams."]}
        startFrame={0}
        totalDuration={D.s01}
        wordTimings={seg01}
        position={CAPTION_POS}
        fontSize={36}
        maxWidth={940}
        theme={T}
      />
    </Sequence>

    {/* SEG 02 — THE BET: real article screenshot, zoom into the headline */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      {/* Wide-short window (not the usual ~4:3 shape) so the zoomed
          keyframe can stay tight on the headline WITHOUT cropping off
          "$145B" - a taller/narrower crop here would either lose the
          right edge of the headline or force showing way more of the
          page than just the headline block. */}
      {/* Tall container (not the earlier wide-short crop) so the zoomed
          state can keep BOTH the "$145B" headline AND Zuckerberg's real
          photo in frame at once - he's the CEO, showing his real photo
          alongside the real headline is the point of this beat. */}
      <BrowserWindow url="techtimes.com" width={960} height={780} position={{ x: 540, y: 620 }} delay={0} theme={T}>
        <ScreenZoomPan
          src={img("article-preview.png")}
          naturalWidth={1400}
          naturalHeight={1080}
          containerWidth={960}
          containerHeight={740}
          keyframes={[
            { atSeconds: 0, rect: { x: 0, y: 0, width: 1400, height: 1080 } },
            { atSeconds: 3.6, rect: { x: 0, y: 0, width: 1250, height: 964 }, highlightRect: { x: 995, y: 140, width: 235, height: 48 } },
          ]}
          theme={T}
        />
      </BrowserWindow>
      <Scrim />
      <KineticCaption
        lines={["The justification: autonomous AI agents.", "The company's on track to spend up to $145 billion", "on AI infrastructure this year alone."]}
        startFrame={0}
        totalDuration={D.s02}
        wordTimings={seg02}
        position={CAPTION_POS}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 03 — THE ADMISSION: avatar split + the real verbatim quote */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment03")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <PolaroidFrame src={img("zuckerberg.jpg")} caption="Internal town hall, Jul 2026" captionFontSize={17} rotation={3} width={230} position={{ x: 175, y: 420 }} delay={4} theme={T} />
          <QuoteCard
            quote="The trajectory of the agentic development hasn't really accelerated the way we expected."
            attribution="Mark Zuckerberg"
            role="CEO, Meta Platforms"
            width={700}
            position={{ x: 650, y: 440 }}
            delay={f(3.7)}
            theme={T}
          />
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["Then, at an internal town hall, he told his own staff the truth.", "\"The trajectory of the agentic development hasn't really", "accelerated the way we expected.\""]}
        startFrame={0}
        totalDuration={D.s03}
        wordTimings={seg03}
        position={avatarSplitCaptionPos()}
        fontSize={32}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 04 — THE MISCALCULATION: real timeline, then the stamp */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/meta-ai-story/circuit-board-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.55)" }} />
      <Timeline
        header="The Timeline"
        milestones={[
          { date: "May 2025", label: "8,000 jobs cut" },
          { date: "Jul 2026", label: "Admits AI agents lag", emphasize: true },
          { date: "+3-6 mo", label: "Promised payoff" },
        ]}
        width={860}
        position={{ x: 540, y: 460 }}
        delay={f(0.2)}
        theme={T}
      />
      {/* Real hires behind the reshuffle the layoffs were supposed to fund -
          both real, verifiable AI leadership additions at Meta in 2025.
          (The 2021-vs-2026 article evidence now lives in SEG 06, at the
          "sound familiar?" beat it actually supports - this beat is just
          the timeline + who got hired off the back of it.) */}
      <PolaroidFrame src={img("alexandr-wang.jpg")} caption="Alexandr Wang, Chief AI Officer" captionFontSize={20} rotation={-3} width={320} position={{ x: 300, y: 1050 }} delay={f(1.6)} theme={T} />
      <PolaroidFrame src={img("daniel-gross.jpg")} caption="Daniel Gross, Superintelligence Labs" captionFontSize={20} rotation={3} width={320} position={{ x: 780, y: 1050 }} delay={f(1.8)} theme={T} />
      <KineticCaption
        lines={["Top executives, in his own words,", "miscalculated on the timing of the changes."]}
        startFrame={0}
        totalDuration={D.s04}
        wordTimings={seg04}
        position={CAPTION_POS}
        fontSize={36}
        maxWidth={940}
        theme={T}
      />
      {/* Rendered last so the full-bleed occlusion actually covers the
          caption during its window - see the same note on SEG 00. */}
      <StampFlash text="MISCALCULATED" kicker="IN HIS OWN WORDS" mode="full" delay={f(2.35)} durationInFrames={26} theme={T} />
    </Sequence>

    {/* SEG 05 — THE BIGGER PICTURE: real big-tech logos + spend comparison */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <GalleryGrid
        header="Big Tech's AI Bet"
        items={[
          { src: img("meta-logo-icon.svg") },
          { src: img("google-logo.svg") },
          { src: img("microsoft-logo.svg") },
          { src: img("amazon-logo.svg") },
          { src: img("openai-logo.svg") },
        ]}
        cols={5}
        cellSize={165}
        position={{ x: 540, y: 430 }}
        delay={0}
        theme={T}
      />
      {/* Single row (cols=5) instead of the default 4+1 wrap - keeps this
          compact so the bar chart below can actually be sized to fill the
          rest of the canvas instead of floating in mostly-empty space. */}
      <BarChart
        data={[
          { label: "Meta", value: 145, valueLabel: "$145B" },
          { label: "Industry", value: 700, valueLabel: "$700B" },
        ]}
        width={860}
        height={680}
        maxValue={700}
        position={{ x: 540, y: 1160 }}
        delay={f(1.2)}
        theme={T}
      />
      <KineticCaption
        lines={["Meta isn't alone. Big tech's combined AI bet this year:", "over $700 billion, all riding on agents that,", "by the CEO's own admission, aren't there yet."]}
        startFrame={0}
        totalDuration={D.s05}
        wordTimings={seg05}
        position={{ x: 540, y: 1740 }}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 06 — THE OUTLOOK: avatar split (not full-bleed) - the skeptical
        button needs something to point at in the top area, not just a
        talking head. This is also where the real "we've heard this
        before" evidence belongs: the 2021 Facebook->Meta/metaverse
        rebrand next to the 2026 AI agents article, right at the "sound
        familiar?" beat it's actually supporting - not back in SEG 04. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      {/* 50/50 split (not the usual 32/68) - the article evidence needs to
          actually be readable, not squeezed into a short strip above a
          full-height avatar. Stacked (column) instead of side by side for
          the same reason: each portrait screenshot gets the full width. */}
      <AvatarSplitLayout avatarSrc={avatarClip("segment06")} splitRatio={0.5} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <StampFlash text="3-6 MONTHS" kicker="THE NEW TIMELINE" mode="chip" delay={f(1.7)} durationInFrames={35} theme={T} />
          <SplitScreen
            leftSrc={img("meta-rename-article.png")}
            rightSrc={img("article-preview.png")}
            leftLabel="2021: THE METAVERSE"
            rightLabel="2026: AI AGENTS"
            direction="column"
            width={820}
            height={780}
            position={{ x: 540, y: 545 }}
            delay={f(3.2)}
            theme={T}
          />
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["Zuckerberg says real benefits are 3 to 6 months away.", "We've heard that timeline before."]}
        startFrame={0}
        totalDuration={D.s06}
        wordTimings={seg06}
        position={avatarSplitCaptionPos(0.5)}
        fontSize={36}
        maxWidth={940}
        theme={T}
      />
    </Sequence>

    {/* SEG 07 — CTA: CommunityOutro close, no avatar */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <CommunityOutro
        brandName={BRAND_ASSET_1.name}
        brandLogoSrc={staticFile("brands/brand-asset-1/logo-mark.png")}
        profilePhotoSrc={staticFile("brands/brand-asset-1/profile-photo.jpg")}
        headline="Beyond the headlines. Behind the impact."
        handle="@themissingcontext"
        communities={[
          { label: "WhatsApp", iconSrc: staticFile("images/social-icons/whatsapp-real.png"), background: "#25D366", textColor: "#04160c" },
          { label: "Discord", iconSrc: staticFile("images/social-icons/discord-real.png"), background: "#5865F2" },
          { label: "Telegram", iconSrc: staticFile("images/social-icons/telegram-real.png"), background: "#29A9EB" },
        ]}
        width={1020}
        position={{ x: 540, y: 980 }}
        delay={f(0.2)}
        theme={T}
      />
      <KineticCaption
        lines={["Want to know before the headlines catch up?", "Follow The Missing Context, and join our", "WhatsApp, Discord, and Telegram."]}
        startFrame={0}
        totalDuration={D.s07}
        wordTimings={seg07}
        position={{ x: 540, y: 1700 }}
        fontSize={32}
        maxWidth={980}
        theme={T}
      />
    </Sequence>
  </AbsoluteFill>
);
