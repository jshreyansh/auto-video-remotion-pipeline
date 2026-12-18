/**
 * OrbitShift AI Sales OS — landscape (1920x1080) product-demo explainer.
 * First landscape video in this repo (every other Composition is portrait
 * 1080x1920, per README's "Portrait always" rule — this one is a deliberate
 * exception, requested explicitly for a friend's assignment deliverable).
 * Faceless throughout (no HeyGen avatar). Visual treatment: LIGHT_SAAS_THEME
 * (src/components/light-saas.tsx) — clean white/lavender ground, OrbitShift's
 * own purple/orange brand colors, real product screenshots in soft-shadowed
 * cards. Built per docs/PRODUCTION_WORKFLOW.md's Shot Plan / Build stages,
 * following src/meesho-story-blueprint.tsx's structural conventions (Sequence
 * per beat, Chapter for sub-beats, D/START duration bookkeeping derived from
 * real Cartesia segment durations, KineticCaption + word-timing JSON per
 * segment) adapted to a 7-beat/26-segment structure instead of that file's.
 */
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Chapter } from "./components/paper";
import { ScreenZoomPan } from "./components/chrome";
import { ScreenshotCard, CalloutArrow, AccentUnderline, LIGHT_SAAS_THEME } from "./components/light-saas";
import { KineticCaption } from "./components/kinetic-captions";

import seg00 from "../public/audio/orbitshift-explainer/segment00.json";
import seg01 from "../public/audio/orbitshift-explainer/segment01.json";
import seg02 from "../public/audio/orbitshift-explainer/segment02.json";
import seg03 from "../public/audio/orbitshift-explainer/segment03.json";
import seg04 from "../public/audio/orbitshift-explainer/segment04.json";
import seg05 from "../public/audio/orbitshift-explainer/segment05.json";
import seg06 from "../public/audio/orbitshift-explainer/segment06.json";
import seg07 from "../public/audio/orbitshift-explainer/segment07.json";
import seg08 from "../public/audio/orbitshift-explainer/segment08.json";
import seg09 from "../public/audio/orbitshift-explainer/segment09.json";
import seg10 from "../public/audio/orbitshift-explainer/segment10.json";
import seg11 from "../public/audio/orbitshift-explainer/segment11.json";
import seg12 from "../public/audio/orbitshift-explainer/segment12.json";
import seg13 from "../public/audio/orbitshift-explainer/segment13.json";
import seg14 from "../public/audio/orbitshift-explainer/segment14.json";
import seg15 from "../public/audio/orbitshift-explainer/segment15.json";
import seg16 from "../public/audio/orbitshift-explainer/segment16.json";
import seg17 from "../public/audio/orbitshift-explainer/segment17.json";
import seg18 from "../public/audio/orbitshift-explainer/segment18.json";
import seg19 from "../public/audio/orbitshift-explainer/segment19.json";
import seg20 from "../public/audio/orbitshift-explainer/segment20.json";
import seg21 from "../public/audio/orbitshift-explainer/segment21.json";
import seg22 from "../public/audio/orbitshift-explainer/segment22.json";
import seg23 from "../public/audio/orbitshift-explainer/segment23.json";
import seg24 from "../public/audio/orbitshift-explainer/segment24.json";
import seg25 from "../public/audio/orbitshift-explainer/segment25.json";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
const T = LIGHT_SAAS_THEME;
const f = (s: number) => Math.round(s * FPS);
const voSrc = (n: string) => staticFile(`audio/orbitshift-explainer/${n}.wav`);
const img = (n: string) => staticFile(`video/orbitshift-explainer/${n}`);
const VO_VOLUME = 1;

