---
name: make-video
description: Guided video production - runs a short fixed intake interview, produces ONE consolidated plan (script + typed Shot Plan) for ONE approval, then executes all stages of PRODUCTION_WORKFLOW.md without re-asking between stages. Use when the user wants a new video made from a topic, article, or source link.
---

# make-video — intake → one plan → one approval → execution

The failure mode this skill exists to prevent: video production as an
open-ended conversation, where scope decisions happen mid-build, paid
generations get redone, and the user is asked something at every stage.
Instead: a fixed short interview, one consolidated plan, one approval,
then autonomous execution.

Read `docs/PRODUCTION_WORKFLOW.md` before running this — it is the
underlying process; this skill is its front door, not a replacement.

## Stage A — Intake (keep it under ~6 questions, one message)

Ask, in ONE message (use AskUserQuestion where it fits):

1. **Source** — topic, article URL, or video link this is based on.
2. **Lane** — scripted explainer/story (full pipeline) or clip-lane
   (repurposed footage — then follow `docs/CLIP_LANE_WORKFLOW.md` instead
   of the rest of this skill).
3. **Carrier default** — faceless (graphics-first; the default per
   ARCHITECTURE_V4 §3.1) or avatar-fronted (HeyGen — paid).
4. **Theme** — CINEMATIC_THEME (dark/punchy, default) or PAPER_THEME
   (Vox-style editorial collage). Recommend based on the topic: news/
   drama → cinematic; explainer/how-it-works → paper.
5. **Aspect** — 9:16 (default), 16:9, 1:1.
6. **Anything they already have** — product images, clips of themselves,
   brand assets to feature (hybrid sourcing per ARCHITECTURE_V4 §3.4).

Do NOT ask about anything derivable: fps (30), captions (always),
music (theme default), outro (standard), publish flow (existing n8n).

## Stage B — One consolidated plan

Produce and present ONE artifact containing:

1. **Script** — narration lines, one beat per line, numerals-as-digits
   (per PRODUCTION_WORKFLOW Script stage).
2. **Shot Plan** — a `ShotPlan` object (types in `src/shot-plan.ts`),
   with per-shot: carrier, assets (with provenance plan), component
   timeline, and the `opensWith` visual-coverage answer for the first
   ~10 seconds especially.
3. **Paid-generation list** — every HeyGen/Cartesia/Imagen/Veo call the
   plan needs, flat, so total cost exposure is visible in one place.
4. **Asset list** — what needs sourcing (and from where, per
   `docs/ASSET_SOURCING.md`) plus any named asks of the user (a clip
   only they can shoot, per the hybrid-sourcing escalation).

Present it, ask for approval ONCE. Fold feedback into the plan and
re-present only the diff. Do not start Stage C while `approved` is
false.

## Stage C — Execution (no more questions)

Once approved, run the remaining PRODUCTION_WORKFLOW stages in order —
source assets, generate (paid) only what the plan lists, build the
blueprint from the Shot Plan's timelines, Director Pass against the plan
(each shot's `opensWith` and timeline are now a checklist, not a vibe),
Verify with the standard checklist, then open the render for review.

Interrupt for the user ONLY if: an asset can't be sourced within the
plan's provenance rules, a paid generation fails twice, or something
makes a shot impossible as planned. Otherwise the next message the user
gets is "here's the finished render."

Ship/publish still requires its own explicit go — approval of the plan
is not approval to post.
