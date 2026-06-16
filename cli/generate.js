#!/usr/bin/env node

/**
 * Video Generation Engine CLI
 * Phase 3: Automation
 * 
 * Usage:
 *   node cli/generate.js "What is an API?"
 *   node cli/generate.js "How AI Works" --style educational
 *   node cli/generate.js "What is Blockchain?" --preview
 */

import { parsePromptToDSL } from "../src/dls/parser.js";
import { resolveDSLToComponents } from "../src/dls/resolver.js";
import { VideoDSL } from "../src/dls/schema.js";
import fs from "fs";
import path from "path";

const args = process.argv.slice(2);

if (args.length === 0) {
  console.log(`
🎬 Video Generation Engine CLI

Usage:
  node cli/generate.js <prompt> [options]

Options:
  --style <style>     Theme: educational, startup, dark, tech (default: educational)
  --format <format>  Format: portrait, landscape (default: portrait)
  --preview          Open Remotion preview instead of rendering
  --output <path>     Output file path (default: out/video.mp4)

Examples:
  node cli/generate.js "What is an API?"
  node cli/generate.js "How AI Works" --style dark --format landscape
  node cli/generate.js "Explain Neural Networks" --preview
  `);
  process.exit(0);
}

// Parse arguments
const prompt = args[0];
let style = "educational";
let format = "portrait";
let preview = false;
let outputPath = "out/video.mp4";

for (let i = 1; i < args.length; i++) {
  if (args[i] === "--style" && args[i + 1]) {
    style = args[i + 1];
    i++;
  } else if (args[i] === "--format" && args[i + 1]) {
    format = args[i + 1];
    i++;
  } else if (args[i] === "--preview") {
    preview = true;
  } else if (args[i] === "--output" && args[i + 1]) {
    outputPath = args[i + 1];
    i++;
  }
}

console.log(`
🎬 Video Generation Engine
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Prompt: "${prompt}"
Style: ${style}
Format: ${format}
${preview ? "Mode: PREVIEW" : `Output: ${outputPath}`}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`);

// Generate DSL from prompt
console.log("📝 Parsing prompt to DSL...");
const dsl = parsePromptToDSL(prompt, {
  style: style as any,
  duration: format === "portrait" ? 1080 : 720,
  fps: 30,
  resolution: format === "portrait" 
    ? { width: 1080, height: 1920 }
    : { width: 1920, height: 1080 }
});

console.log(`✅ Generated ${dsl.scenes.length} scenes`);

// Save DSL to file for debugging
const dslPath = "out/generated-dsl.json";
fs.mkdirSync("out", { recursive: true });
fs.writeFileSync(dslPath, JSON.stringify(dsl, null, 2));
console.log(`📄 DSL saved to ${dslPath}`);

// If preview mode, show what would happen
if (preview) {
  console.log(`
🎯 Preview Mode
To preview in browser, run:
  npx remotion studio src/generated-video.tsx

Or use the full demo:
  npx remotion preview full-dsl-demo.tsx
  `);
} else {
  console.log(`
🎬 Rendering Video...
Run: npx remotion render full-dsl-demo.tsx FullDSL --out-dir out
  `);
}

console.log(`
✅ Done! The DSL has been generated.
Next step: Render the video with Remotion.
`);