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

## Headline convention — lead with whatever is most recognizable (2026-07-29, permanent; refined 2026-07-29)

Every clip's on-screen `headline` must open with whatever a scrolling
viewer will actually recognize in the first two words, without needing to
watch a frame of video first — not buried mid-sentence, not omitted. The
original version of this rule (same day) said "always lead with the
speaker's name," written against a batch where the speaker WAS the
recognition hook (`SAM ALTMAN: THE AVERAGE PERSON WILL USE...`, `ELON
MUSK: MONEY WON'T MATTER BY 2036`). That still holds whenever the name
itself is the draw. It breaks down for a panel of genuinely expert but
not-famous guests (e.g. an All-In Podcast robotics panel: ANYbotics',
1X's, Boston Dynamics', and Agility Robotics' CEOs) — "PÉTER FANKHAUSER:
..." means nothing to a scrolling viewer and wastes the hook. Pick in this
priority order, per clip, based on what's actually recognizable:

1. **Speaker's name**, if the speaker themselves is the draw (a celebrity
   founder, a household name).
2. **Company/brand name**, if that's more recognizable than the person
   (`BOSTON DYNAMICS: NO CHINESE HUMANOID ROBOTS IN THE US` — nobody
   needs to know "Amanda McMaster" to recognize Boston Dynamics; also
   works as `[COMPANY]'S CEO: ...` when the exact company name doesn't
   read as a clean headline opener on its own).
3. **The raw claim/fact itself**, opening cold on the newsworthy
   statement, when neither the person nor the company carries any
   recognition on their own (`CHINA IS ARMING ROBOT DOGS WITH GUNS — A
   ROBOTICS CEO REACTS`) — attribution still happens, just via the
   speaker tag (name + role + company) rather than the headline's first
   words.