// ─── Beat/segment duration bookkeeping (real Cartesia durations + pad) ──
// Each dNN below is the measured segment*.wav duration (from
// generate-voiceover.sh's printed "Segment durations" block) — never a
// guess. Per-BEAT pad frames (added once at the end of each beat, not per
// segment) give a visual its full designed hold before the next beat cuts
// in, per PRODUCTION_WORKFLOW's "never leave narration with no visual
// runway" / chapter-hold guidance.
const d = {
  s00: f(2.972146), s01: f(7.000833), s02: f(6.501625),
  s03: f(3.610708), s04: f(4.156354), s05: f(6.977604),
  s06: f(4.121563), s07: f(4.841396), s08: f(8.811979), s09: f(5.642438), s10: f(6.153313), s11: f(4.202792), s12: f(3.355292),
  s13: f(2.774792), s14: f(5.619229), s15: f(4.260875),
  s16: f(3.750063), s17: f(5.642438), s18: f(13.258604), s19: f(3.401750),
  s20: f(3.947375), s21: f(7.256250), s22: f(5.642479),
  s23: f(5.804979), s24: f(4.202813), s25: f(2.902521),
} as const;
type SegKey = keyof typeof d;

const BEAT_PAD = { hook: f(0.4), reframe: f(0.6), flow: f(1.2), overview: f(0.6), stakeholders: f(1.0), outreach: f(0.6), close: f(1.2) };

const BEAT_1 = d.s00 + d.s01 + d.s02 + BEAT_PAD.hook;
const BEAT_2 = d.s03 + d.s04 + d.s05 + BEAT_PAD.reframe;
const BEAT_3 = d.s06 + d.s07 + d.s08 + d.s09 + d.s10 + d.s11 + d.s12 + BEAT_PAD.flow;
const BEAT_4 = d.s13 + d.s14 + d.s15 + BEAT_PAD.overview;
const BEAT_5 = d.s16 + d.s17 + d.s18 + d.s19 + BEAT_PAD.stakeholders;
const BEAT_6 = d.s20 + d.s21 + d.s22 + BEAT_PAD.outreach;
const BEAT_7 = d.s23 + d.s24 + d.s25 + BEAT_PAD.close;

const BEAT_START = {
  hook: 0,
  reframe: BEAT_1,
  flow: BEAT_1 + BEAT_2,
  overview: BEAT_1 + BEAT_2 + BEAT_3,
  stakeholders: BEAT_1 + BEAT_2 + BEAT_3 + BEAT_4,
  outreach: BEAT_1 + BEAT_2 + BEAT_3 + BEAT_4 + BEAT_5,
  close: BEAT_1 + BEAT_2 + BEAT_3 + BEAT_4 + BEAT_5 + BEAT_6,
};

export const DURATION = BEAT_1 + BEAT_2 + BEAT_3 + BEAT_4 + BEAT_5 + BEAT_6 + BEAT_7;

