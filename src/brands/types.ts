/**
 * A Brand maps a real channel/brand identity onto this pipeline's existing
 * Theme system - it does NOT invent a parallel styling mechanism. Every
 * component already accepts `theme?: Partial<Theme>` and merges it over
 * CINEMATIC_THEME (see src/components/cinematic.tsx). A Brand's `theme`
 * field is a complete Theme, so a blueprint can swap its entire look by
 * swapping which brand's theme it passes down - no component changes.
 *
 * Music is deliberately NOT part of a Brand: a channel's color palette and
 * logo are fixed identity, but the music bed is chosen per-video (see
 * src/components/music.ts for the pipeline-wide default track).
 */

import type { Theme } from "../components/modcontv2";

export interface BrandLogo {
  /** Square icon/mark only (no wordmark) - staticFile() path, real PNG/SVG asset. */
  mark: string;
  /** Text lockup ("THE MISSING CONTEXT") - staticFile() path, real PNG/SVG asset. */
  wordmark: string;
}

export interface Brand {
  /** Matches its key in the BRANDS registry (src/brands/index.ts) and its folder name under public/brands/. */
  id: string;
  name: string;
  tagline?: string;
  /** Full theme, not partial - a brand fully defines its palette, it doesn't patch CINEMATIC_THEME. */
  theme: Theme;
  logo: BrandLogo;
}
