# What this repo actually is right now

Two fundamentally different things are welded into one flat `src/` tree:

1. **An engine** — a Remotion rendering framework: 5 visual themes, a caption-timing system, a typed pipeline methodology (Brief→Script→ShotPlan→Build→Verify→Ship), legal/sourcing discipline, and publish automation.
2. **Content** — 183 individual video blueprint files, one per video this specific channel has ever shipped, plus that channel's narration scripts, voice IDs, IG/YouTube account IDs, and ~1.6GB of that channel's actual rendered media, committed straight into git.

Nothing currently distinguishes these at the directory level. A stranger cloning this repo to make *their own* videos would inherit someone else's 183 videos, someone else's account IDs, and someone else's back-catalog media before writing a single line of their own.

That's the root problem everything else below traces back to.

## Why it's shaped this way (the reasoning, charitably)

This was never built as a product — it was built as a conversational tool operated by one person through an AI agent, and it evolved by accretion, one video at a time, with no "cut a v1.0" moment that forced a public API design:

- **`PRODUCTION_WORKFLOW.md` says outright**: *"one generalist agent playing every role serially in one conversation"* — the docs are an operating manual for an LLM with full context of past incidents, not a spec a new engineer or a CLI could execute cold. That's a completely reasonable choice for how you've been working. It's just incompatible with "someone else picks this up."
- **The theme system forked organically** as aesthetic directions got explored — 5 themes exist (`GLASS_THEME`, `SIGNAL_THEME`, `TERMINAL_THEME`, `CINEMATIC_THEME`, `PAPER_THEME`), but the registry itself labels 3 of them `"legacy"` / `"explored, not chosen"` / `"explored, chosen then un-chosen"`. Nothing ever gets deleted, so dead code and registry entries just accumulate.
- **Verify scripts got added reactively**, right after specific bugs shipped — `check-caption-word-counts.py` and `check-music-licenses.py` both have docstrings citing real incidents (a Content-ID block that killed 11 YouTube uploads; silent caption desync). Great instinct. But neither is wired into anything — no CI, no git hook, no npm script. They only help if someone remembers the docs say to run them.
- **Publishing automation lives in n8n's GUI** because that was fastest to build interactively — which means the actual "how does a video get published" logic isn't in version control at all. It's a local SQLite database on one machine. The repo only has the env-var plumbing *around* calling it.
- **183 blueprints sit flat in `src/`** because that's where Remotion expects compositions, and nobody moved them once the count grew from 5 to 183.

## The concrete gaps (facts, not vibes)

| Area | Current state |
|---|---|
| **Type safety** | No `tsconfig.json` exists at all, despite TypeScript being a dependency. There is no way to even run `tsc --noEmit` today. |
| **Tests / CI** | Zero test files anywhere. No `.github/workflows`. No lint/format config. |
| **The typed pipeline spec** | `src/shot-plan.ts` is a genuinely well-designed typed spec (`ShotPlan`, `Shot`, `AssetRef`, `BeatCarrier`) — and it's **completely unused**. No blueprint imports it. It's aspirational dead code. |
| **Theme contract** | Two *incompatible* `Theme` interfaces exist (`modcontv2.tsx`'s, used by 10 files; `primitives.tsx`'s, orphaned, different shape). No single contract themes are checked against. |
| **Component registry** | `LIBRARY/component-registry.json` (130 components) is hand-maintained by convention ("add an entry in the same change") — nothing enforces it stays in sync with actual exports. |
| **Monolithic files** | `paper.tsx` is 1,847 lines / 36 exports. `engine.tsx` is 1,967 lines. Backgrounds, stamps, charts, photo treatments, and SFX helpers are all undifferentiated in one file each. |
| **Git health** | 11 commits total despite months of work; 91 files currently uncommitted again. `.git` is 1.4GB because `public/video/` (1.3GB) and `public/audio/` (334MB) are force-tracked overrides in `.gitignore`. |
| **Scripts hygiene** | 60 files in `scripts/`; 31 of them (52%) are one-off per-video narration `.txt` files sitting flush against the 29 actually-reusable infra scripts. |
| **Publish portability** | Scripts correctly read `IG_USER_ID`/`CLIP_LANE_WORKFLOW_ID`/etc. from `.env` (good instinct) — but `.env.example` ships this account's *real* workflow ID, port, and base URL pre-filled, not placeholders. The n8n workflow graphs themselves aren't exported anywhere in the repo. |
| **Operator surface** | The only "interface" to this system is an AI agent reading `.claude/skills/make-video/SKILL.md`. There is no human-typeable `make-video` or `publish-video` command. `package.json` only has `dev`/`render`/`preview`/`help` — raw Remotion passthroughs. |

