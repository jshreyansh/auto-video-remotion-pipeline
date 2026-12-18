import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PaperBackground, TapeStrip, TornLabel, PAPER_THEME } from "../components/paper";

export const WIDTH = 1080;
export const HEIGHT = 1350;

// Rough estimate of how many lines `text` wraps to at `fontSize` inside a
// `containerWidth`-wide box. Not pixel-exact (Remotion stills have no real
// text-measurement pass before capture), but close enough to size a
// panel/composition off actual content instead of a fixed guess — fixed
// guesses were tuned against one or two example posts and left large,
// clearly-visible blank gaps for shorter real content (caught 2026-07-25,
// multiple archetypes on a real post). `avgCharWidthEm` defaults to a
// condensed-bold-display-font estimate; pass ~0.5 for the serif body font,
// which runs a little wider on average.
export const estimateLines = (text: string, fontSize: number, containerWidth: number, avgCharWidthEm = 0.46) =>
  Math.max(1, Math.ceil((text.length * fontSize * avgCharWidthEm) / containerWidth));

// Chrome redesign, 2026-07-20 (second pass). The first "premium chrome"
// pass (solid rounded-square chips, flat circle nav button, bare italic
// eyebrow with no backing, top/bottom solid color bars) borrowed the
// SURFACE of reference Canva decks the user shared — flat modern shapes —
// without translating them back into actual Vox materials. The result
// read as generic/flat, not paper-collage, once compared side by side
// with the rest of the theme ("we have lost the theme for the vox in our
// upgrade"). This version keeps the useful STRUCTURAL ideas from those
// references (a numbered index, a deck-progress indicator) but builds
// them entirely out of the library's real torn-paper/tape materials —
// TornLabel, TapeStrip — same as everything else in this theme, instead
// of introducing a separate flat-UI vocabulary.

const BAR_HEIGHT = 14;

const useSpringIn = (delay: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
};

// Thin aged-paper progress track with a torn-color fill — the "how far
// through the deck" cue, kept from the reference decks' idea (the
// original theme had no equivalent), but built as a paper strip
// (surfaceAlt track, accent fill) rather than a flat corporate bar.
const BottomProgressBar: React.FC<{ color: string; fraction: number }> = ({ color, fraction }) => {
  const p = useSpringIn(10);
  const width = interpolate(p, [0, 1], [0, fraction * 100]);
  return (
    <div style={{ position: "absolute", left: 0, bottom: 0, width: "100%", height: BAR_HEIGHT, background: PAPER_THEME.surfaceAlt }}>
      <div style={{ width: `${width}%`, height: "100%", background: color, boxShadow: "0 1px 4px rgba(38,35,32,0.2)" }} />
    </div>
  );
};

export const CarouselFrame: React.FC<{
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accentColor: string;
  showSwipeCta?: boolean;
  children?: React.ReactNode;
}> = ({ eyebrow, slideIndex, totalSlides, accentColor, showSwipeCta = true, children }) => (
  <PaperBackground>
    <TapeStrip position={{ x: 140, y: 68 }} width={170} rotate={-18} delay={0} />

    {/* index number as a colored torn chip — the collage-native version of
        "01" numbering, not a flat rounded-square badge */}
    <TornLabel
      text={String(slideIndex)}
      position={{ x: 190, y: 140 }}
      color={accentColor}
      delay={4}
      fontSize={38}
      seed="index-chip"
      rotate={-3}
    />

    {eyebrow && (
      <TornLabel text={eyebrow} position={{ x: WIDTH - 150, y: 140 }} delay={8} fontSize={30} seed="eyebrow-chip" rotate={2} />
    )}

    {children}

    {showSwipeCta && slideIndex < totalSlides && (
      <TornLabel
        text="SWIPE →"
        position={{ x: WIDTH / 2, y: HEIGHT - BAR_HEIGHT - 60 }}
        delay={34}
        fontSize={30}
        color={accentColor}
        seed="swipe-cta"
        rotate={0}
      />
    )}

    <BottomProgressBar color={accentColor} fraction={slideIndex / totalSlides} />
  </PaperBackground>
);
