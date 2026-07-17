# ContentForge v4 — Component Governance

> **Governs the legacy `Engine.*` library specifically** (see
> `docs/V4_COMPONENT_LIBRARY.md`), not the current default `PAPER_THEME`
> system (`src/components/paper.tsx`, `docs/COMPONENT_REGISTRY.md`).

This document defines **how the component library lives and grows**.

It exists to prevent bloat, enforce modularity, and keep every component earn its place.

---

## 1. The First Law

**A component must explain one system concept clearly.**

- If a component's purpose cannot be stated in one sentence → does not belong in the library.
- If the same concept can be explained by composing existing components → compose, don't create.
- Example: `Pool(8)` covers all "N identical resources" use cases. No separate `WorkerPool`, `DbPool`, `ThreadPool`.

---

## 2. The Addition Workflow

Before any new component enters the library, run this checklist:

### Gate 1 — Is it genuinely new?
```
Does an existing component already cover this?
  │
  ├─ Yes → Can it be extended with a prop instead?
  │         (e.g. Pool with different slot shapes, not a new component)
  │
  └─ No → Proceed to Gate 2
```

### Gate 2 — Is it a primitive or a composition?
```
Can it be built from existing components inside a single video file?
  │
  ├─ Yes → Keep it in the video code, not the library.
  │         Export from the video file, not from Engine.*
  │
  └─ No → Proceed to Gate 3 (it earns library membership)
```

### Gate 3 — Does it have clear props + defaults?
```
- Every prop is optional (sensible defaults for everything).
- At minimum: position, color, startDelay, label.
- Animated entry is built in, not left to the caller.
- No prop has ambiguous behaviour.
```

### Gate 4 — Is it documented for reuse?
```
- Add to V4_COMPONENT_LIBRARY.md: component name, purpose, props table.
- Each slide in V4LibraryDemo gets one new Sequence + SlideX component.
- Usage example in the doc shows minimal config + full config.
```

**A component only exists in `Engine.*` after passing all four gates.**

---

## 3. File Organisation (No Exceptions)

```
src/components/
├── primitives.tsx   — Geometric shapes only: Rect, Circle, Arrow, Line, Text, Code.
│                      No business logic. No domain concepts.
│
├── animations.tsx   — Animation wrappers only: Fade, Slide, Scale, FlowLine, FillUp.
│                      No rendered output except what wraps children.
│
├── structures.tsx   — System concepts: Pool, Queue, LoadBalancer, Database, Cache.
│                      Built from primitives or SVG, not from other structures.
│
├── data-viz.tsx     — Data displays: Gauge, Counter, StackChart, ProgressBar.
│                      Pure visualisation. No system semantics.
│
├── brand.tsx        — Identity: IntroCard, OutroCard, HookSlide, SectionDivider.
│                      Configurable via BrandTheme. Used at video boundaries.
│
├── templates.tsx    — Slide layout templates (legacy). New layouts go here or in
│                      the video file depending on reuse potential.
│
├── composition.tsx  — Series, Parallel, Loop (legacy sequencing).
│
└── engine.tsx       — Aggregator only. Imports + re-exports. No new logic.
```

**Rule: If a new component doesn't clearly fit one of the above files, it goes in the video file. Not a new file.**

New files are only added when a distinct category emerges with 3+ components.

---

## 4. The Rationality Test

Before adding, ask three questions:

1. **Will I use this in ≥3 different videos?**
   - Yes → Library-worthy.
   - No → Write it inline in the video file.

2. **Does it need its own file?**
   - 1 component → Goes into an existing file or the video file.
   - 2 components → Goes into an existing file.
   - 3+ components → May warrant a new file (but only if no existing file fits).

3. **Does this duplicate or overlap an existing component?**
   - Overlap → Extend the existing component with a prop. Never fork.
   - Duplicate → Reject. Use existing.

---

## 5. The Prop Contract

Every library component must support these props:

```ts
interface ComponentContract {
  position?: Point;    // Default: center
  color?: string;      // Default: primary accent
  startDelay?: number; // Default: 0
  label?: string;      // Default: sensible empty or hidden
}
```

Additional props are fine, but these four must always exist.
This guarantees any component can be dropped into any slide and compose correctly.

Exception: `IntroCard`, `OutroCard`, `HookSlide`, `SectionDivider` operate at video-boundary level and use `brand?: Partial<BrandTheme>` instead of individual color/label props.

---

## 6. Maintenance Rules

- **No dead components.** If a component goes unused for 3 months, flag and remove it.
- **No copy-paste variants.** Two components that differ only by a shape → merge with a `variant` prop.
- **No magic numbers.** Every numeric value must have a named constant or comment explaining why.
- **No inline styles in video files** for core concepts. Those belong in the library.
- **Demo must always pass.** `V4LibraryDemo` must render without errors after every component addition.

---

## 7. How to Build a New Component (Step-by-Step)

When a video calls for a visual that doesn't exist yet:

1. **Check the library** — Search `Engine.*` exports. Search `structures.tsx`, `data-viz.tsx`, etc.
2. **Build inline first** — Create the component in the video file. Use it in one video.
3. **Evaluate after the video** — Only if it passes Gates 1-4, extract to the library.
4. **Integrate** — Move to the correct file, add to `Engine.*`, add to demo, add to docs.
5. **Verify** — `npx remotion studio` → `V4LibraryDemo` renders correctly.

---

## 8. The Vow

**The library must never grow faster than the videos using it.**

Every component must earn its place through use.
Zero speculative components.
Zero "this might be useful someday" components.

If you cannot point to a video that uses it, it does not belong here.