## What a properly structured, extensible version looks like

The organizing principle: **separate engine from content, and separate "what an agent can improvise" from "what a CLI can execute deterministically."**

```
/
├── packages/
│   ├── engine-core/         # ONE canonical Theme interface + shared primitives +
│   │                        # KineticCaption + the ShotPlan types, ACTUALLY consumed
│   │                        # by the Build stage instead of sitting unused
│   ├── theme-paper/         # PAPER_THEME, split by concern: background.tsx, 
│   │                        # stamps.tsx, charts.tsx, photo-treatments.tsx, sfx.tsx —
│   │                        # instead of one 1,847-line file
│   ├── theme-cinematic/     # same treatment for CINEMATIC_THEME
│   ├── themes-experimental/ # GLASS/SIGNAL/TERMINAL either deleted outright or moved
│   │                        # here with an explicit "unmaintained" README, not left
│   │                        # silently in the main registry
│   ├── clip-lane/           # already fairly clean — formalize as its own package
│   ├── carousel/            # already close to package-shaped — give it a real
│   │                        # dependency on engine-core instead of a raw `../` reach
│   │                        # across the src/ boundary
│   ├── pipeline-cli/        # THE missing piece — `pipeline new`, `pipeline render`,
│   │                        # `pipeline verify`, `pipeline publish` as real commands.
│   │                        # This is what turns "an agent operates this" into
│   │                        # "a person (or an agent) operates this."
│   └── publish-adapters/    # YouTube/Instagram publish logic AS CODE, with n8n as an
│                            # optional convenience layer on top, not the load-bearing
│                            # and unversioned part
│
├── examples/                # 3-5 well-chosen demo videos per theme/lane, with
│                             # MIT-licensed sample assets — not 183 of one channel's videos
├── content/                 # THIS channel's actual 183 blueprints + narration scripts +
│                             # per-video learnings docs — clearly fenced off as
│                             # "one creator's back-catalog," not core infrastructure
├── docs/
│   ├── guide/                # user-facing: install, quickstart, "add a theme", "add a video"
│   ├── architecture/         # the ADRs, ARCHITECTURE_V4, component governance
│   ├── legal/                # ASSET_SOURCING.md
│   └── postmortems/          # the *_LEARNINGS.md incident writeups — valuable
│                              # history, clearly filed as history
├── .github/workflows/         # typecheck + the two verify-gate scripts + a smoke test
│                              # that renders frame 1 of every registered composition
├── tsconfig.base.json
└── pnpm-workspace.yaml (or turbo.json)
```

Specific mechanism fixes underneath that shape:

- **Pick one `Theme` interface** (the `modcontv2.tsx` one — it's already the de facto standard for 10 files) and make every theme package implement it, checked by the compiler, not by convention.
- **Wire up `shot-plan.ts` for real**, or delete it. Right now it's a well-designed spec nobody uses — that's worse than not having it, because it looks load-bearing and isn't.
- **Turn the two verify scripts into an actual CI gate.** They're currently advisory-only despite being written specifically to prevent recurrence of shipped bugs.
- **Version-control the publishing logic.** Either export the n8n workflows as JSON with a bootstrap-import script, or move the actual publish logic into first-party TypeScript and keep n8n as an optional convenience wrapper — not the only place the real logic lives.
- **Ship a `.env.example` with actual placeholders**, not this account's real IDs.
- **Move the 183 blueprints and their narration scripts out of the shared tree entirely.** This single move is what makes "engine" legible at a glance — right now you can't tell reusable infrastructure from one specific July video without reading filenames closely.
- **Decide what git should carry.** If the engine is what gets open-sourced, 1.6GB of one channel's rendered media doesn't belong in that repo's history — Git LFS, object storage, or a separate private content repo all work; inline `git add` doesn't.
- **Add a real CLI surface.** This is the highest-leverage single change. Right now the "product" is an AI agent plus markdown instructions, and the code is just assets that agent manipulates by hand each time. A thin CLI wrapping the same nine pipeline stages is what makes this something a third party could actually run without an LLM in the loop.

## What's already genuinely well-built, for balance

The `ASSET_SOURCING.md` legal discipline is real engineering rigor most side projects skip entirely. The verify scripts, even unenforced, encode real lessons correctly. The `ShotPlan` type design is good — it's just unused. Publish scripts already parameterize through `.env` instead of hardcoding, which is the right instinct half-finished. The theme abstraction genuinely works for its two live themes; it just was never pruned or given a hard contract.

This is a good *prototype* of the right idea, at the "one more pass to become a product" stage — not a rewrite.
