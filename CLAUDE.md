# Claude Code — project entry point

This repo keeps its agent-facing instructions in plain markdown/JSON so any
coding agent can use them, not just Claude — see the top of `README.md`:

1. `docs/PRODUCTION_WORKFLOW.md` — the stage-by-stage production process.
2. `docs/ASSET_SOURCING.md` — rules for real people/logos/screenshots, B-roll.
3. `LIBRARY/component-registry.json` + `docs/COMPONENT_REGISTRY.md` — every
   reusable visual component, searchable, with "when to use" guidance, and
   a pointer to `design/component-gallery.html`, the live browsable preview
   of the whole library. Check before building something new.
4. `README.md` itself — repo setup, an older slide-based video style, shared
   code patterns.

This file exists so Claude Code auto-loads that context every session. Add
new project-wide instructions to the docs above, not here, so they stay
usable by any agent.
