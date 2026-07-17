/**
 * Shared safe-zone geometry for the 1080x1920 portrait canvas every
 * blueprint targets. Every blueprint should place content using these
 * constants instead of hand-picked pixel coordinates — that's the actual
 * fix for elements landing "somewhere above" or off-center: there was
 * never a shared grid, every shot picked its own numbers.
 */
import type { Point } from "./modcontv2";

export const CANVAS = { width: 1080, height: 1920 };

// Reels/Shorts/TikTok all draw their own UI over a strip at the top and a
// much larger strip at the bottom (caption/username/sound/progress bar),
// plus a column of action icons up the right edge. Content inside these
// margins risks being covered by the platform, not just by our own UI.
export const SAFE = { top: 140, bottom: 280, left: 60, right: 160 };

export const SAFE_TOP = SAFE.top;
export const SAFE_BOTTOM = CANVAS.height - SAFE.bottom; // 1640
export const SAFE_LEFT = SAFE.left;
export const SAFE_RIGHT = CANVAS.width - SAFE.right; // 920

/** Default center for full-canvas (no-avatar) shots — canvas center, safe-zone-adjusted vertically. */
export const SAFE_CENTER: Point = { x: CANVAS.width / 2, y: (SAFE_TOP + SAFE_BOTTOM) / 2 };

/** Where captions live across every Cinematic-theme video in this pipeline. */
export const CAPTION_POS: Point = { x: CANVAS.width / 2, y: SAFE_BOTTOM - 10 };
