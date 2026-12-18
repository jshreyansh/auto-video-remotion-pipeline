import React from "react";
import { PaperPanel, RectStamp, RubberStamp, TapeStrip, HighlightSwipe, DoodleSquiggle, SerifStamp, Pin, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

export interface HeadlineSlideProps {
  /** optional short italic lead-in above the headline (e.g. "Post a" before "Case Study") — the two-tier kicker+headline pattern from the reference decks */
  kicker?: string;
  headline: string;
  body?: string;
  stamp?: string;
  /** "rect" (default, NEVER/REJECTED-style badge) or "rubber" (circular classified-seal look) — same stamp text, different existing paper.tsx component */
  stampStyle?: "rect" | "rubber";
  /** marker-highlight swipe behind the headline — loosely positioned (marker swipes are meant to look handmade, not pixel-perfect), for documentary-style emphasis on a hook/payoff slide */
  highlightHeadline?: boolean;
  /**
   * Wavy hand-drawn underline under the headline instead of a highlight
   * swipe — a second emphasis voice, added 2026-08-07 (paper.tsx's
   * DoodleSquiggle, previously unused by carousel). Use AT MOST ONE of
   * highlightHeadline/squiggleHeadline per slide, never both — they
   * occupy the same visual role and stacking them reads as clutter, not
   * double emphasis.
   */
  squiggleHeadline?: boolean;
  /**
   * Large muted serif word/phrase in the headroom above the panel,
   * replacing the default auto-echoed eyebrow watermark in that same
   * slot — added 2026-08-07 (paper.tsx's SerifStamp, previously unused by
   * carousel). Use for a beat-level emphasis word that's punchier or more
   * specific than the eyebrow tag itself (e.g. eyebrow "MONETIZE" but
   * serifAccent "$$$") — omit to keep the default eyebrow echo, don't set
   * both to the same text (redundant).
   */
  serifAccent?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

// Headlines are supposed to be short punchy phrases, not full sentences —
// that rule lives in CLAUDE.md and the cron prompt. This sizing assumes
// that's followed: short text gets a big, bold size; the larger sizes
// below are a safety net for the rare long one, not the expected case.
// (2026-07-20: raised across the board — 58px read as small/cramped once
// actually compared side by side with short headlines at full size.)
// (2026-07-25, raised again: a "correctly" content-fitted panel at the old
// sizes still left ~45% of the 1080x1350 canvas as bare cream paper on
// real short-content posts — "so much blank space... make the text big
// properly." Bigger text -> bigger content-fitted panel, using the space
// as an intentional design choice instead of an incidental byproduct of
// tight-fitting short copy.)
const headlineFontSize = (headline: string) => (headline.length > 65 ? 52 : headline.length > 40 ? 66 : 84);
const BODY_FONT_SIZE = 46;

// Canvas grew from 1080 to 1350 tall (4:5, matching a real reference
// carousel measured at that ratio — 2026-07-25). PANEL_CENTER_Y replaces
// the old hardcoded 560 (which was the OLD canvas's near-center); shifted
// by +135 (half the added 270px) to preserve the same offset-from-center
// this panel always had, not recentered to a bare 675.
const PANEL_CENTER_Y = 695;

export const HeadlineSlide: React.FC<HeadlineSlideProps> = ({
  kicker,
  headline,
  body,
  stamp,
  stampStyle = "rect",
  highlightHeadline = false,
  squiggleHeadline = false,
  serifAccent,
  eyebrow,
  slideIndex,
  totalSlides,
  accent = "primary",
}) => {
  const fontSize = headlineFontSize(headline);
  const accentColor = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  // Panel height driven by ESTIMATED actual content (line counts), not a
  // fixed guess — a fixed formula (previously 620 + flat per-field
  // increments) was tuned against one or two example posts and left large,
  // clearly-visible blank gaps inside the panel for shorter real content
  // (caught 2026-07-25 on a real post: "so much empty space... can be
  // better used"). The line estimate isn't pixel-exact (no real text
  // measurement before a still capture), so a generous safety buffer
  // absorbs a misestimate without content spilling past the panel's edge.
  // Floor raised 420->640 in the same pass as the bigger fontSize tiers
  // above — short content (1-line headline, short/no body) still hit the
  // bare 420 floor even after the fontSize bump, which stayed a small
  // fraction of the 1350-tall canvas.
  // Floor/buffer pulled back down (640->480, 380->180) on 2026-08-07 —
  // the 2026-07-25 fix above overcorrected: fixing "too much blank
  // CANVAS around a small panel" by inflating the PANEL itself past its
  // content left just as much blank space, now inside the panel instead
  // of around it (real posts: a 1-2 line headline+body sitting in a
  // 640px-tall card with ~225px of bare cream padding above AND below —
  // flagged by the user as looking unprofessional/unfinished). Still a
  // real floor/buffer, not zero — short content should still get a
  // substantial card, just not one nearly 50% taller than its own text.
  const headlineLines = estimateLines(headline, fontSize, 760, 0.5);
  const bodyLines = body ? estimateLines(body, BODY_FONT_SIZE, 760, 0.52) : 0;
  const textBlockHeight =
    (kicker ? fontSize * 0.55 - 18 + 28 : 0) +
    headlineLines * fontSize * 1.15 +
    (body ? 28 + bodyLines * BODY_FONT_SIZE * 1.35 : 0);
  const panelHeight = Math.max(480, textBlockHeight + 180);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  // Watermark: a big, muted echo of the eyebrow filling the headroom
  // between the chip band (CarouselFrame's eyebrow/index chips end
  // ~y172) and the panel's top edge — the "above half should have
  // visuals" ask, for beats with no photo/logo to put there. Font sized
  // to the available width so long eyebrows don't overflow; skipped
  // entirely (rather than shrunk illegibly small) when the panel is tall
  // enough that there's no real headroom left to fill.
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  return (
    <CarouselFrame
      eyebrow={eyebrow}
      slideIndex={slideIndex}
      totalSlides={totalSlides}
      accentColor={accentColor}
    >
      {serifAccent ? (
        // Beat-level emphasis word replaces the default eyebrow-echo
        // watermark in the same headroom slot — not stacked with it, see
        // the prop's own doc comment on HeadlineSlideProps for why.
        <SerifStamp text={serifAccent} position={{ x: WIDTH / 2, y: watermarkTop + watermarkRoom / 2 + 24 }} fontSize={Math.min(96, watermarkRoom)} color={accentColor} delay={8} />
      ) : (
        watermarkFontSize >= 40 && (
          <div
            style={{
              position: "absolute",
              left: WIDTH / 2,
              top: watermarkTop + watermarkRoom / 2 + 24,
              transform: "translate(-50%, -50%)",
              width: 980,
              textAlign: "center",
              fontFamily: PAPER_THEME.mono,
              fontWeight: 800,
              letterSpacing: 2,
              fontSize: watermarkFontSize,
              lineHeight: 1,
              color: accentColor,
              opacity: 0.14,
              whiteSpace: "nowrap",
            }}
          >
            {eyebrow}
          </div>
        )
      )}
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={940} height={panelHeight} delay={12} seed="close-panel" />
      {/* pinned-note tape accent — every plain text card gets at least one
          collage material beyond the torn edge, so a headline-only slide
          never reads as a bare rectangle (caught 2026-07-20: "so plain, no
          visuals at all" — the fix isn't always a photo/logo, sometimes
          it's just not skipping the paper texture the theme is built on) */}
      <TapeStrip position={{ x: WIDTH / 2 - 220, y: panelTop + 8 }} width={130} rotate={-9} delay={16} />
      <Pin position={{ x: WIDTH / 2 + 250, y: panelTop + 4 }} size={26} delay={22} />
      {highlightHeadline && (
        <HighlightSwipe
          // Derived from the same content-height accounting as panelHeight
          // above (column top = center - half total height, then walk down
          // past the kicker block to the headline's own vertical center) —
          // replaces a flat +/-40/-20 guess that didn't account for
          // multi-line headlines or kicker presence consistently.
          position={{
            x: WIDTH / 2,
            y:
              PANEL_CENTER_Y -
              textBlockHeight / 2 +
              (kicker ? fontSize * 0.55 - 18 + 28 : 0) +
              (headlineLines * fontSize * 1.15) / 2,
          }}
          width={Math.min(760, headline.length * fontSize * 0.62)}
          height={fontSize * 0.62}
          // No color override — HighlightSwipe's own default is real
          // highlighter yellow. Passing accentColor here (red/blue) was
          // the actual bug: at low opacity it just washed out as pink,
          // not a real marker (caught 2026-07-24, live post).
          delay={20}
          seed="headline-highlight"
        />
      )}
      {squiggleHeadline && (
        <DoodleSquiggle
          // Same headline-block accounting as highlightHeadline above,
          // walked to the BOTTOM of the headline's own line block (an
          // underline sits under the text, not centered behind it the
          // way a highlighter swipe does).
          position={{
            x: WIDTH / 2,
            y:
              PANEL_CENTER_Y -
              textBlockHeight / 2 +
              (kicker ? fontSize * 0.55 - 18 + 28 : 0) +
              headlineLines * fontSize * 1.15 -
              8,
          }}
          width={Math.min(760, headline.length * fontSize * 0.62)}
          color={accentColor}
          delay={24}
          seed="headline-squiggle"
        />
      )}
      {/* headline + body stack as one flex column so body never collides
          with a headline that wraps to more lines than expected */}
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: PANEL_CENTER_Y,
          transform: "translate(-50%, -50%)",
          width: 800,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {kicker && (
          <div
            style={{
              textAlign: "center",
              fontFamily: PAPER_THEME.mono,
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: fontSize * 0.55,
              lineHeight: 1,
              color: PAPER_THEME.text,
              marginBottom: -18,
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
            fontSize,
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
              lineHeight: 1.35,
              color: PAPER_THEME.text,
            }}
          >
            {body}
          </div>
        )}
      </div>
      {stamp && stampStyle === "rect" && (
        <RectStamp
          text={stamp}
          position={{ x: WIDTH - 210, y: PANEL_CENTER_Y + panelHeight / 2 - 70 }}
          width={280}
          delay={40}
          rotate={-8}
          color={accentColor}
        />
      )}
      {stamp && stampStyle === "rubber" && (
        <RubberStamp
          ringText={eyebrow ?? "EXCLUSIVE"}
          centerText={stamp}
          position={{ x: WIDTH - 210, y: PANEL_CENTER_Y + panelHeight / 2 - 70 }}
          delay={40}
          rotate={-8}
          color={accentColor}
        />
      )}
    </CarouselFrame>
  );
};
