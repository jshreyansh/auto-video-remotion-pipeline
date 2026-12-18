import React from "react";
import { staticFile, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { StickerCutout, CutoutPhoto, LogoMark, ScribbleCircle, HighlightSwipe, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, HEIGHT, estimateLines } from "./CarouselFrame";
import { PhoneMockup } from "./PhoneMockup";

// A logo badge pinned onto a person photo sits on an unpredictable
// background (a dark coat, a light shirt, skin tone...) — a bare LogoMark
// (by design, no card — see paper.tsx's own comment on why logos/photos
// don't get a card when placed on the clean paper background) can go
// nearly invisible there (caught: a black Apple mark disappearing against
// Tim Cook's navy jacket). A small white sticker-chip backing, consistent
// with the rest of the paper aesthetic (TornLabel, StickerCutout all use
// a white/cream backing + drop shadow), guarantees contrast regardless of
// what's behind it. Only used for badges placed ON a photo — logos placed
// directly on the clean paper background (the "logos" visual kind below)
// keep the bare, no-card LogoMark as the library intends.
const LogoBadge: React.FC<{
  src: string;
  position: { x: number; y: number };
  logoWidth: number;
  logoHeight: number;
  delay?: number;
}> = ({ src, position, logoWidth, logoHeight, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  const badgeSize = Math.max(logoWidth, logoHeight) * 1.7;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width: badgeSize,
          height: badgeSize,
          borderRadius: "50%",
          background: PAPER_THEME.surface,
          transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
          opacity: Math.min(p * 2, 1),
          boxShadow: "0 3px 9px rgba(38,35,32,0.3)",
        }}
      />
      <LogoMark src={src} position={position} width={logoWidth} height={logoHeight} delay={delay} />
    </>
  );
};

// A logo placed on the clean paper background (no person involved) still
// needs to read as a PLACED collage piece, not a bare mark floating in
// empty space. Caught 2026-07-20: a single 80x80 logo passed by an
// unattended run rendered as a tiny icon adrift in a 260px-tall band —
// technically correct (a real logo, not fabricated) but visually so
// sparse it barely registered ("so plain, no visuals"). LogoCard gives
// every standalone logo a generously-sized white sticker card with a
// floor size independent of whatever width/height the caller passed, so
// a small requested logo can't render as a near-invisible speck.
const LOGO_CARD_MIN = 220;
const LogoCard: React.FC<{
  src: string;
  position: { x: number; y: number };
  logoWidth: number;
  logoHeight: number;
  delay?: number;
  rotate?: number;
  /** floor size for the card, shrinks as entity count grows so 4+ logos don't collide (default: single/pair count) */
  minSize?: number;
  /**
   * Ceiling for the card, independent of minSize. Without this, a wide
   * wordmark logo (e.g. a 200x95 Stripe SVG) blows cardSize up to 480px
   * via the *2.4 multiplier below — more than double the neighboring
   * slot width, colliding with a sibling logo card AND (since the card
   * grows vertically too) poking up into the eyebrow/index-chip band
   * above the visual. Caught 2026-07-25 on a real 2-logo acquisition
   * post: Stripe's card swallowed both the OpenRouter card and the "1"
   * page-number chip. Caller derives this from its actual slot width /
   * vertical budget, not this component — LogoCard has no idea how many
   * siblings it has.
   */
  maxSize?: number;
}> = ({ src, position, logoWidth, logoHeight, delay = 0, rotate = 0, minSize = LOGO_CARD_MIN, maxSize = Infinity }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  // Defensive fallback, belt-and-suspenders beyond carousel-render-deck.js's
  // own hard validation (which is the primary guard — see its comment):
  // Math.max(x, NaN) is NaN, so a missing/non-numeric width or height
  // silently collapsed this whole card to zero-size, leaving a bare
  // unstyled <img> floating at its raw pixel size (caught 2026-07-24 on a
  // real live post). Any direct caller of this component that bypasses
  // the render script's validation (e.g. a video-pipeline blueprint file
  // importing it directly) still gets a safe, visible card instead of a
  // silent NaN collapse.
  const safeLogoWidth = Number.isFinite(logoWidth) && logoWidth > 0 ? logoWidth : 120;
  const safeLogoHeight = Number.isFinite(logoHeight) && logoHeight > 0 ? logoHeight : 120;
  const cardSize = Math.min(maxSize, Math.max(minSize, Math.max(safeLogoWidth, safeLogoHeight) * 2.4));
  const innerLogoSize = cardSize * 0.5;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: cardSize,
        height: cardSize,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 6, rotate])}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#fdfbf6",
        borderRadius: 20,
        boxShadow: "0 8px 20px rgba(38,35,32,0.28), 0 2px 6px rgba(38,35,32,0.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img src={src} style={{ width: innerLogoSize, height: innerLogoSize, objectFit: "contain", display: "block" }} />
    </div>
  );
};

