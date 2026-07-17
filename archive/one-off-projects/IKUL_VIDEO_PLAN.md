# I-Kul Patient Education Video — Scene Plan
**Pipeline:** ContentForge (Remotion) · Portrait 1080×1920 · 30fps  
**Style:** Dark-tech (navy BG, cyan accent, blue palette)  
**Total Duration:** ~62 seconds · 10 scenes  

---

## Color Palette

| Role | Hex |
|---|---|
| Background | `#050a1a` (deep navy) |
| Primary accent | `#00b4d8` (medical cyan) |
| Light accent | `#90e0ef` (ice blue) |
| Success | `#06d6a0` (teal green) |
| Warning/pain | `#ef476f` (red-pink) |
| Caution | `#ff9500` (orange) |
| Body text | `#ffffff` |
| Muted text | `rgba(255,255,255,0.55)` |
| Card BG | `rgba(0,180,216,0.08)` |
| Card border | `rgba(0,180,216,0.28)` |

**Font:** Geist / system-ui, sans-serif  
**Title:** 38px, 800 weight, UPPERCASE, cyan, letter-spacing 0.14em  
**Subtitle box:** Glass effect, bottom of screen, 32px white text  

---

## Persistent UI Elements

- **Top-left badge:** `I-KUL · INTAS` — cyan pill badge, present every slide
- **Top-right:** Slide counter `1 / 10` in muted text
- **Title:** Below header, uppercase cyan, with thin underline bar
- **Subtitle box:** Bottom 80px, frosted glass, synced subtitle text
- **Progress bar:** 5px cyan gradient bar at very bottom, grows frame-by-frame

---

## Scene-by-Scene Breakdown

---

### Scene 1 — THE PROBLEM
**Duration:** ~6.2s (185 frames)  
**Narration:** *"Your eyes are burning, red, and itchy. Pollution, dust, and screens are taking a toll every single day."*

**Visual: Stylized Eye with Red Veins**
- Large eye (480×230px) centered, white sclera with warm cream tint
- 10 red vein lines radiate from iris outward, each growing in sequentially (stagger: 4 frames apart)
- Eye has a red box-shadow glow pulsing in sync with a 30-frame cycle (scale 1.0 → 1.06 → 1.0)
- Iris: radial gradient blue (deep, realistic)
- Pupil: black circle with catchlight highlight dot

**Below the eye (staggered in at 15, 30, 45 frames):**
- Three symptom chips: `🔴 REDNESS` · `🔥 BURNING` · `😤 ITCHING` — red-bordered rounded pills
- Stat line fades in at frame 60: *"affects* **1 in 4 Indians** *every day"*

**Animation:** Eye glow intensifies as veins grow in. Chips slide up + fade in at stagger.

---

### Scene 2 — COMMON TRIGGERS
**Duration:** ~6.2s (185 frames)  
**Narration:** *"Dust, smoke, pollen, and screen glare. These are the most common triggers causing red, itchy, and watery eyes."*

**Visual: 3×2 Trigger Icon Grid**
- Six cards (210×180px each) in a 3-column grid
- Each card: large emoji icon (56px) + cyan label below
- Cards stagger in sequentially (10 frames apart), each scaling from 0.85 + rising 20px → normal

| Icon | Label |
|---|---|
| 💨 | DUST |
| 🌫️ | SMOKE |
| 🌸 | POLLEN |
| 💻 | SCREENS |
| ☀️ | GLARE |
| 🐾 | PET HAIR |

**Animation:** Each card scales up + fades in with stagger. Cards have cyan border glow.

---

### Scene 3 — MEET I-KUL
**Duration:** ~5.1s (154 frames)  
**Narration:** *"I-Kul by Intas is a trusted ophthalmic solution, clinically formulated for fast, lasting eye relief."*

**Visual: Product Reveal**
- **Bottle graphic** (built from divs): nozzle tip + cap + body with gradient glass effect
- Bottle rises from y+40 → y=0 while fading in
- Cyan glow (box-shadow) pulses stronger as bottle settles

