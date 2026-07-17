/**
 * Brand Asset 1 — "The Missing Context" (tech/AI news channel).
 * Beyond the headlines. Behind the impact.
 *
 * Source: real brand identity sheet supplied directly by the user
 * (LIBRARY/brands/brand-asset-1/reference-sheet.png has the full palette +
 * logo-concept breakdown; logo-lockups.png has every lockup variant). Exact
 * hex values below are read directly off that sheet's color swatches, not
 * estimated from the logo images.
 */

import { staticFile } from "remotion";
import type { Brand } from "./types";

export const BRAND_ASSET_1: Brand = {
  id: "brand-asset-1",
  name: "The Missing Context",
  tagline: "Beyond the headlines. Behind the impact.",
  theme: {
    primary: "#FF5A1F",
    secondary: "#FF5A1F",
    accent: "#FF5A1F",
    surface: "rgba(255,255,255,0.04)",
    surfaceAlt: "rgba(255,255,255,0.08)",
    glassBg: "rgba(255,255,255,0.05)",
    glassBorder: "rgba(255,90,31,0.35)",
    // 1A1A1A is this brand's exact "black" swatch (not pure #000) - use
    // t.bg for a blueprint's root AbsoluteFill fill to honor it precisely.
    bg: "#1A1A1A",
    text: "#F7F7F7",
    muted: "rgba(247,247,247,0.55)",
    font: "'Libre Franklin', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'JetBrains Mono', 'SF Mono', monospace",
  },
  logo: {
    mark: staticFile("brands/brand-asset-1/logo-mark.png"),
    wordmark: staticFile("brands/brand-asset-1/wordmark.png"),
  },
};