export interface LogoItem {
  src: string;
  width: number;
  height: number;
}

export interface PersonItem {
  /** cutout-sticker.py output — the actual named entity, not a stand-in */
  photoSrc: string;
  /** photo's native aspect (width/height) so height derives correctly from a target display height */
  aspect: number;
  /** small company-logo badge pinned near the person, if relevant */
  logo?: { src: string; width: number; height: number };
}

export interface VisualHeadlineSlideProps {
  /** optional short italic lead-in above the headline — see HeadlineSlideProps.kicker */
  kicker?: string;
  headline: string;
  body?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
  /**
   * Rule: the hook slide (and any slide naming specific people/companies)
   * should always carry at least one real entity — prefer real people
   * ("people") over bare company logos ("logos") when relevant people
   * exist; logos alone are the fallback; the phone illustration is the
   * last resort only when no real entity can be sourced at all.
   */
  visual: { kind: "photo"; src: string } | { kind: "phone" } | { kind: "logos"; items: LogoItem[] } | { kind: "people"; items: PersonItem[] };
  /** hand-drawn ScribbleCircle around the entity visual — documentary-style emphasis for a hook slide (2026-07-25) */
  circleVisual?: boolean;
  /** marker-highlight swipe behind the headline, same intent as HeadlineSlideProps.highlightHeadline */
  highlightHeadline?: boolean;
}

// Headlines should be short punchy phrases (see CLAUDE.md) — this sizing
// assumes that, same as HeadlineSlide. Raised 2026-07-20 for readability;
// capped lower than HeadlineSlide's since a visual already eats the top
// half of this slide, leaving less vertical room for text. Raised again
// 2026-07-25 alongside HeadlineSlide's identical bump — a visual + small
// text still left the BOTTOM third of the 1350-tall canvas bare on real
// short-content posts (e.g. a single-logo close slide with a one-line
// body) — "so much blank space." Body font bumped in lockstep below.
const headlineFontSize = (headline: string) => (headline.length > 65 ? 42 : headline.length > 40 ? 54 : 68);
const BODY_FONT_SIZE = 38;

