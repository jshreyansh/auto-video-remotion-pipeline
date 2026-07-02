# ContentForge v4 — Pipeline HLD (Draft for Discussion)

---

## 1. Workflow (User-Facing)

```
MORNING CONVO          AFTERNOON
┌──────────┐         ┌──────────────────┐
│ Discuss   │ ─────→ │ I write script   │
│ topic     │         │ + hook + slide   │
│ + angle   │         │ breakdown        │
└──────────┘         └──────┬───────────┘
                            ↓
                    ┌──────────────────┐
                    │ You review &     │
                    │ approve script   │
                    └──────┬───────────┘
                            ↓
                    ┌──────────────────┐
                    │ Pipeline builds  │
                    │ visuals + audio  │
                    │ + renders video  │
                    └──────┬───────────┘
                            ↓
                    ┌──────────────────┐
                    │ You review video │
                    │ → fix request    │
                    │ → final render   │
                    └──────────────────┘
```

---

## 2. Multi-Model Orchestration

```
┌─ SCRIPT & STRUCTURE ──────────────────────────┐
│ Model: Gemini / DeepSeek                       │
│ Writes: hook, narration, slide breakdown,      │
│         visual direction per slide             │
└──────────────────────┬────────────────────────┘
                       ↓
┌─ SLIDE VISUALS (per slide) ───────────────────┐
│ Model: Gemini Imagen 3                         │
│ Input: "server rack with glowing connections"  │
│ Output: 1080×1920 image for slide background   │
│ Uses: gemini-assets.sh (existing)              │
└──────────────────────┬────────────────────────┘
                       ↓ (optional)
┌─ VIDEO CLIPS ─────────────────────────────────┐
│ Model: Grok / Veo 2                           │
│ For slides needing motion (e.g. data flowing) │
│ Generates short clips composited into frame   │
└──────────────────────┬────────────────────────┘
                       ↓
┌─ VOICEOVER ───────────────────────────────────┐
│ Engine: Cartesia (sonic-2) with voice cloning │
│ Rate: natural (not 200)                        │
│ Per-slide TTS → exact frame sync              │
└──────────────────────┬────────────────────────┘
                       ↓
┌─ COMPOSITION ─────────────────────────────────┐
│ Remotion assembles:                            │
│   Background image/video  +                    │
│   Component overlays (diagrams, labels)  +     │
│   Brand elements (intro, outro, transitions)   │
│   Synced voiceover                             │
└──────────────────────┬────────────────────────┘
                       ↓
                    final.mp4
```

---

## 3. First-Principles Elements Library

Everything visual decomposes to these primitives:

### 3A. Geometric Primitives
| Component | Purpose |
|-----------|---------|
| `VideoRect` | Boxes — systems, servers, modules, cards |
| `VideoCircle` | Nodes, points, states, entities |
| `VideoLine` | Connections, separators, timelines |
| `VideoArrow` | Flow direction, data movement, cause→effect |
| `VideoDiamond` | Decision points, branches |
| `VideoCurve` | Non-linear flows, organic paths |

### 3B. Structural Components (composed from primitives)
| Component | What it explains |
|-----------|-----------------|
| `ProcessStep` | One stage in a pipeline (icon + label + state) |
| `ProcessFlow` | Horizontal/vertical chain of ProcessSteps |
| `SystemBox` | A bounded system with internal components |
| `Pool` | N identical resources (DB connections, workers) |
| `Queue` | Items waiting + entering + leaving animation |
| `LoadBalancer` | Distributing requests to workers |
| `Database` | Stylized DB cylinder with read/write indicators |
| `Cache` | Fast-access storage layer |
| `Timeline` | Sequence of events over time |
| `Comparison` | Side-by-side (before/after, approach A vs B) |

### 3C. Data Visualization
| Component | Purpose |
|-----------|---------|
| `BarChart` | Comparison of values |
| `Gauge` | Utilization %, thresholds (green/yellow/red) |
| `Counter` | Animated number counting up |
| `ProgressBar` | Fill animation (loading, completion) |
| `StackChart` | Layered composition (memory, time spent) |

### 3D. Animation Primitives
| Animation | What it does |
|-----------|-------------|
| `fadeIn` | Opacity 0→1 |
| `slideIn` | Element enters from direction |
| `pulse` | Gentle scale oscillation (attention) |
| `flowLine` | Dots moving along a path (data flowing) |
| `fillUp` | Bar fills from 0 to target (utilization) |
| `counterUp` | Number animates from 0 to value |
| `cycleColors` | State cycling (idle→busy→error) |
| `staggerIn` | Children appear one by one |