**Brand identity block:**
- `I-KUL` in 64px, 900 weight, cyan, with a cyan text-glow shadow
- `BY INTAS PHARMACEUTICALS` in 22px muted, letter-spaced

**Benefit chips (slide in at frame 50):**
- `⚡ Fast Relief` · `❄️ Cooling` · `✅ Clinically Trusted`
- Cyan-bordered rounded chips in a row

**Animation:** Bottle rises + glows → brand name types in → chips slide up.

---

### Scene 4 — 4 ACTIVE INGREDIENTS
**Duration:** ~5.8s (175 frames)  
**Narration:** *"Four active ingredients work as a team: Phenylephrine, Naphazoline, Menthol, and Camphor, each serving a distinct purpose."*

**Visual: 2×2 Ingredient Cards**
- Four cards in 2-column grid (310×180px each)
- Each card: emoji icon (50px) + ingredient name (22px, colored) + concentration badge + role label

| # | Ingredient | Icon | Concentration | Role | Card accent color |
|---|---|---|---|---|---|
| 1 | Phenylephrine | 🔴 | 0.012% w/v | Vasoconstrictor | Red `#ef476f` |
| 2 | Naphazoline | 💊 | 0.05% w/v | Decongestant | Orange `#ff9500` |
| 3 | Menthol | ❄️ | 0.005% w/v | Cooling Agent | Cyan `#00b4d8` |
| 4 | Camphor | 🌿 | 0.01% w/v | Soothing Agent | Green `#06d6a0` |

**Animation:** Cards scale from 0.85 → 1.0 while fading in, staggered 12 frames apart.  
Each card border color matches its ingredient accent color.

---

### Scene 5 — HOW IT FIGHTS REDNESS
**Duration:** ~5.8s (175 frames)  
**Narration:** *"Phenylephrine and Naphazoline are decongestants. They narrow blood vessels in the eye, clearing redness and swelling quickly."*

**Visual: Blood Vessel Before → After**

**BEFORE column (left):**
- `BEFORE` label in red
- 120px wide vessel cross-section: red-glowing outer wall, 50px red-fill lumen (blood)
- Label chip: `Dilated · Red · Swollen`

**Animated arrow (center):**
- `→` in 50px cyan
- `I-KUL WORKS` label below, fades in at frame 30

**AFTER column (right, fades in at frame 30):**
- `AFTER` label in green
- 80px wide vessel: constricted walls, 15px thin lumen (clear)
- Label chip: `Constricted · Clear · Calm` in green

**Bottom label (frame 60):**
- `VASOCONSTRICTION` in cyan
- Subtext: *"Blood vessels narrow → redness disappears"*

**Animation:** Left side visible immediately. Right side + arrow reveal at frame 30 with fade. Bottom label animates in last.

---

### Scene 6 — INSTANT COOLING RELIEF
**Duration:** ~6.2s (185 frames)  
**Narration:** *"Menthol and Camphor add a cooling, soothing effect. They calm the burning sensation and ease irritation on contact."*

**Visual: Snowflake + Temperature Journey**

**Snowflake graphic (center top):**
- 6 arms of gradient lines (transparent → sky blue → cyan → transparent)
- Each arm has 4 small perpendicular "branch" sticks
- Slowly rotates 60° over full scene duration
- Scales from 0.3 → 1.0 over first 80 frames (grows into view)
- Center: white-to-cyan radial gradient dot

**Temperature journey (below snowflake, frame 40):**
- `🔥 BURNING` on left · `→` cyan arrow · `❄️ COOLING` on right
- Burns in with fade + slight upward motion

**Ingredient attribution (frame 80):**
- Two pills side-by-side: `❄️ Menthol` (sky blue border) · `🌿 Camphor` (green border)

**Animation:** Snowflake grows + spins slowly. Temperature icons fade in. Everything feels cold and refreshing.

---