Whichever tier is used, the requirement from the original rule still
applies unchanged: the hook must be in the first few words, and it
doesn't have to be a fixed punctuation pattern (`NAME: claim`, `NAME'S
biggest fear...`, `COMPANY: claim`, or a bare claim followed by an
em-dash attribution all satisfy it).

## Cold-open discipline (mandatory, not a suggestion)

Confirmed 2026-07-21 via real `reels_skip_rate` data (% of viewers who
abandon in the first 3 seconds — see below): this is the single highest-
leverage fix available in this lane, and it was being violated
regularly. A 12-clip sample split cleanly on one variable — what the
excerpt's very first words are:

| Clip | Opens on | Skip rate |
|---|---|---|
| "Is it cool for rich kids to pretend..." | The actual provocative question | 36-37% |
| "All of it is like drugs" | The claim itself | 61%* |
| "From bankruptcy to rebuilding..." | Interviewer's slow scene-setting ("What phase is this? If this were a chapter in the book of KB's life...") before KB says anything | **67%** |
| "Tesla's batteries were once made at a barbecue factory" | Interviewer preamble ("business decisions... were terrible...") before the actual barbecue-factory claim, which lands mid-clip | 51% |

*(the drugs-analogy clip's high skip rate despite a strong final line is
the same failure in reverse — the clip opens on Nikhil's rambling setup
question, not Musk-style "so are you chasing capital, are you chasing
fame" hook; the payoff line arrives ~90 seconds in on a 55s clip, i.e.
never, for anyone who skips.)

**The rule, mechanically**: when picking `--download-sections` bounds,
the cut point is the first word of the actual claim/quote/reaction —
never the interviewer's framing question, a "so basically..." runway, or
throat-clearing before the point. If the best line is buried mid-exchange,
move the start point forward to it; don't keep the setup for context, the
on-screen headline already supplies context. Read the transcript's first
line back after cutting and ask "would this alone stop a scroll" — if the
answer is no, the cut point is wrong, not the content.

**Verify this automatically, don't rely on eyeballing it**:
`scripts/fetch-insights.py` now fetches `reels_skip_rate` for every post
and flags anything over 45% inline (`<<< WEAK COLD OPEN`) — run it the
day after any batch ships and treat a flag as a finding for the *next*
batch's cut-point discipline, the same way a caption word-count mismatch
is treated as a bug to fix, not noise to ignore.

**Separately**: low reach on IG posts from this account is very likely an
audience-size ceiling (92 followers as of 2026-07-21, confirmed via the
`ig-account-info` webhook — see `scripts/fetch-insights.py`'s printed
account line), not a cut-point problem. Don't conflate the two diagnoses:
skip rate is a content/edit problem this lane controls directly; reach
ceiling is an audience-growth problem outside this doc's scope.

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
   **The start point of this cut is the highest-leverage decision in the
   whole lane — see "Cold-open discipline" above before picking it.**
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
   anchored ABOVE the headline in the top black zone at a HARDCODED
   `top: 410`. That broke for real on 2026-07-29: once headlines started
   consistently leading with the speaker's name (see the headline
   convention below), they got longer on average and some wrapped to 4
   lines instead of the assumed 3, pushing the headline's top edge up
   into the card's fixed slot — the card visibly overlapped and blocked
   the headline text on a real posted clip (`altman-token_growth`).
   **Fixed properly, not by re-tuning the constant**: `clip-lane-
   template.tsx` now estimates the headline's real wrapped line count
   from its actual text (extracted from the JSX via a small
   `extractText` helper, same technique as the carousel pipeline's
   `estimateLines`) and positions `definitionCard`'s BOTTOM edge with a
   36px gap above the headline's real top edge, floored at y=240 so it
   can never climb high enough to crowd the brand logo even for an
   unusually long headline. No caller-side changes needed — this is
   automatic for every clip. Still worth a real rendered-frame check on
   a new clip's first render, just don't assume you need to hand-tune a
   y-coordinate anymore.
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
   posts without an explicit go. Publish with
   `python3 scripts/publish-clip-r2.py <file>.mp4 "<title>"
   "<description>" "<igCaption>"`, **not** the older
   `scripts/publish-clip.sh`. Same n8n webhook and payload; the only
   difference is where the public `videoUrl` Instagram's Graph API needs
   comes from. `publish-clip.sh` gets it from a Cloudflare **quick
   tunnel**, which was the single most frequent cause of failed publishes
   in this lane — it wedges or expires silently every day or two (5+
   logged occurrences, 2026-07-17 → 07-29), and a wedged tunnel blocks
   publishing even when the rendered video is sitting fine in `out/`.
   The R2 route uploads to the same Cloudflare R2 public bucket the
   carousel pipeline already uses (`docs/CAROUSEL_PIPELINE.md`), so there
   is **no side process left that can wedge** — nothing to keep alive,
   nothing to restart, and no `:8787` static server needed either. It
   also waits for the post to actually appear on the account and prints
   the real media id / permalink, rather than trusting n8n's immediate
   "Workflow was started" response.

## Sourcing: check the local pool before downloading anything

`public/video/clip-lane/` already holds ~200 real, previously-sourced
excerpts, each with matching per-word timing JSON in
`public/audio/clip-lane/<name>-words.json` and, usually, an existing
`src/clip-<name>.tsx` whose header comment records the real source URL and
excerpt bounds. **Look there first.** A 2026-08-08 automated run declared
a whole experiment cycle blocked ("cannot source a fresh clip without web
search") while ~200 usable clips sat on disk — the pool makes step 1's
`yt-dlp` download unnecessary for anything but a genuinely new moment.
Cross-check what's already been posted with
`curl "http://localhost:5678/webhook/ig-list-media?limit=60"` (note: its
pagination `after` param is ignored, so you only get the most recent
batch), and when you reuse a clip's cut, reuse the source attribution from
its existing tsx header rather than re-deriving it.

## What this lane does NOT need

Skip these unless a specific clip calls for it — the entire point is
speed:
- No avatar generation, no HeyGen.
- No Brief/Script/Shot-Plan stages from `PRODUCTION_WORKFLOW.md` — there's
  no script to write, the source clip IS the content.
- No new asset sourcing beyond the clip itself, unless a specific
  commentary graphic needs a real logo/photo (then `ASSET_SOURCING.md`'s
  rules still apply in full).
