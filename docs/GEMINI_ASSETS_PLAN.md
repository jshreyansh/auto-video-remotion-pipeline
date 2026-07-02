# Gemini Asset Generation — Architecture Plan

## Goal

Replace hand-coded SVG/div diagrams with Gemini-generated cinematic images (and later videos) as the base visual layer per slide. The existing UI elements — title, subtitle, progress bar, animated cards — stay exactly as-is and float on top. The result: a cinematic video rather than an animated infographic.

---

## Render Layer Stack (per scene)

```
z:40  Progress bar               ← unchanged
z:30  Subtitle box               ← unchanged
z:20  Title + Header             ← unchanged
z:10  Scene zone
        z:3  Animated cards/labels/diagrams  ← unchanged
        z:2  Dark vignette overlay           ← new (readability)
        z:1  Gemini image (full bleed)       ← new
z:0   BG gradient                ← unchanged (fallback if no asset)
```

The scene zone is already isolated from overlays. Injecting Gemini images = adding two sublayers inside z:10. Everything else untouched.

---

## New Pipeline Order

```
narration.txt
    ↓
tts-slides.sh        → per-slide WAVs + SLIDE_FRAMES    (done)
    ↓
gemini-assets.sh     → per-slide images                 ← NEW
    ↓
patch TSX            → SLIDE_FRAMES + ASSET_PATHS[]
    ↓
remotion render      → compositions use <Img> + overlays
    ↓
ffmpeg merge         → final.mp4
```

---

## New Files to Build

### 1. `gemini-assets.sh`

Same pattern as `tts-slides.sh`:
- Reads `<narration.txt>` (one slide per line)
- Calls **Imagen 3** via Vertex AI (`imagen-3.0-generate-001`) for each slide
- Saves to `public/generated/<prefix>-NN.jpg`
- Prints `ASSET_PATHS=["public/generated/ikul-00.jpg", ...]` to stdout

```bash
# Usage (capture output):
NEW_PATHS=$(bash gemini-assets.sh <narration.txt> <prefix> <prompt-style>)

# Required env:
GOOGLE_CLOUD_PROJECT=project-d05022ca-681a-4b39-bfc
GOOGLE_CLOUD_LOCATION=us-central1
```

Calls Vertex AI REST API with gcloud access token. Each request:
```json
{
  "instances": [{
    "prompt": "<slide-specific prompt> + <style suffix>"
  }],
  "parameters": {
    "sampleCount": 1,
    "aspectRatio": "9:16",
    "safetyFilterLevel": "block_few",
    "personGeneration": "allow_adult"
  }
}
```

### 2. `src/components/SceneBackground.tsx`

Shared Remotion component wrapping any scene:

```tsx
import { Img, staticFile, interpolate } from "remotion";

interface SceneBackgroundProps {
  assetPath?: string;   // e.g. "generated/ikul-00.jpg"
  sf: number;           // slide-local frame
  dur: number;          // total frames for this slide
  children: React.ReactNode;
}

export const SceneBackground: React.FC<SceneBackgroundProps> = ({
  assetPath, sf, dur, children
}) => {
  const imgOpacity = interpolate(sf, [0, 20], [0, 0.55], clamp);

  return (
    <AbsoluteFill>
      {/* z:1 — Gemini image, full bleed, dimmed */}
      {assetPath && (
        <Img
          src={staticFile(assetPath)}
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover",
            opacity: imgOpacity,
          }}
        />
      )}

      {/* z:2 — vignette for readability */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 50% 40%, transparent 30%, rgba(5,10,26,0.75) 100%)",
        zIndex: 2,
      }} />

      {/* z:3 — existing animated scene content */}
      <div style={{ position: "relative", zIndex: 3, width: "100%", height: "100%" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
```

### 3. `ASSET_PATHS[]` array in each TSX

Added at the top alongside `SLIDE_FRAMES`, auto-patched by `make_*.sh`:

```tsx
// Auto-patched by make_ikul.sh — do not edit manually
const ASSET_PATHS = [
  "generated/ikul-00.jpg",
  "generated/ikul-01.jpg",
  // ...
];
```

