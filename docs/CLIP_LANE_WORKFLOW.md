# Clip Lane — Fast Side-Lane for Repurposed Footage

A second, much lighter production lane alongside the explainer/story
videos (`PRODUCTION_WORKFLOW.md`). Not a replacement — the story/explainer
lane is the brand; this lane exists because not every good moment needs a
full scripted build, and turnaround should be hours, not days.

Decided 2026-07-07: sourcing is fair-use commentary on public
podcast/stream/launch clips (not licensed footage we own outright — that
bar may loosen later if a specific rights relationship shows up). Until a
real candidate clip exists, this stays a documented process, not a script.

## The fair-use bar — non-negotiable

A clip account that just re-uploads someone else's footage with a logo
slapped on is not fair use, it's a repost. Every video in this lane must
add real value on top of the source, specifically:

1. **Real added commentary**, not just captions of what's already being
   said. A text overlay reacting to, contextualizing, or contradicting the
   moment ("this is the part where he backtracks" / "6 months later this
   turned out to be wrong") is commentary. A caption that just transcribes
   the audio is not — that's captioning, not commentary, and doesn't clear
   the bar on its own.
2. **Short excerpt, not the whole moment.** Take the specific 20-60s that
   makes the point, not a 5-minute segment "because it's all good." Fair
   use leans on using only what's necessary to make your point.
3. **Our own graphic layer**, using the existing component library where
   it fits (a `StampFlash` reaction chip, a `DateStamp` for "this was
   said X days before Y happened," a `RedactedReveal` for "watch this part
   again") — the visual identity should still read as ours, not as a bare
   video player with a caption track.
4. **Never clip content whose whole value IS the clip** (a full musical
   performance, a complete comedy bit, a full product demo where the demo
   itself is what's being sold) — that's the cases fair use protects
   least. Talking-head podcast/interview/stream moments where the value is
   in the information or reaction are the safer target.
5. **When in doubt, don't ship it.** This list is a floor, not a
   guarantee — if a specific clip feels like it's skating the line, ask
   before publishing, don't assume the four points above make it
   automatically safe.

## What counts as a good source clip

- A specific, quotable moment — a claim, an admission, a strong reaction,
  a prediction that can be checked against what actually happened.
- Something with a real hook in the first 2 seconds of the excerpt (same
  bar as `PRODUCTION_WORKFLOW.md`'s opening-line rule for scripted
  videos) — don't rely on slow build-up surviving the algorithm.
- Preferably something we can add a genuine angle to, not just "this
  happened" — a contradiction, a follow-up fact, a stakes callout.

## Production steps

1. **Source the clip.** `yt-dlp --download-sections "*START-END"` pulls
   just the needed window instead of the whole source (a 100-minute
   podcast doesn't need a full download for one 30s moment). Note where
   it's from (creator/show name, platform, URL, timestamp of the excerpt)
   — same provenance discipline as `ASSET_SOURCING.md`, just for video
   instead of photos/logos.
2. **Cut the excerpt** to the specific moment (`ffmpeg -ss/-t`). Leave it
   landscape — `ClipLaneVideo` (`src/components/clip-lane-template.tsx`)
   already scales it to width 1080 and letterboxes into a 608px-tall band
   with headline above / captions below; it deliberately does NOT crop to
   fill (earlier drafts of this doc said crop-to-fill — that's stale,
   the shipped component letterboxes, don't re-crop the source yourself).
3. **Get real per-word timing — from YouTube's `json3` captions, NOT
   whisper.** `yt-dlp --write-auto-sub --sub-format json3` gives clean
   per-word timestamps (`events[].segs[].tOffsetMs`) for the whole source
   video; slice the clip's window and shift to clip-relative. Verified
   accurate to ~0.05s against a measured silence gap in real audio.
   **whisper.cpp base.en's non-DTW word timestamps are NOT usable for
   captions** (learned the hard way, 2026-07-11): on real conversational
   audio they drift late by 0.5-1.5s, and on some clips the heuristic
   collapses entirely — timestamps stretch ~2-3x then bunch all remaining
   words at the clip's end. An earlier revision of this step recommended
   whisper; that shipped 9 clips with laggy captions before being caught.
   whisper is still fine for getting the *transcript text*; just never
   trust its word timing without DTW (not compiled into the local build).
   Do NOT parse the `vtt` format for word timing either — its rolling
   two-line caption layout needs lossy reconstruction that silently drops
   words; `json3` has no such problem.
4. **Caption ONLY the specific soundbite, not the whole exchange.**
   This is where the fair-use bar actually gets missed in practice: it's
   easy to caption the full 20-60s excerpt end-to-end (real per-word
   timing makes that mechanically easy) and then bolt a commentary card on
   as an afterthought, ending up with a few words of added commentary next
   to 60-100+ words of straight transcription - that's captioning with a
   commentary garnish, not commentary. Trim the excerpt itself down to the
   sentence that makes the claim; a tight 4-15s clip with a real angle on
   top clears the bar (and reads sharper) far better than a longer one.
5. **Add the commentary layer** — the part that makes it fair use and
   makes it ours: `definitionCard` (term + one-line framing) on
   `ClipLaneVideo`/`ClipLaneVideoWithOutro` is the fastest fit for this
   lane, or a `StampFlash` reaction chip, a `DateStamp`, a `RedactedReveal`
   for "watch this part again." **Layout history:** `definitionCard`
   originally collided with SpeakerTag at the bottom of the video band,
   then sat at the top of the band; since 2026-07-14 (user direction) it
   anchors ABOVE the headline in the top black zone (y=410, term 34px /
   def 19px) and captions are fontSize 50. If any of these move again,
   check a real rendered frame with headline + card + speakers all
   present.
6. **Confirm the speaker, don't infer it from one frame.** A single
   frame's background/room isn't reliable on its own — this episode had
   two different speakers with near-identical home-office setups (same
   mirror, same book, same flag), and a quick single-frame check
   misattributed a quote before it was caught. What actually works:
   extract a multi-panel/grid frame if the source video shows one (often
   resolves who's who at a glance), and cross-check against the transcript
   for a direct name-address ("Sacks, last week I proposed...", a host
   teasing someone by name) rather than trusting visual similarity alone.
7. **Background music** at the same bed level as scripted videos
   (`DEFAULT_MUSIC_TRACK` or mood-appropriate alternative) under the
   clip's own native audio — don't drown the source audio, it's the
   whole point of the clip. **Only registry-cleared tracks** — every
   music file must have a usable entry in
   `public/audio/music/MUSIC_LICENSES.json` (run
   `scripts/check-music-licenses.py`). On 2026-07-13, one unregistered
   track ("Echo Sax End", Caleb Arredondo) turned out to be Content-ID
   registered with a global-block policy and got ~11 YouTube uploads
   blocked. The publish scripts now also check availability ~3 min
   after every YouTube upload and stop the batch on a block.
8. **Ship** — same rule as everything else in this pipeline: nothing
   posts without an explicit go.

## What this lane does NOT need

Skip these unless a specific clip calls for it — the entire point is
speed:
- No avatar generation, no HeyGen.
- No Brief/Script/Shot-Plan stages from `PRODUCTION_WORKFLOW.md` — there's
  no script to write, the source clip IS the content.
- No new asset sourcing beyond the clip itself, unless a specific
  commentary graphic needs a real logo/photo (then `ASSET_SOURCING.md`'s
  rules still apply in full).
