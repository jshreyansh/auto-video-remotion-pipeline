# ContentForge v4 — Component Library

> **Superseded as the default system** (confirmed 2026-07-17): only
> `broll-blueprint.tsx`, `internet-blueprint.tsx`, and `v4-library-demo.tsx`
> still use `Engine.*` — every other current blueprint (32 files) uses the
> `PAPER_THEME` system in `src/components/paper.tsx` instead, documented in
> `docs/COMPONENT_REGISTRY.md` (see also `docs/ARCHITECTURE_V4_2026-07-11.md`,
> which is the current architecture reference). This doc stays for the few
> files still on `Engine.*` — don't start new videos from it.

## Status: ✅ BUILT — 20 New Components

Built on 2026-07-01 as part of the v4 pipeline upgrade.

---

## Component Index (Engine.*)

### Structural (6)
| Component | What it shows |
|-----------|---------------|
| `Engine.Pool` | N identical resources with occupancy (DB pool, worker pool) |
| `Engine.Queue` | Items waiting + entering + leaving with status colors |
| `Engine.LoadBalancer` | Incoming requests distributed to backends with animated flow |
| `Engine.Database` | Stylised DB cylinder with read/write indicators & pulse |
| `Engine.Cache` | Fast-access storage with hit rate, capacity & scanning line |
| `Engine.SystemBox` | Bounded system container with title bar & internals |

### Data Visualization (4)
| Component | What it shows |
|-----------|---------------|
| `Engine.Gauge` | Semicircular utilisation meter with color thresholds |
| `Engine.Counter` | Animated counting number with monospace font |
| `Engine.ProgressBar` | Horizontal fill bar with shimmer animation |
| `Engine.StackChart` | Layered composition bar with legend & percentages |

### Brand & Narrative (6)
| Component | What it shows |
|-----------|---------------|
| `Engine.IntroCard` | 3-5s animated intro — logo glow, title slide, progress bar |
| `Engine.OutroCard` | Takeaway + CTA + logo (end card) |
| `Engine.HookSlide` | Opening question/statement with pulse animation |
| `Engine.SectionDivider` | Segment transition — number, line, title |
| `Engine.AttributionBar` | Footer bar with text, icon, logo |
| `Engine.DEFAULT_BRAND` | Brand theme config (colors, fonts, logo text) |

### Animation Primitives (5)
| Component | What it does |
|-----------|--------------|
| `Engine.FlowLine` | Animated dots flowing along a line (data pipe) |
| `Engine.CounterUp` | Numeric counter animation (spring-eased) |
| `Engine.FillUp` | Container fill from any direction |
| `Engine.CycleColors` | Color cycling over time (state indicator) |
| `Engine.StaggerIn` | Items appear one by one (fade/slide/scale/blur) |

### Existing (carried forward)
- `Engine.ConceptBox` — Icon + concept with glow
- `Engine.ProcessSteps` — Numbered step list with stagger
- `Engine.DataFlow` — Input → Process → Output with animated dot
- `Engine.ComparisonBox` — Side-by-side comparison
- `Engine.Timeline` — Event sequence
- `Engine.IconCluster` — Grid of labeled icons
- `Engine.PexelsImage` — Image with multiple animation styles

---

## File Layout
```
src/components/
├── primitives.tsx    — Geometric: Rect, Circle, Arrow, Text, BarChart, Code
├── animations.tsx    — Animation wrappers: Fade, Slide, Scale, FlowLine, etc.
├── structures.tsx    — v4: Pool, Queue, LoadBalancer, Database, Cache, SystemBox
├── data-viz.tsx      — v4: Gauge, Counter, StackChart, ProgressBar
├── brand.tsx         — v4: IntroCard, OutroCard, HookSlide, SectionDivider, AttributionBar
├── templates.tsx     — Slide layout templates (legacy)
├── composition.tsx   — Series, Parallel, Loop (legacy)
└── engine.tsx        — Central aggregator, re-exports everything as Engine.*
```

---

## Usage Pattern
```tsx
import { Engine } from "./components/engine";

// In a Remotion component:
<AbsoluteFill style={{backgroundColor: "#000"}}>
  <Engine.Pool poolSize={8} activeCount={5} />
  <Engine.Gauge value={72} label="CPU" />
</AbsoluteFill>
```

## Demo
`npx remotion studio` → select `V4LibraryDemo` to see all components in action.
