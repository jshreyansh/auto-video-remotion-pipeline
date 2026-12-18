import React from "react";
import { registerRoot, Composition } from "remotion";
import { HeadlineSlide, HeadlineSlideProps } from "./HeadlineSlide";
import { ListSlide, ListSlideProps } from "./ListSlide";
import { StatSlide, StatSlideProps } from "./StatSlide";
import { ComparisonSlide, ComparisonSlideProps } from "./ComparisonSlide";
import { VisualHeadlineSlide, VisualHeadlineSlideProps } from "./VisualHeadlineSlide";
import { BigStatSlide, BigStatSlideProps } from "./BigStatSlide";
import { CoverSlide as SocialShareCoverSlide, CoverSlideProps as SocialShareCoverSlideProps } from "./social-share/CoverSlide";
import { RepoListSlide as SocialShareRepoListSlide, RepoListSlideProps as SocialShareRepoListSlideProps } from "./social-share/RepoListSlide";
import { CloseSlide as SocialShareCloseSlide, CloseSlideProps as SocialShareCloseSlideProps } from "./social-share/CloseSlide";
import { ArcSlide, ArcSlideProps } from "./ArcSlide";
import { RankingSlide, RankingSlideProps } from "./RankingSlide";
import { TimelineSlide, TimelineSlideProps } from "./TimelineSlide";
import { ProgressSlide, ProgressSlideProps } from "./ProgressSlide";

// Generic, reusable composition registry — one entry per archetype, not
// per post. A day's deck is rendered by calling `remotion still` against
// these IDs with that day's content passed via --props (every field
// explicit — see CLAUDE.md's defaultProps-merge gotcha), never by editing
// this file. See CLAUDE.md for the full archetype table and settle-frame
// notes (StatSlide needs a later settle frame than the others because of
// its IconGrid's per-cell stagger).

const FPS = 30;
const WIDTH = 1080;
const HEIGHT = 1350;
const SETTLE_FRAME = 90;
const DURATION = SETTLE_FRAME + 1;
const STAT_SETTLE_FRAME = 130;
const STAT_DURATION = STAT_SETTLE_FRAME + 1;

const headlineDefaults: HeadlineSlideProps = {
  headline: "Example headline",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const listDefaults: ListSlideProps = {
  headline: "Example list headline",
  items: [{ text: "First point" }, { text: "Second point" }],
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const statDefaults: StatSlideProps = {
  value: 1,
  total: 10,
  label: "EXAMPLE STAT",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const comparisonDefaults: ComparisonSlideProps = {
  headline: "Example comparison headline",
  rowLabel: "Example row",
  baselineValue: 1,
  baselineLabel: "BEFORE",
  aiValue: 10,
  aiLabel: "AFTER",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const visualHeadlineDefaults: VisualHeadlineSlideProps = {
  headline: "Example headline with a visual",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
  visual: { kind: "phone" },
};

const bigStatDefaults: BigStatSlideProps = {
  value: 480,
  label: "EXAMPLE UNIT",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

// "social-carousel-huge-content-share-v1" (2026-08-01) — second template
// family, see src/carousel/social-share/theme.ts's file comment for why
// this exists alongside the Vox archetypes above. Dense reference/listicle
// decks (repo lists, tool roundups) use these three instead.
const socialShareCoverDefaults: SocialShareCoverSlideProps = {
  eyebrow: "A gift for power users",
  headlineLead: "Example",
  headlineAccent: "Headline",
  subtitle: "Example subtitle text.",
  categories: [{ label: "Example", count: 1, color: "#5b8def" }],
  slideIndex: 1,
  totalSlides: 1,
};

const socialShareRepoListDefaults: SocialShareRepoListSlideProps = {
  headline: "Example",
  sectionIndex: "01",
  color: "#5b8def",
  items: [{ name: "example-repo", descRest: "Example description.", badge: "1k★" }],
  slideIndex: 1,
  totalSlides: 1,
};

const socialShareCloseDefaults: SocialShareCloseSlideProps = {
  eyebrow: "Want more?",
  headline: "Example headline",
  commentWord: "WORD",
  subtitle: "Example subtitle text.",
  categories: [{ label: "Example", count: 1, color: "#5b8def" }],
  slideIndex: 1,
  totalSlides: 1,
};

// Four archetypes added 2026-08-07 — component-registry reuse pass, see
// docs/CAROUSEL_PIPELINE.md's "New archetypes from the video component
// registry" entry. All wrap paper.tsx primitives that already existed
// (2026-07-25 component-library extension) but were never given a real
// carousel archetype/composition id to be reachable from a plan.json.
const arcDefaults: ArcSlideProps = {
  headline: "Example arc headline",
  segments: [
    { value: 60, color: "#c1440e", label: "Example A" },
    { value: 40, color: "#2f5d8a", label: "Example B" },
  ],
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const rankingDefaults: RankingSlideProps = {
  headline: "Example ranking headline",
  rows: [
    { label: "First", value: 10 },
    { label: "Second", value: 7 },
    { label: "Third", value: 4 },
  ],
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const timelineDefaults: TimelineSlideProps = {
  headline: "Example timeline headline",
  events: [
    { date: "2020", label: "First event" },
    { date: "2023", label: "Second event" },
    { date: "2026", label: "Third event" },
  ],
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

const progressDefaults: ProgressSlideProps = {
  headline: "Example progress headline",
  totalUnits: 30,
  unitLabel: "DAYS",
  eyebrow: "TOPIC",
  slideIndex: 1,
  totalSlides: 1,
};

export const Root: React.FC = () => (
  <>
    <Composition id="HeadlineSlide" component={HeadlineSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={headlineDefaults} />
    <Composition id="ListSlide" component={ListSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={listDefaults} />
    <Composition id="StatSlide" component={StatSlide} durationInFrames={STAT_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={statDefaults} />
    <Composition id="ComparisonSlide" component={ComparisonSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={comparisonDefaults} />
    <Composition id="VisualHeadlineSlide" component={VisualHeadlineSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={visualHeadlineDefaults} />
    <Composition id="BigStatSlide" component={BigStatSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={bigStatDefaults} />
    <Composition id="SocialShareCover" component={SocialShareCoverSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={socialShareCoverDefaults} />
    <Composition id="SocialShareRepoList" component={SocialShareRepoListSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={socialShareRepoListDefaults} />
    <Composition id="SocialShareClose" component={SocialShareCloseSlide} durationInFrames={DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={socialShareCloseDefaults} />
    <Composition id="ArcSlide" component={ArcSlide} durationInFrames={STAT_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={arcDefaults} />
    <Composition id="RankingSlide" component={RankingSlide} durationInFrames={STAT_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={rankingDefaults} />
    <Composition id="TimelineSlide" component={TimelineSlide} durationInFrames={STAT_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={timelineDefaults} />
    <Composition id="ProgressSlide" component={ProgressSlide} durationInFrames={STAT_DURATION} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={progressDefaults} />
  </>
);

registerRoot(Root);