// Visual's top edge must clear the eyebrow/counter chips (they sit around
// y 110-172) — caught the photo/phone overlapping "APP STORES" chip when
// the visual was centered too high (top edge at y~90).
const VISUAL_TOP = 190;
// Grew 2026-07-25 (canvas 1080x1080 -> 1080x1350) — VISUAL_TOP itself stays
// put (top-anchored below the eyebrow/index chips, not canvas-center-
// relative), but the visual sizes below grow modestly to use part of the
// extra 270px of vertical room as real content, not just a bigger blank
// gap before textTop (which is derived and auto-benefits either way).
const PHOTO_SIZE = 560;
const PHONE_WIDTH = 340;
const PHONE_HEIGHT = 440;
const LOGOS_HEIGHT = 360;
// A single person had no sibling to share PEOPLE_BAND_WIDTH with, so it
// rendered at the same modest size as a two-person pairing even though
// the full canvas width was available — a solo cutout looked small and
// left the row of empty space above it unused (caught 2026-07-21).
// PEOPLE_HEIGHT_SOLO gives one person the bigger treatment PHOTO_SIZE-
// style visuals get; PEOPLE_HEIGHT (unchanged) still governs 2+ people.
const PEOPLE_HEIGHT = 380;
const PEOPLE_HEIGHT_SOLO = 500;
// Fixed-width bands (740/640) didn't scale with entity count — 4+ logos
// or people would overlap since neither slot width nor card floor size
// shrank to compensate (caught 2026-07-23: "stakeholders... more pictury"
// decks name 3-4+ entities per beat). Bands now grow with count (min-
// clamped to the old single/pair width, max-clamped to stay inside the
// canvas margins) and per-item floor sizes shrink as count rises.
// n===1 keeps the original 560 floor (a solo logo has no neighbor to
// collide with, confirmed fine on real posts); n>=2 gets a wider floor
// (680 vs the old 560) specifically so paired logos of mismatched aspect
// (a wide wordmark next to a compact icon mark) have enough slot room to
// both render near LOGO_CARD_MIN_FOR without the max-size clamp below
// squeezing either one down too hard.
const LOGOS_BAND_WIDTH_FOR = (n: number) => (n === 1 ? 560 : Math.min(1000, Math.max(680, n * 320)));
const PEOPLE_BAND_WIDTH_FOR = (n: number) => Math.min(1000, Math.max(640, n * 260));
const LOGO_CARD_MIN_FOR = (n: number) => (n <= 3 ? 220 : n === 4 ? 190 : 165);
// Absolute vertical ceiling regardless of slot width — keeps any single
// card's top edge below the eyebrow/index-chip band (y 110-172, see
// CarouselFrame) even for a solo logo whose horizontal slot is wide open.
const LOGO_CARD_MAX_VERTICAL = 380;