// ─── Caption lines — exact spoken text per segment, word-count-matched ──
// to each segment's own word-timing JSON (verified via
// scripts/check-caption-word-counts.py in Verify).
const L: Record<SegKey, string[]> = {
  s00: ["Enterprise sales teams don't lose deals because they lack data."],
  s01: ["They lose them because the data they have is scattered, across emails, meetings, CRM records, documents, and outside research."],
  s02: ["And the more complex the deal gets, the more time a rep spends just finding context, instead of building the relationship."],
  s03: ["So instead of another pipeline dashboard, we designed something different."],
  s04: ["OrbitShift, an AI-native Account Workspace, not another CRM."],
  s05: ["One place where company intelligence, stakeholders, conversations, risks, and next actions come together, and keep updating themselves."],
  s06: ["Here's the entire journey, from a name you've never heard of, to closed-won."],
  s07: ["It starts the moment a rep spots an account with zero context, just a name, or a URL."],
  s08: ["Paste the domain, and AI researches over 40 sources in seconds, an ICP score, buying signals, the buying committee, all mapped out automatically."],
  s09: ["If the fit is there, outreach goes out, signal-anchored, not generic, and the rep still approves every send."],
  s10: ["From there, it's discovery calls, multi-threading the committee, a proposal built from real account memory and an ROI model."],
  // s11/s12 boundary: the one-take Cartesia generation attributed "one."
  // (from "...on day one.") to segment12's audio, not segment11's — a real
  // slicing quirk caught by manually diffing every segment's word count
  // against its script line (the repo's own automated
  // check-caption-word-counts.py didn't catch this one: it scans for a
  // literal `lines={L.sNN}` JSX call shape, which this file's `VO` helper
  // abstracts away, so it silently checked 0 files instead of flagging
  // this). Captions must match what was actually SPOKEN, not the original
  // script text, so the word "one." moved to s12's caption to match.
  s11: ["Through negotiation, to a closed-won handoff pack that's ready for customer success on day"],
  s12: ["one. One workspace. The whole deal, start to finish."],
  s13: ["Open any account, and this is what a rep sees."],
  s14: ["A live deal-health score. A 91% ICP match, with the actual reason it matters spelled out."],
  s15: ["And AI-ranked next best actions, not a to-do list, a prioritized one."],
  s16: ["Enterprise deals aren't won with one buyer, they're won with a committee."],
  s17: ["OrbitShift maps all 7 people in it, who's the economic buyer, who's a blocker, who's actually influential."],
  s18: ["Click into any one of them, and the AI tells you what actually matters. Like this: newly appointed, mandated to deliver a consolidation win, pragmatic and ROI-first. He owns the budget and the narrative."],
  s19: ["That's not a CRM field. That's a real read on a real person."],
  s20: ["And when it's time to actually reach out, the workspace already knows what to say."],
  s21: ["This email isn't generic, it's built from a real trigger, a real quote from an earnings call, and a case study that actually applies."],
  s22: ["The rep still reviews and edits before anything goes out. AI drafts. The human stays in control."],
  s23: ["Company intelligence. Stakeholders. Signals. Next actions."],
  s24: ["All in one place, always in sync, from the first search to closed-won."],
  s25: ["OrbitShift. AI Sales OS."],
};

const WORD_TIMINGS: Record<SegKey, unknown> = {
  s00: seg00, s01: seg01, s02: seg02, s03: seg03, s04: seg04, s05: seg05,
  s06: seg06, s07: seg07, s08: seg08, s09: seg09, s10: seg10, s11: seg11, s12: seg12,
  s13: seg13, s14: seg14, s15: seg15,
  s16: seg16, s17: seg17, s18: seg18, s19: seg19,
  s20: seg20, s21: seg21, s22: seg22,
  s23: seg23, s24: seg24, s25: seg25,
};

// Caption baseline + shared screenshot-card vertical layout. Caught on
// render (beat 4, overview beat): the first version of every screenshot
// card ran tall enough that its bottom edge sat UNDER the caption zone,
// so a 2-3 line caption rendered directly on top of the card's own real
// content — illegible, looked broken. Fix: every screenshot-bearing beat
// now shares one card center (SCREEN_CARD_CENTER_Y) and one total visual
// height (SCREEN_CARD_TOTAL_H, content height + titlebar if any) chosen
// so every card's bottom edge (SCREEN_CARD_CENTER_Y + SCREEN_CARD_TOTAL_H/2)
// clears the caption zone with real margin, instead of each beat picking
// its own size independently and only discovering a collision per-beat.
const captionProps = { position: { x: WIDTH / 2, y: HEIGHT - 90 }, fontSize: 40, maxWidth: 1500, theme: T };
const SCREEN_CARD_CENTER_Y = 480;
const SCREEN_CARD_TOTAL_H = 850;

