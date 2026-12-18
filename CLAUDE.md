# Claude Code — project entry point

This repo keeps its agent-facing instructions in plain markdown/JSON so any
coding agent can use them, not just Claude — see the top of `README.md`:

1. `docs/CREATIVE_TASTE_AND_MEMORY.md` — director's editorial, visual, audio, thumbnail, Remotion engineering, and clip-lane taste & shared studio memory (read before making any creative or rendering call).
2. `docs/WORKDESK_TASKS_AND_STATUS.md` — active Content Studio priority order, task board (`T-1`–`T-4`), studio decisions, and cross-laptop quick-start.
3. `docs/PRODUCTION_WORKFLOW.md` — the stage-by-stage production process (plus `.agents/skills/make-video/SKILL.md` for guided production).
4. `docs/ASSET_SOURCING.md` — rules for real people/logos/screenshots, B-roll.
5. `LIBRARY/component-registry.json` + `docs/COMPONENT_REGISTRY.md` — every
   reusable visual component, searchable, with "when to use" guidance, and
   a pointer to `design/component-gallery.html`, the live browsable preview
   of the whole library. Check before building something new.
6. `README.md` itself — repo setup, an older slide-based video style, shared
   code patterns.
7. `docs/CAROUSEL_PIPELINE.md` — the LinkedIn carousel still-image system
   (`src/carousel/`), merged in from a standalone project 2026-07-20.
   Separate composition registry (`src/carousel/carousel-index.tsx`) from
   this repo's video-clip registry (`src/index.tsx`), but shares
   `src/components/paper.tsx` and `public/logos` + `public/people`
   directly — check this doc before touching anything under `src/carousel/`.
8. `docs/CLIP_LANE_WORKFLOW.md`, `docs/PIPELINE_MAP.md`, and `docs/CONTENT_STUDIO_SPEC.md` — clip-lane formula, publishing map, and studio spec.

This file exists so Claude Code auto-loads that context every session. Add
new project-wide instructions to the docs above, not here, so they stay
usable by any agent.

<!-- october:canvas-guide:start -->
# Working in this app (built with October)

This project is built inside **October**, a spatial canvas where each app **screen/route shows up as its own node**. October discovers screens by scanning the route files on disk, so how you structure routes is exactly what the user sees on the canvas.

## One screen = one route file

Give every screen its own route and its own component file, and register each route in the app's router. Use flat, lowercase, hyphenated route paths (e.g. `/sign-up`).

## When the user asks for a flow or multiple screens

Onboarding, a wizard, "a few screens", steps, a set of screens — **create one separate route file per screen.** Never put multiple screens inside a single component: no internal step/pager/carousel state standing in for separate screens, and no extra screen components exported from one file. One screen = one file = one route, so each shows up as its own node on the canvas.

## Dependencies

When you import a new package, add it to `package.json` in the same change (for Expo / React Native, run `npx expo install <pkg>` so it picks a compatible version and writes `package.json` for you). Anything missing from `package.json` disappears on a clean install and crashes the app.

## Working with other agents

If you're connected to October's bus (the october-bus MCP tools), you can bring on helper agents instead of doing everything yourself. When a task splits into independent parts, `add_terminal` (or `add_chat`) with an `agent` for each part — use `isolate:true` when several will touch the same repo — then drive each with `send_to_node` and coordinate via `message_peer`. A spawned agent is auto-connected to you, so you can message it right away; `wait_for_nodes` fans work back in when they finish.
<!-- october:canvas-guide:end -->

## Shared Agent Instructions

The instructions for agents in this folder are in AGENTS.md, which Codex,
OpenCode and Antigravity read directly. Claude Code reads it through this
import:

@AGENTS.md
