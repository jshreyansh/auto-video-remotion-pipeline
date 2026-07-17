#!/usr/bin/env node
/**
 * One-command gallery refresh (docs/PRODUCTION_WORKFLOW.md "Knowledge
 * Management" section). This is NOT a live/watching process — it's a
 * script you run after adding or changing components. It does exactly
 * the mechanical part safely:
 *
 *   1. Reads LIBRARY/component-registry.json and reports any *active-set*
 *      component (see THEME_ALLOWLIST below) that has no entry in
 *      scripts/gallery-manifest.json — i.e. no demo has been written yet.
 *      It does NOT try to invent demo code for these; sample props are a
 *      judgment call, not something safe to auto-generate.
 *   2. Renders every manifest entry to out/gallery/<name>.mp4.
 *   3. Regenerates design/component-gallery.html's card grid from the
 *      registry + manifest, between the GALLERY_CARDS marker comments —
 *      the rest of the page (styles, search script, intro copy) is
 *      untouched.
 *
 * Usage: node scripts/sync-gallery.mjs
 */
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(readFileSync(path.join(ROOT, "LIBRARY/component-registry.json"), "utf8"));
const manifest = JSON.parse(readFileSync(path.join(ROOT, "scripts/gallery-manifest.json"), "utf8"));

// The gallery only covers the pipeline's *active* component set (Cinematic
// theme + generic/structural reusables), matching the original scoping
// decision — GLASS_THEME/SIGNAL_THEME/TERMINAL_THEME were explored-then-
// abandoned brand directions, kept in the codebase for reference but not
// part of what a real video would use today.
const THEME_ALLOWLIST_PREFIXES = ["cinematic_theme", "any", "structural", "n/a (no theme default)"];
const isActiveTheme = (theme) => THEME_ALLOWLIST_PREFIXES.some((p) => (theme || "").toLowerCase().startsWith(p));

const manifestBareNames = manifest.map((m) => m.id.replace(/^Gallery-/, ""));

console.log("=== Checking for undemoed active-set components ===");
const missing = [];
for (const c of registry.components) {
  if (c.name.includes(",")) continue; // combined primitive-family rows, not individually demoed
  if (!isActiveTheme(c.theme)) continue;
  const hasDemo = manifestBareNames.some((n) => n === c.name || n.startsWith(c.name));
  if (!hasDemo) missing.push(c.name);
}
if (missing.length) {
  console.log(`${missing.length} component(s) need a demo written in src/component-gallery.tsx + an entry in scripts/gallery-manifest.json:`);
  missing.forEach((m) => console.log(`  - ${m}`));
} else {
  console.log("None — every active-set component has a demo.");
}

console.log("\n=== Rendering manifest entries ===");
// --only Gallery-Foo,Gallery-Bar renders just those entries (the HTML still
// regenerates ALL cards from whatever mp4s exist). A full re-render of 50+
// demos takes ~15 min and is only needed when a shared component or the
// theme changes globally - for "I added one component," use --only.
const onlyIdx = process.argv.findIndex((a) => a === "--only" || a.startsWith("--only="));
const onlySet =
  onlyIdx !== -1
    ? new Set((process.argv[onlyIdx].includes("=") ? process.argv[onlyIdx].split("=")[1] : process.argv[onlyIdx + 1]).split(","))
    : null;
mkdirSync(path.join(ROOT, "out/gallery"), { recursive: true });
for (const entry of manifest) {
  if (onlySet && !onlySet.has(entry.id)) continue;
  const bareName = entry.id.replace(/^Gallery-/, "");
  const outPath = `out/gallery/${bareName}.mp4`;
  console.log(`--- ${entry.id} -> ${outPath} ---`);
  execSync(`npx remotion render src/index.tsx "${entry.id}" "${outPath}" --overwrite`, { cwd: ROOT, stdio: "inherit" });
}

console.log("\n=== Regenerating design/component-gallery.html ===");
const THEME_PILL = (theme) => {
  const t = (theme || "").toLowerCase();
  if (t.startsWith("cinematic_theme")) return { cls: "theme-cinematic", label: "Cinematic" };
  if (t.startsWith("structural")) return { cls: "theme-structural", label: "Structural" };
  return { cls: "theme-generic", label: "Any (theme-driven)" };
};

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const cards = manifest
  .map((entry) => {
    const bareName = entry.id.replace(/^Gallery-/, "");
    // "StampFlashChip" -> registry name "StampFlash", display suffix "chip"
    const registryEntry =
      registry.components.find((c) => c.name === bareName) ??
      registry.components.find((c) => bareName.startsWith(c.name) && !c.name.includes(","));
    if (!registryEntry) {
      console.warn(`  ! no registry entry matches manifest id ${entry.id} - skipping card`);
      return "";
    }
    const suffix = bareName.slice(registryEntry.name.length);
    const displayName = suffix ? `${registryEntry.name} (${suffix.toLowerCase()})` : registryEntry.name;
    const pill = THEME_PILL(registryEntry.theme);
    const searchStr = [displayName, ...(registryEntry.tags || []), registryEntry.category]
      .join(" ")
      .toLowerCase()
      .replace(/"/g, "");

    return `  <div class="item" data-search="${searchStr}">
    <video src="../out/gallery/${bareName}.mp4" autoplay loop muted playsinline></video>
    <div class="body">
      <span class="theme-pill ${pill.cls}">${pill.label}</span>
      <div class="name">${escapeHtml(displayName)}</div>
      <div class="file">${escapeHtml(registryEntry.file)}</div>
      <div class="desc">${escapeHtml(registryEntry.description)}</div>
      <div class="when"><b>Use when:</b> ${escapeHtml(registryEntry.whenToUse)}</div>
      <div class="tags">${(registryEntry.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
    </div>
  </div>`;
  })
  .join("\n\n");

const htmlPath = path.join(ROOT, "design/component-gallery.html");
const html = readFileSync(htmlPath, "utf8");
const START = "<!-- GALLERY_CARDS_START -->";
const END = "<!-- GALLERY_CARDS_END -->";
const startIdx = html.indexOf(START);
const endIdx = html.indexOf(END);
if (startIdx === -1 || endIdx === -1) {
  console.error(`Error: could not find ${START} / ${END} markers in design/component-gallery.html`);
  process.exit(1);
}
const newHtml = html.slice(0, startIdx + START.length) + "\n\n" + cards + "\n\n  " + html.slice(endIdx);
writeFileSync(htmlPath, newHtml);

console.log(`Done - ${manifest.length} components in the gallery. Open design/component-gallery.html to view.`);