// ─── VO — bounded voiceover + caption for exactly ONE segment ──────────
// The single fix this file exists to get right: EVERY audio/caption pair
// must be wrapped in a Sequence with an explicit durationInFrames equal to
// that segment's own duration. A Sequence with no durationInFrames extends
// to fill its PARENT's remaining length by default — omitting it (an easy
// mistake to make once per segment, caught during Verify on this exact
// file: the first segment's caption in every beat was still rendering,
// stacked on top of later segments' captions, because it had no bound).
// Centralizing the wiring here means every segment gets this right by
// construction instead of by remembering to add durationInFrames 26 times.
const VO: React.FC<{ seg: SegKey; from: number }> = ({ seg, from }) => (
  <Sequence from={from} durationInFrames={d[seg]}>
    <Audio src={voSrc(`segment${seg.slice(1)}`)} volume={VO_VOLUME} />
    <KineticCaption lines={L[seg]} startFrame={0} totalDuration={d[seg]} wordTimings={WORD_TIMINGS[seg] as never} {...captionProps} />
  </Sequence>
);

// ─── Small local visual helpers ──────────────────────────────────────────

const springIn = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 140, mass: 0.9 } });

const Logo: React.FC<{ position: { x: number; y: number }; width: number; delay?: number }> = ({ position, width, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        opacity: Math.min(p * 2, 1),
      }}
    >
      <Img src={img("logo.png")} style={{ width: "100%", height: "auto", display: "block" }} />
    </div>
  );
};

