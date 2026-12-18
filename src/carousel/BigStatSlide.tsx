import React from "react";
import { PaperPanel, CountUp, TapeStrip, Pin, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

// StatSlide's IconGrid highlight ("N of M") only makes sense when the
// number is genuinely a fraction of some total (e.g. "23 of 50 startups
// hit $10B"). Some stats have no natural total to compare against — a
// standalone magnitude like "480 GPUs" or "$960,000" — where forcing an
// icon-grid ratio would misrepresent the number (there's no "out of"),
// and rendering hundreds of individual icons isn't legible anyway.
// BigStatSlide is for that case: a single big CountUp number with a
// caption, built from the same registry primitives as StatSlide
// (PaperPanel, CountUp) minus the misapplied fraction visual.
export interface BigStatSlideProps {
  value: number;
  prefix?: string;
  suffix?: string;
  /** decimal places for the CountUp number — default 0 (whole numbers). Decimal stats like "$1.285B" or "2.7x" need this (caught 2026-08-04: a plan.json passed value 1.285 and 2.7 without it and both rendered rounded to "1" and "3"). */
  decimals?: number;
  label: string;
  caption?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

// Canvas grew 1080->1350 tall (2026-07-25) — PANEL_CENTER_Y replaces the
// old hardcoded 560 (+135, half the added 270px, preserving this panel's
// existing offset-from-center). CountUp/caption were themselves offsets
// from that old 560 center — same +135 shift applied, plus panelHeight
// grew a little to use part of the extra room as real content.
const PANEL_CENTER_Y = 695;
// Raised 150->190 (2026-07-25, second pass) alongside the same
// panel-floor bump below — the "big" stat wasn't actually using the
// bigger canvas as a bigger number, just as more blank margin around an
// unchanged-size one ("so much empty space").
const STAT_FONT_SIZE = 190;

export const BigStatSlide: React.FC<BigStatSlideProps> = ({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  caption,
  eyebrow,
  slideIndex,
  totalSlides,
  accent = "primary",
}) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  // Content-aware sizing (2026-07-25) — see HeadlineSlide's own note on why
  // a fixed panelHeight guess left visible blank gaps for shorter real
  // captions. CountUp's own number+label block scales with STAT_FONT_SIZE
  // (number line + 8px margin + label at 0.2x); only the caption varies
  // beyond that, so only it needs a line estimate.
  const countBlockHeight = STAT_FONT_SIZE + 8 + STAT_FONT_SIZE * 0.2;
  const captionLines = caption ? estimateLines(caption, 38, 760, 0.52) : 0;
  const captionBlockHeight = caption ? captionLines * 38 * 1.35 : 0;
  const stackHeight = countBlockHeight + (caption ? 40 + captionBlockHeight : 0);
  // Floor raised 420->640, same "content-fitted panel was still too
  // small" fix as every other archetype in this pass.
  // Pulled back down (640->480, 340->160) on 2026-08-07 — see
  // HeadlineSlide's identical note: that 2026-07-25 fix overcorrected,
  // trading "too much blank canvas" for "too much blank panel."
  const panelHeight = Math.max(480, stackHeight + 160);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const countCenterY = stackTop + countBlockHeight / 2;
  const captionCenterY = stackTop + countBlockHeight + 40 + captionBlockHeight / 2;
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={color}>
      {watermarkFontSize >= 40 && (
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
            color,
            opacity: 0.14,
            whiteSpace: "nowrap",
          }}
        >
          {eyebrow}
        </div>
      )}
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={920} height={panelHeight} delay={12} seed="bigstat-panel" />
      <TapeStrip position={{ x: WIDTH / 2 + 260, y: panelTop + 8 }} width={120} rotate={10} delay={16} />
      <Pin position={{ x: WIDTH / 2 - 260, y: panelTop + 4 }} size={26} delay={22} />
      <CountUp
        to={value}
        prefix={prefix}
        suffix={suffix}
        decimals={decimals}
        position={{ x: WIDTH / 2, y: countCenterY }}
        fontSize={STAT_FONT_SIZE}
        color={color}
        label={label}
        delay={18}
      />
      {caption && (
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: captionCenterY,
            transform: "translate(-50%, -50%)",
            width: 760,
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontSize: 38,
            lineHeight: 1.35,
            color: PAPER_THEME.text,
          }}
        >
          {caption}
        </div>
      )}
    </CarouselFrame>
  );
};
