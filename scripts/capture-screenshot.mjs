#!/usr/bin/env node
/**
 * Screenshot sourcing for real websites/repos/articles — see
 * docs/ASSET_SOURCING.md and docs/HYPERSCALE_UPGRADE_PLAN.md.
 *
 * Playwright stays isolated to this one standalone script (a devDependency,
 * same pattern as heygen-generate.sh's use of curl/python) — the Remotion
 * render pipeline itself never touches a browser dependency, only consumes
 * the static PNG this produces.
 *
 * Technique adapted from ytrofr/claude-remotion-editor's capture-fullpage.ts
 * (MIT licensed) — same core Playwright pattern (headless chromium, goto,
 * networkidle, full-page screenshot), rewritten generic for arbitrary
 * public URLs instead of one specific local dev dashboard.
 *
 * Usage:
 *   node scripts/capture-screenshot.mjs <url> <output.png> [--width 1920] [--full-page]
 *
 * Prints the captured image's real pixel dimensions on success — record
 * these in the blueprint (ScreenZoomPan needs naturalWidth/naturalHeight),
 * don't guess them.
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith("--"));
const url = positional[0];
const outPath = positional[1];
const widthFlagIdx = args.indexOf("--width");
const width = widthFlagIdx !== -1 ? parseInt(args[widthFlagIdx + 1], 10) : 1920;
const fullPage = args.includes("--full-page");
// --wait N: extra seconds before the shot (in-page animations, e.g. an
// animated SVG chart that draws its line over a few seconds - a static
// fetch of such an SVG captures the pre-animation empty state).
// --load-only: wait for "load" instead of "networkidle" (sites that
// long-poll/stream never reach networkidle and time the capture out).
const waitFlagIdx = args.indexOf("--wait");
const extraWaitMs = waitFlagIdx !== -1 ? parseFloat(args[waitFlagIdx + 1]) * 1000 : 0;
const waitUntil = args.includes("--load-only") ? "load" : "networkidle";

if (!url || !outPath) {
  console.error("Usage: capture-screenshot.mjs <url> <output.png> [--width 1920] [--full-page] [--wait <seconds>] [--load-only]");
  process.exit(1);
}

mkdirSync(path.dirname(outPath), { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ viewport: { width, height: 1080 }, deviceScaleFactor: 1 });
  const page = await context.newPage();

  console.log(`Navigating to ${url}...`);
  await page.goto(url, { waitUntil, timeout: 60000 });
  await page.waitForTimeout(1500 + extraWaitMs); // settle layout + optional in-page animations

  await page.screenshot({ path: outPath, fullPage });

  const dims = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight,
  }));
  console.log(`Captured: ${outPath}`);
  console.log(`Real page dimensions: ${dims.width}x${dims.height} (record these for ScreenZoomPan's naturalWidth/naturalHeight if using --full-page)`);
} finally {
  await browser.close();
}