### 3E. Brand & Narrative Components
| Component | Purpose |
|-----------|---------|
| `IntroCard` | 3-5s animated logo + title + subtitle |
| `OutroCard` | Key takeaway + call to action |
| `HookSlide` | Opening question / bold statement |
| `SectionDivider` | Transition between segments |
| `AttributionBar` | Footer with source/channel info |

### Slide Layout Templates
| Layout | Used when |
|--------|-----------|
| `FullBleed` | Dramatic background image/video, text overlay |
| `SplitLeft` | Diagram on left, text on right |
| `SplitRight` | Text on left, diagram on right |
| `DiagramFull` | Full-screen visual with annotation callouts |
| `BottomBar` | Visual takes 70%, text at bottom 30% |
| `TopTitle` | Title at top, visual below (current pattern) |

---

## 4. Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERFACE                       │
│  Morning: topic discussion → Script generation          │
│  Afternoon: review video → fix → approve                │
└────────────────────────┬────────────────────────────────┘
                         │ "explain DB pool queue"
                         ▼
┌─────────────────────────────────────────────────────────┐
│              ORCHESTRATOR (make_db_pool.sh evolved)      │
│                                                         │
│  1. Generate Script + Slide Breakdown (Gemini/DS)       │
│     → narration.txt, SLIDE_TITLES[], visual notes       │
│                                                         │
│  2. Generate Visual Assets                              │
│     → Imagen 3 for slide backgrounds                    │
│     → Veo 2 / Grok for video clips (if needed)          │
│                                                         │
│  3. Generate Voiceover (Cartesia sonic-2)                │
│     → per-slide TTS → measure → patch frame counts      │
│                                                         │
│  4. Compose in Remotion                                 │
│     → Select layout per slide (from visual notes)       │
│     → Place component overlays (pools, queues, arrows)  │
│     → Apply brand intro/outro/transitions               │
│     → Apply animations                                  │
│                                                         │
│  5. Render + Merge Audio                                │
│     → final.mp4                                         │
└─────────────────────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│              COMPONENT LIBRARY (reusable)                │
│                                                         │
│  primitives/        structures/         layouts/        │
│  ├─ VideoRect       ├─ ProcessFlow      ├─ FullBleed    │
│  ├─ VideoCircle     ├─ Pool             ├─ SplitLeft    │
│  ├─ VideoArrow      ├─ Queue            ├─ SplitRight   │
│  ├─ VideoLine       ├─ Timeline         ├─ DiagramFull  │
│  ├─ VideoText       ├─ LoadBalancer     ├─ BottomBar    │
│  ├─ VideoDiamond    ├─ Database         └─ TopTitle     │
│  └─ VideoCurve      ├─ Comparison                       │
│                      └─ Cache            brand/          │
│  animations/                           ├─ IntroCard     │
│  ├─ fadeIn          data-viz/          ├─ OutroCard     │
│  ├─ slideIn         ├─ BarChart        ├─ HookSlide     │
│  ├─ flowLine        ├─ Gauge           └─ color scheme  │
│  ├─ counterUp       ├─ Counter                           │
│  ├─ pulse           └─ ProgressBar                       │
│  └─ staggerIn                                            │
└─────────────────────────────────────────────────────────┘
```

---

## 5. Brand Strategy (My Suggestion)

### Keep it light, consistent, non-intrusive

**Intro (3-4s):**
- Animated logo mark + "StudioOS" or channel name
- Video title fades in below
- Same animation curve every time

**Outro (4-5s):**
- Key takeaway text
- "Follow for more system deep-dives"
- Logo + social handle

**Visual Language:**
- Color palette: 3 accent colors (pick 2 primaries + 1 highlight)
- Glass panels: consistent blur + border style
- Progress bar: always bottom, accent-colored
- Font: consistent stack (Inter/system sans)

**Hook Structure (first 5-10s of every video):**
- Bold question or counter-intuitive statement
- Pause (1s) — lets it land
- "Here's how it actually works"

This is lightweight enough to not dominate each video but consistent enough to be recognizable.

---

## 6. Questions for You

Before I refine this into a build plan:

1. **Script generation** — Do you want me to write scripts manually each time (discuss → I write → you review), or do you want the pipeline to auto-generate scripts from a topic + angle?

2. **Component library** — Should I start building the missing components now (`Pool`, `Queue`, `ProcessFlow`, `Gauge`, `Timeline`, etc.) so they're ready for the next video?

3. **Brand assets** — Do you have a logo/color palette already, or should we pick one?

4. **Voice cloning** — Do you want a specific voice identity cloned via Cartesia, or is Samantha (default) fine for now?

5. **First build target** — Should the DB Pool Queue video be the first v4 production test, with proper components + multi-model orchestration?