`make_ikul.sh` patch line:
```bash
sed -i '' "s|^const ASSET_PATHS = \[.*\];|const ASSET_PATHS = $NEW_PATHS;|" ikul-education.tsx
```

---

## `make_ikul.sh` — Updated Steps

```
Step 1: TTS per slide       (tts-slides.sh)        → SLIDE_FRAMES + narration.wav
Step 2: Generate images     (gemini-assets.sh)      → ASSET_PATHS + public/generated/
Step 3: Patch TSX           (sed)                   → SLIDE_FRAMES + ASSET_PATHS updated
Step 4: Remotion render     (npx remotion render)   → out/ikul_video.mp4
Step 5: ffmpeg merge        (ffmpeg)                → out/ikul_final.mp4
```

---

## Prompt Strategy — I-Kul Reference

Every prompt ends with this consistent suffix to keep all 10 slides looking like the same film:

> *cinematic, dark deep blue background (#050a1a), photorealistic, no text, no UI elements, 9:16 portrait format, dramatic rim lighting, shallow depth of field*

| # | Slide Title | Image Prompt |
|---|---|---|
| 0 | THE PROBLEM | Extreme macro close-up of a human eye with red blood vessels visible, glistening cornea, single tear forming |
| 1 | COMMON TRIGGERS | Dust particles floating in sunlight, cigarette smoke wisps, glowing screen light — split-light triptych composition |
| 2 | MEET I-KUL | Clean pharmaceutical product shot of a small eye drops bottle on a reflective dark glass surface, cyan backlight halo |
| 3 | 4 INGREDIENTS | Abstract molecular lattice with four glowing crystalline orbs in distinct colours — blue, green, orange, white |
| 4 | FIGHTS REDNESS | Microscopic cross-section of blood vessels, left side dilated and red, right side constricted and clear, smooth gradient transition |
| 5 | COOLING RELIEF | Fresh mint leaves and ice crystals suspended mid-air, cool blue mist drifting, backlit |
| 6 | HOW TO APPLY | Close-up of a person tilting their head back, holding an eye drops bottle above their eye, soft clinical overhead lighting |
| 7 | DOSAGE GUIDE | Minimal medical composition: an analogue clock, a small calendar, and a dropper bottle arranged symmetrically on dark marble |
| 8 | PRECAUTIONS | Contact lens case half-open, a yellow warning triangle, clean medical still life on matte dark surface |
| 9 | SEE A DOCTOR | Ophthalmologist examining a patient with a slit-lamp biomicroscope, warm clinic bokeh background |

---

## Veo 2 (Video Backgrounds) — Phase 2

`SceneBackground` will detect asset type by extension and swap `<Img>` for Remotion's `<OffthreadVideo>`:

```tsx
{assetPath?.endsWith(".mp4") ? (
  <OffthreadVideo src={staticFile(assetPath)} style={...} muted loop />
) : (
  <Img src={staticFile(assetPath)} style={...} />
)}
```

Best slides for motion video (highest visual impact):
- Slide 0 — eye with pulsing veins (already animated in code, video would be richer)
- Slide 5 — cooling mist drifting
- Slide 6 — applying drops (realistic motion)

`gemini-assets.sh` will accept a `--veo` flag to generate video clips for specific slide indices.

---

## What Does NOT Change

| Component | Changed? |
|---|---|
| `tts-slides.sh` | No |
| `cartesia-tts.sh` | No |
| Subtitle box overlay | No |
| Title + header overlay | No |
| Progress bar | No |
| `SLIDE_FRAMES` patching | No |
| Per-slide animation logic | No |
| ffmpeg merge step | No |
| `.env` / credential setup | Adds `GOOGLE_CLOUD_PROJECT` + `GOOGLE_CLOUD_LOCATION` |

---

## Credentials Needed

```bash
# Add to .env
GOOGLE_CLOUD_PROJECT=project-d05022ca-681a-4b39-bfc
GOOGLE_CLOUD_LOCATION=us-central1
# gcloud must be authenticated:
# gcloud auth application-default login
```

`gemini-assets.sh` gets its access token via `gcloud auth print-access-token` at runtime — no static key stored.