### Scene 7 — HOW TO APPLY
**Duration:** ~6.2s (185 frames)  
**Narration:** *"Tilt your head back. Pull your lower eyelid down gently. Instil one or two drops and blink slowly."*

**Visual: 4-Step Application Guide (vertical stack)**
- Four step cards (780px wide) slide in from left, staggered 14 frames apart
- Each card: numbered circle + step text

| Step | Icon | Text |
|---|---|---|
| 1 | 🤲 | Wash your hands thoroughly before touching the bottle |
| 2 | 👁️ | Tilt your head back and pull the lower eyelid down gently |
| 3 | 💧 | Instil 1 to 2 drops into the pocket formed by the eyelid |
| 4 | 😌 | Blink slowly. Keep eyes closed for 1 minute. Do not rub. |

**Animation:** Cards slide from x-30 → x=0 while fading in. Cyan numbered circles.

---

### Scene 8 — DOSAGE GUIDE
**Duration:** ~6.5s (195 frames)  
**Narration:** *"Apply one to two drops, two to four times daily. Do not use for more than 72 hours continuously."*

**Visual: Dosage Dashboard**

**Top — Large dosage number (frame 0):**
- `1–2` in 80px 900-weight cyan
- `DROPS PER EYE` in 28px white below

**Middle — Frequency grid (frame 20):**
- 4 cards in a row (140×140px each): Morning 🌅 · Noon ☀️ · Evening 🌆 · Night 🌙
- Muted label beneath each icon

**Bottom — 72h warning (frame 60, pulsing):**
- Orange-bordered rounded pill badge
- `⚠️ MAX 72 HOURS` in orange, 24px
- Subtext: "Do not exceed without doctor's advice"
- Badge gently pulses scale 1.0 → 1.06 on a 40-frame cycle

**Animation:** Number appears first, then frequency row fades up, then warning badge pulses in.

---

### Scene 9 — PRECAUTIONS
**Duration:** ~6.5s (195 frames)  
**Narration:** *"Remove contact lenses before use. Never touch the dropper to your eye. Do not use if you have glaucoma."*

**Visual: 3 Warning Cards (stacked, slide up)**
- Cards slide up from y+24 → y=0 while fading in, staggered 16 frames apart

| # | Icon | Title | Description | Color |
|---|---|---|---|---|
| 1 | 🚫👓 | REMOVE CONTACT LENSES | Always take out contacts before applying. Wait 15 min before reinserting. | Red |
| 2 | ⚠️👁️ | NOT FOR GLAUCOMA | Avoid use in narrow-angle glaucoma patients. Consult your doctor first. | Orange |
| 3 | 🚫💧 | DON'T TOUCH THE TIP | Never let the dropper nozzle contact your eye, fingers, or any surface. | Red |

**Animation:** Each card slides in from below. Card background tinted with warning color.

---

### Scene 10 — WHEN TO SEE A DOCTOR
**Duration:** ~6.2s (186 frames)  
**Narration:** *"If redness or irritation lasts more than 72 hours, or worsens, stop and see your doctor right away."*

**Visual: Doctor Consultation CTA**

**72-hour clock (center top, pulsing):**
- Circle (240×240px), red border, red glow shadow
- `72` in 70px 900-weight red
- `HOURS` label below
- Pulses scale 1.0 → 1.08 every 45 frames

**Message (frame 30):**
- "Still red? Still itchy?" — 30px white bold
- Subtext: "If symptoms persist after 72 hours" — muted

**Doctor CTA (frame 60):**
- Wide rounded pill: `👨‍⚕️ SEE YOUR DOCTOR` in green, green border
- Subtext: "Stop use immediately and consult"

**Emergency note (frame 90):**
- Muted fine print: "Pain, vision changes, or worsening? → Emergency care"

**Animation:** Clock pulses continuously. CTA appears last with a green glow.

---

## Render Command

```bash
bash ~/my-video/make_ikul.sh
```

## Output

```
~/my-video/out/ikul_final.mp4
```
1080×1920 portrait · ~62 seconds · 30fps · AAC audio