export const VisualHeadlineSlide: React.FC<VisualHeadlineSlideProps> = ({
  kicker,
  headline,
  body,
  eyebrow,
  slideIndex,
  totalSlides,
  accent = "primary",
  visual,
  circleVisual = false,
  highlightHeadline = false,
}) => {
  const accentColor = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  const peopleHeight =
    visual.kind === "people"
      ? visual.items.length === 1
        ? PEOPLE_HEIGHT_SOLO
        : visual.items.length >= 4
          ? 330
          : PEOPLE_HEIGHT
      : PEOPLE_HEIGHT;
  const visualHeight =
    visual.kind === "photo" ? PHOTO_SIZE : visual.kind === "phone" ? PHONE_HEIGHT : visual.kind === "people" ? peopleHeight : LOGOS_HEIGHT;
  const headlineSize = headlineFontSize(headline);
  // Fixed VISUAL_TOP + fixed-size visual + short text left a huge bare
  // gap at the BOTTOM of the 1350-tall canvas on real short-content posts
  // (caught 2026-07-25 on the Stripe/OpenRouter close slide: visual+text
  // ended around y~815, canvas chrome starts ~1250, ~440px dead space).
  // Estimate the actual text-block height (same technique as
  // HeadlineSlide's panelHeight) and push the whole visual+text stack
  // down by half the leftover room so it's vertically centered in the
  // space between the chip band and the bottom chrome, instead of always
  // hugging the top. Visual stays on top / text below either way — this
  // only affects where that pairing sits as a whole.
  const headlineLines = estimateLines(headline, headlineSize, 760, 0.5);
  const bodyLines = body ? estimateLines(body, BODY_FONT_SIZE, 760, 0.52) : 0;
  const kickerHeight = kicker ? headlineSize * 0.55 - 10 : 0;
  const headlineBlockHeight = headlineLines * headlineSize * 1.15;
  const bodyBlockHeight = body ? bodyLines * BODY_FONT_SIZE * 1.3 : 0;
  const textChildCount = (kicker ? 1 : 0) + 1 + (body ? 1 : 0);
  const textBlockHeight = kickerHeight + headlineBlockHeight + bodyBlockHeight + 18 * (textChildCount - 1);
  const CONTENT_BOTTOM = HEIGHT - 120; // clears the swipe-cta chip + progress bar
  const totalBlockHeight = visualHeight + 60 + textBlockHeight;
  const extraSpace = Math.max(0, CONTENT_BOTTOM - VISUAL_TOP - totalBlockHeight);
  const visualTop = VISUAL_TOP + extraSpace / 2;
  const visualCenterY = visualTop + visualHeight / 2;
  const textTop = visualTop + visualHeight + 60;
  // Bounding width of the visual, regardless of kind — used only by
  // circleVisual below (each kind's own render block still computes its
  // own per-item widths independently for actual layout). For a SINGLE
  // logo/person, use that item's own actual rendered size, not the full
  // band width — LOGOS_BAND_WIDTH_FOR(1)/PEOPLE_BAND_WIDTH_FOR(1) are
  // 560/640px floors sized for spacing multiple items apart, not for a
  // single centered item, so circling that band left a huge, mostly-empty
  // ring around a small logo (caught 2026-07-25 — "why so much space
  // around the logo"). 2+ items still circle the whole cluster loosely.
  // Single-logo case MUST clamp to LOGO_CARD_MAX_VERTICAL, matching the
  // maxSize the actual LogoCard below renders at for n=1 (slotW*0.8=448,
  // clamped to 380) — this was uncapped until 2026-08-07, so a wide
  // wordmark logo (width >> height, e.g. OpenAI's) computed a circle
  // width far past the real card's rendered size. Visually the ellipse's
  // left/right vertices fell off the 1080-wide canvas entirely, leaving
  // only its near-flat top/bottom arcs visible as two disconnected red
  // squiggles — a real live post, caught by the user as "what is that
  // red mark." A near-square logo (e.g. Google's) stayed close enough to
  // the card size by coincidence that this never showed up before.
  const visualBoundingWidth =
    visual.kind === "photo"
      ? PHOTO_SIZE
      : visual.kind === "phone"
        ? PHONE_WIDTH
        : visual.kind === "people"
          ? visual.items.length === 1
            ? peopleHeight * visual.items[0].aspect
            : PEOPLE_BAND_WIDTH_FOR(visual.items.length)
          : visual.items.length === 1
            ? Math.min(LOGO_CARD_MAX_VERTICAL, Math.max(LOGO_CARD_MIN_FOR(1), Math.max(visual.items[0].width, visual.items[0].height) * 2.4))
            : LOGOS_BAND_WIDTH_FOR(visual.items.length);
  // Top-anchored text stack (top: textTop, no translateY centering) makes
  // the headline's own vertical position exactly derivable, unlike
  // HeadlineSlide's centered flex column — no heuristic needed here.
  const headlineCenterY = textTop + (kicker ? headlineSize * 0.55 + 8 : 0) + (headlineSize * 1.15) / 2;

  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={accentColor}>
      {circleVisual && (
        <ScribbleCircle
          position={{ x: WIDTH / 2, y: visualCenterY }}
          width={visualBoundingWidth * 1.08}
          height={visualHeight * 1.08}
          color={accentColor}
          delay={30}
          loops={1}
          seed="visual-circle"
        />
      )}
      {highlightHeadline && (
        <HighlightSwipe
          position={{ x: WIDTH / 2, y: headlineCenterY }}
          width={Math.min(760, headline.length * headlineSize * 0.62)}
          height={headlineSize * 0.62}
          // No color override — see HeadlineSlide's identical fix/comment.
          delay={20}
          seed="visual-headline-highlight"
        />
      )}
      {visual.kind === "photo" && (
        <StickerCutout
          position={{ x: WIDTH / 2, y: visualCenterY }}
          width={PHOTO_SIZE}
          height={PHOTO_SIZE}
          src={staticFile(visual.src)}
          delay={12}
          rotate={-2}
          seed="visual-photo"
        />
      )}
      {visual.kind === "phone" && (
        <PhoneMockup position={{ x: WIDTH / 2, y: visualCenterY }} width={PHONE_WIDTH} height={PHONE_HEIGHT} delay={12} />
      )}
      {visual.kind === "people" && (
        <>
          {visual.items.map((person, i) => {
            const n = visual.items.length;
            const bandWidth = PEOPLE_BAND_WIDTH_FOR(n);
            const slotW = bandWidth / n;
            const x = WIDTH / 2 - bandWidth / 2 + slotW * (i + 0.5);
            const width = peopleHeight * person.aspect;
            return (
              <React.Fragment key={i}>
                <CutoutPhoto
                  src={staticFile(person.photoSrc)}
                  position={{ x, y: visualCenterY }}
                  width={width}
                  delay={12 + i * 8}
                  rotate={i % 2 === 0 ? -3 : 3}
                  drift={4}
                  seed={`person-${i}`}
                />
                {person.logo && (
                  <LogoBadge
                    src={staticFile(person.logo.src)}
                    position={{ x: x + width * 0.32, y: visualCenterY + peopleHeight * 0.4 }}
                    logoWidth={person.logo.width}
                    logoHeight={person.logo.height}
                    delay={26 + i * 8}
                  />
                )}
              </React.Fragment>
            );
          })}
        </>
      )}
      {visual.kind === "logos" && (
        <>
          {visual.items.map((logo, i) => {
            const n = visual.items.length;
            const bandWidth = LOGOS_BAND_WIDTH_FOR(n);
            const slotW = bandWidth / n;
            const x = WIDTH / 2 - bandWidth / 2 + slotW * (i + 0.5);
            // Leave a real gap between neighboring slots (0.8x) so two
            // max-size cards never touch, and never exceed the vertical
            // ceiling either — whichever constraint is tighter wins.
            const maxSize = Math.min(slotW * 0.8, LOGO_CARD_MAX_VERTICAL);
            return (
              <LogoCard
                key={i}
                src={staticFile(logo.src)}
                position={{ x, y: visualCenterY }}
                logoWidth={logo.width}
                logoHeight={logo.height}
                delay={12 + i * 6}
                rotate={i % 2 === 0 ? -3 : 3}
                minSize={LOGO_CARD_MIN_FOR(n)}
                maxSize={maxSize}
              />
            );
          })}
          {visual.items.slice(1).map((_, i) => {
            const n = visual.items.length;
            const bandWidth = LOGOS_BAND_WIDTH_FOR(n);
            const slotW = bandWidth / n;
            const x = WIDTH / 2 - bandWidth / 2 + slotW * (i + 1);
            return (
              <div
                key={`connector-${i}`}
                style={{
                  position: "absolute",
                  left: x,
                  top: visualCenterY,
                  transform: "translate(-50%, -50%)",
                  fontFamily: PAPER_THEME.mono,
                  fontWeight: 800,
                  fontSize: 44,
                  color: PAPER_THEME.muted,
                }}
              >
                &amp;
              </div>
            );
          })}
        </>
      )}
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: textTop,
          transform: "translateX(-50%)",
          width: 820,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        {kicker && (
          <div
            style={{
              textAlign: "center",
              fontFamily: PAPER_THEME.mono,
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: headlineFontSize(headline) * 0.55,
              lineHeight: 1,
              color: PAPER_THEME.text,
              marginBottom: -10,
            }}
          >
            {kicker}
          </div>
        )}
        <div
          style={{
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontWeight: 800,
            fontSize: headlineFontSize(headline),
            lineHeight: 1.15,
            color: PAPER_THEME.text,
          }}
        >
          {headline}
        </div>
        {body && (
          <div
            style={{
              textAlign: "center",
              fontFamily: PAPER_THEME.mono,
              fontSize: BODY_FONT_SIZE,
              lineHeight: 1.3,
              color: PAPER_THEME.text,
            }}
          >
            {body}
          </div>
        )}
      </div>
    </CarouselFrame>
  );
};