// A scattered "data source" icon — flat colored rounded-square with a
// glyph, used only in the hook beat to represent "email / calendar / CRM /
// doc / search" as literal shapes (no icon-library dependency, keeps this
// file self-contained). Pulses in on its own delay so each one lands on
// its named word in the narration.
const SourceIcon: React.FC<{ position: { x: number; y: number }; glyph: string; color: string; delay: number }> = ({
  position,
  glyph,
  color,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: 108,
        height: 108,
        borderRadius: 26,
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.4, 1])}) rotate(${interpolate(p, [0, 1], [-8, 0])}deg)`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 16px 32px rgba(79,67,180,0.22)",
      }}
    >
      <span style={{ fontFamily: T.font, fontWeight: 800, fontSize: 44, color: "#ffffff" }}>{glyph}</span>
    </div>
  );
};

// ─── Root component ──────────────────────────────────────────────────────

export const OrbitshiftExplainerBlueprint: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: T.bg, fontFamily: T.font }}>
      {/* ═══ BEAT 1 — HOOK (s00-s02) ═══════════════════════════════════ */}
      <Sequence from={BEAT_START.hook} durationInFrames={BEAT_1}>
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: WIDTH / 2,
              top: 300,
              transform: "translateX(-50%)",
              textAlign: "center",
              fontFamily: T.font,
              fontWeight: 800,
              fontSize: 56,
              lineHeight: 1.3,
              color: T.text,
              width: 1500,
            }}
          >
            Enterprise sales teams don&apos;t lose deals
            <br />
            because they lack data.
          </div>
          {/* Five scattered source icons pop in staggered, timed roughly
              to segment01's list of named sources — direct spoken-word
              visual coverage per PRODUCTION_WORKFLOW's opening-beat rule. */}
          {/* Single clean row, evenly spaced (220px gaps) around center —
              the original version scattered these at varying x/y offsets
              per icon, which read as messy/misaligned rather than
              intentional (user feedback, 2026-07-24). */}
          <SourceIcon position={{ x: 520, y: 700 }} glyph="✉" color={T.primary} delay={d.s00 + f(0.1)} />
          <SourceIcon position={{ x: 740, y: 700 }} glyph="📅" color={T.secondary} delay={d.s00 + f(0.7)} />
          <SourceIcon position={{ x: 960, y: 700 }} glyph="🗂" color={T.accent} delay={d.s00 + f(1.4)} />
          <SourceIcon position={{ x: 1180, y: 700 }} glyph="📄" color={T.primary} delay={d.s00 + f(2.1)} />
          <SourceIcon position={{ x: 1400, y: 700 }} glyph="🔍" color={T.secondary} delay={d.s00 + f(2.9)} />
        </AbsoluteFill>
        <VO seg="s00" from={0} />
        <VO seg="s01" from={d.s00} />
        <VO seg="s02" from={d.s00 + d.s01} />
      </Sequence>

      {/* ═══ BEAT 2 — REFRAME + BRAND (s03-s05) ════════════════════════ */}
      <Sequence from={BEAT_START.reframe} durationInFrames={BEAT_2}>
        <Chapter from={0} durationInFrames={d.s03}>
          <div
            style={{
              position: "absolute",
              left: WIDTH / 2,
              top: HEIGHT / 2,
              transform: "translate(-50%,-50%)",
              textAlign: "center",
              fontFamily: T.font,
              fontWeight: 700,
              fontSize: 48,
              color: T.muted,
              width: 1400,
            }}
          >
            So instead of another pipeline dashboard...
          </div>
        </Chapter>
        <Chapter from={d.s03} durationInFrames={d.s04 + d.s05}>
          <Logo position={{ x: WIDTH / 2, y: 400 }} width={620} delay={0} />
          <div
            style={{
              position: "absolute",
              left: WIDTH / 2,
              top: 560,
              transform: "translateX(-50%)",
              textAlign: "center",
              fontFamily: T.font,
              fontWeight: 800,
              fontSize: 40,
              color: T.text,
              width: 1300,
            }}
          >
            An AI-native Account Workspace, not another CRM.
          </div>
          <AccentUnderline position={{ x: WIDTH / 2 - 66, y: 605 }} width={520} delay={f(0.3)} />
        </Chapter>
        <VO seg="s03" from={0} />
        <VO seg="s04" from={d.s03} />
        <VO seg="s05" from={d.s03 + d.s04} />
      </Sequence>

      {/* ═══ BEAT 3 — FLOW OVERVIEW (s06-s12) ══════════════════════════ */}
      <Sequence from={BEAT_START.flow} durationInFrames={BEAT_3}>
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: 130,
            transform: "translateX(-50%)",
            fontFamily: T.font,
            fontWeight: 800,
            fontSize: 34,
            color: T.text,
            textAlign: "center",
          }}
        >
          From zero context to closed-won — one workspace, start to finish.
        </div>

        {/* One continuous left-to-right pan across the real User Flow
            diagram, timed to the narration's own left-to-right order
            (Orient -> Outreach -> Progress -> Close). Aspect kept fixed
            (1680x571, matching the crop's own 1500x510 ratio) across every
            keyframe so the pan never distorts. Crop height (510, not the
            full 695px source) intentionally stops just below the "No"
            branch boxes (Nurture list / AI follow-up / Closed Lost) —
            includes them fully rather than slicing through them (an
            earlier, shorter crop cut them off right at the card edge,
            caught on render) — and excludes the legend/footer text below,
            which isn't needed for this beat's narration. */}
        <ScreenshotCard position={{ x: WIDTH / 2, y: 550 }} width={1720} height={591}>
          <ScreenZoomPan
            src={img("user-flow-sized.png")}
            naturalWidth={2600}
            naturalHeight={695}
            containerWidth={1680}
            containerHeight={571}
            fps={FPS}
            theme={T}
            keyframes={[
              { atSeconds: 0, rect: { x: 0, y: 0, width: 1500, height: 510 } },
              { atSeconds: (d.s06 + d.s07) / FPS + 1, rect: { x: 700, y: 0, width: 1500, height: 510 }, transitionFrames: f(2) },
              { atSeconds: (d.s06 + d.s07 + d.s08 + d.s09 + d.s10) / FPS + 0.5, rect: { x: 1100, y: 0, width: 1500, height: 510 }, transitionFrames: f(2) },
            ]}
          />
        </ScreenshotCard>

        <VO seg="s06" from={0} />
        <VO seg="s07" from={d.s06} />
        <VO seg="s08" from={d.s06 + d.s07} />
        <VO seg="s09" from={d.s06 + d.s07 + d.s08} />
        <VO seg="s10" from={d.s06 + d.s07 + d.s08 + d.s09} />
        <VO seg="s11" from={d.s06 + d.s07 + d.s08 + d.s09 + d.s10} />
        <VO seg="s12" from={d.s06 + d.s07 + d.s08 + d.s09 + d.s10 + d.s11} />
      </Sequence>

      {/* ═══ BEAT 4 — OVERVIEW DASHBOARD (s13-s15) ═════════════════════ */}
      <Sequence from={BEAT_START.overview} durationInFrames={BEAT_4}>
        <ScreenshotCard position={{ x: WIDTH / 2, y: SCREEN_CARD_CENTER_Y }} width={870} height={SCREEN_CARD_TOTAL_H - 44} titleBarLabel="Razorpay — Account Overview">
          <ScreenZoomPan
            src={img("overview-sized.png")}
            naturalWidth={2200}
            naturalHeight={2038}
            containerWidth={870}
            containerHeight={SCREEN_CARD_TOTAL_H - 44}
            fps={FPS}
            theme={T}
            keyframes={[
              // Full image, no crop — its aspect (2200/2038=1.0794) already
              // matches the container's (870/806=1.0794), by construction
              // (container was sized from this image's own aspect). The
              // previous rect (x:155, width:1887) had a DIFFERENT aspect
              // (0.926) than the container, which doesn't just crop off
              // an even margin — it made the browser scale to fit width
              // and let the mismatched height silently clip out through
              // `overflow:hidden`, chopping off the sidebar's left edge
              // (user feedback, 2026-07-24: "the screen is getting cut in
              // the start from the left side"). Always keep a keyframe's
              // rect aspect equal to the container's, per ScreenZoomPan's
              // own dev-time warning for exactly this mismatch.
              { atSeconds: 0, rect: { x: 0, y: 0, width: 2200, height: 2038 } },
              { atSeconds: d.s13 / FPS + 0.3, rect: { x: 1080, y: 100, width: 1020, height: 945 }, transitionFrames: f(1.4) },
              { atSeconds: (d.s13 + d.s14) / FPS + 0.3, rect: { x: 1080, y: 930, width: 1020, height: 945 }, transitionFrames: f(1.4) },
            ]}
          />
        </ScreenshotCard>

        <VO seg="s13" from={0} />
        <VO seg="s14" from={d.s13} />
        <VO seg="s15" from={d.s13 + d.s14} />
      </Sequence>

      {/* ═══ BEAT 5 — STAKEHOLDERS (s16-s19) ═══════════════════════════ */}
      <Sequence from={BEAT_START.stakeholders} durationInFrames={BEAT_5}>
        {/* Sub-beat A: org chart, wide -> zoom to Santosh Kumar's node
            (s16+s17, the "maps all 7 people... economic buyer" lines) */}
        <Chapter from={0} durationInFrames={d.s16 + d.s17}>
          <ScreenshotCard position={{ x: WIDTH / 2, y: SCREEN_CARD_CENTER_Y }} width={1344} height={SCREEN_CARD_TOTAL_H - 44} titleBarLabel="Razorpay — Stakeholders">
            <ScreenZoomPan
              src={img("stakeholders-map-sized.png")}
              naturalWidth={2200}
              naturalHeight={1320}
              containerWidth={1344}
              containerHeight={SCREEN_CARD_TOTAL_H - 44}
              fps={FPS}
              theme={T}
              keyframes={[
                { atSeconds: 0, rect: { x: 0, y: 0, width: 2200, height: 1320 } },
                { atSeconds: d.s16 / FPS + 0.4, rect: { x: 350, y: 400, width: 1400, height: 840 }, transitionFrames: f(1.2) },
                { atSeconds: (d.s16 + d.s17) / FPS - 0.6, rect: { x: 560, y: 720, width: 500, height: 300 }, transitionFrames: f(1) },
              ]}
            />
          </ScreenshotCard>
        </Chapter>

        {/* Sub-beat B: the flyout detail panel, static (already a focused
            close-up), with a CalloutArrow at the AI Personality Read
            paragraph — the "click into any one of them" + "that's a real
            read on a real person" pair (s18+s19). */}
        <Chapter from={d.s16 + d.s17} durationInFrames={d.s18 + d.s19}>
          <ScreenshotCard position={{ x: WIDTH / 2 - 260, y: SCREEN_CARD_CENTER_Y }} width={557} height={SCREEN_CARD_TOTAL_H}>
            <Img src={img("stakeholder-flyout-crop.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
          </ScreenshotCard>
          <CalloutArrow from={{ x: 1420, y: 180 }} to={{ x: 570, y: 460 }} label="AI Personality Read" delay={f(0.6)} curve={-50} />
        </Chapter>

        <VO seg="s16" from={0} />
        <VO seg="s17" from={d.s16} />
        <VO seg="s18" from={d.s16 + d.s17} />
        <VO seg="s19" from={d.s16 + d.s17 + d.s18} />
      </Sequence>

      {/* ═══ BEAT 6 — OUTREACH (s20-s22) ════════════════════════════════ */}
      <Sequence from={BEAT_START.outreach} durationInFrames={BEAT_6}>
        <ScreenshotCard position={{ x: WIDTH / 2, y: SCREEN_CARD_CENTER_Y }} width={1351} height={SCREEN_CARD_TOTAL_H - 44} titleBarLabel="Razorpay — AI Outreach Studio">
          <ScreenZoomPan
            src={img("outreach-sized.png")}
            naturalWidth={2200}
            naturalHeight={1312}
            containerWidth={1351}
            containerHeight={SCREEN_CARD_TOTAL_H - 44}
            fps={FPS}
            theme={T}
            keyframes={[
              { atSeconds: 0, rect: { x: 0, y: 0, width: 2200, height: 1312 } },
              { atSeconds: d.s20 / FPS + 0.3, rect: { x: 700, y: 300, width: 1000, height: 596 }, transitionFrames: f(1.3) },
            ]}
          />
        </ScreenshotCard>
        <Sequence from={d.s20 + f(0.5)} durationInFrames={d.s21 + d.s22 - f(0.5)}>
          <CalloutArrow from={{ x: 1620, y: 160 }} to={{ x: 1420, y: 350 }} label="Real trigger + real case study" delay={0} curve={-40} />
        </Sequence>

        <VO seg="s20" from={0} />
        <VO seg="s21" from={d.s20} />
        <VO seg="s22" from={d.s20 + d.s21} />
      </Sequence>

      {/* ═══ BEAT 7 — CLOSE (s23-s25) ═══════════════════════════════════ */}
      <Sequence from={BEAT_START.close} durationInFrames={BEAT_7}>
        <Chapter from={0} durationInFrames={d.s23 + d.s24}>
          <div
            style={{
              position: "absolute",
              left: WIDTH / 2,
              top: HEIGHT / 2,
              transform: "translate(-50%,-50%)",
              textAlign: "center",
              fontFamily: T.font,
              fontWeight: 700,
              fontSize: 42,
              color: T.muted,
              width: 1400,
              lineHeight: 1.5,
            }}
          >
            Company intelligence · Stakeholders · Signals · Next actions
            <br />
            all in one place, always in sync.
          </div>
        </Chapter>
        {/* Plain Sequence, not Chapter — this is the video's final beat, so
            there's no next beat to crossfade toward. Chapter's own exit-fade
            math is `interpolate(frame, [durationInFrames-exitFrames,
            durationInFrames], ...)`, which requires a strictly increasing
            range; exitFrames={0} collapses that to a zero-width range and
            throws at render time (caught here — Chapter is fine with its
            normal default elsewhere, this was the one call site with no
            legitimate exit transition to animate). */}
        <Sequence from={d.s23 + d.s24} durationInFrames={d.s25 + BEAT_PAD.close}>
          <Logo position={{ x: WIDTH / 2, y: HEIGHT / 2 }} width={720} delay={0} />
        </Sequence>

        <VO seg="s23" from={0} />
        <VO seg="s24" from={d.s23} />
        <VO seg="s25" from={d.s23 + d.s24} />
      </Sequence>
    </AbsoluteFill>
  );
};
