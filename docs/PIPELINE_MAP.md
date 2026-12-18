# Pipeline Map: where everything lives and what is running

Checked against the live machine on 2026-12-15. This is the "where is it and
is it alive" doc. For how to make a video or carousel, follow the linked docs.

## Lanes

| Lane | Posts to | Source | Build | Publish | State on 2026-12-15 |
|---|---|---|---|---|---|
| Clips (9:16 podcast cuts) | YouTube, Instagram, LinkedIn | `clip-queue.json` (YouTube playlist), yt-dlp | `src/clip-*.tsx` + `src/components/clip-lane-template.tsx` | `scripts/publish-clip-r2.py` via n8n | YouTube uploads worked 2026-12-07. Instagram posting works again since 2026-12-15 |
| LinkedIn posts and carousels | LinkedIn, Instagram carousel | LinkedIn profile scrape, then Google News / TechCrunch / The Verge | `plans/*.json` + `src/carousel/` + `scripts/carousel-render-deck.js` | OpenClaw `linkedin-manager`, `scripts/publish-carousel-instagram.sh` | Cron disabled 2026-09-12. Last logged post 2026-09-08 |
| Explainers and stories | Manual | Topic brief, `docs/ASSET_SOURCING.md` | `src/*-blueprint.tsx`, `scripts/*-narration.txt` | Manual | No schedule |

Docs: `CLIP_LANE_WORKFLOW.md`, `CAROUSEL_PIPELINE.md`, `PRODUCTION_WORKFLOW.md`, `ASSET_SOURCING.md`.

## Schedulers

There is no crontab. Jobs live in two places.

**macOS launchd** (`~/Library/LaunchAgents/`)

| Job | Interval | Runs | State |
|---|---|---|---|
| `com.cliplane.n8n` | always on | `scripts/n8n-start.sh` | Running, needed for YouTube and Instagram |
| `com.cliplane.hookexperiment` | daily | `experiments/run-cycle.sh` (starts a Claude session) | On. Can post again since the Instagram token was renewed 2026-12-15 |
| `com.cliplane.weekendstrategy` | 3 hours | `experiments/weekend-cycle.sh` | Finished, nothing queued |
| `com.cliplane.igdrip` | 45 min | `~/n8n-data/ig-drip/drip-step.sh` | No activity since 2026-07-12 |
| `ai.openclaw.gateway` | always on | OpenClaw | Running |

**OpenClaw cron** (`~/.openclaw/state/openclaw.sqlite`, table `cron_jobs`; the
`cron/jobs.json*` files are old pre-migration copies)

- `LinkedIn Carousel Post (4x/day)`: 08:00, 12:00, 16:00, 20:00 IST. Disabled.
  Its last run failed because the Anthropic API key was invalid and DeepSeek was in cooldown.
- `LinkedIn Post Hack`, `Hourly LinkedIn News Post` (7 copies), `X Opinion Engine`: disabled, superseded.
- The daily playlist check for `clip-queue.json` was planned but has no cron job.

## Publishing

- n8n: `http://localhost:5678`, data in `~/n8n-data/.n8n/`.
  Webhooks: `clip-publish`, `yt-retry-upload`, `ig-only-publish`, `ig-publish-retry`,
  `ig-carousel-publish`, `ig-list-media`, `ig-insights`, `ig-account-info`.
- Instagram (@the_missing.context) uses the n8n credential `Meta Graph API Token`, renewed 2026-12-15. These tokens normally last about 60 days, so renew by early February 2027: Meta app "Clip Lane" > API setup with Instagram login > Generate token. Header name `Authorization`, value `Bearer <token>`. Read-only check: `curl http://localhost:5678/webhook/ig-account-info`.
  It must be renewed through Meta's login in a browser.
- Public video hosting is Cloudflare R2 (`R2_*` in `.env`). The older Cloudflare
  tunnel path (`publish-clip.sh`, `ig-only-one.sh`, `weekend-cycle.sh`) is unreliable.
- LinkedIn: `~/.openclaw/workspace/skills/public/linkedin-manager/`
  (`dist/index.js` posts, `scrape_pw.js` sources, `history.log` is the dedup record).

## State files: do not move or delete

- `clip-queue.json`: clip intake queue
- `experiments/hook-test-log.json`, `experiments/metrics-log.json`
- `out/clip-lovable-dur-test-a2.mp4`, `out/clip-lovable-dur-test-b1.mp4`: rendered, not yet posted
- `linkedin-manager/history.log`

## Paths other things depend on

Moving any of these needs its callers updated in the same change:

- The repo folder itself: launchd jobs, n8n file access, OpenClaw cron prompts, `linkedin-manager`
- `scripts/`, `experiments/`, `out/`, `plans/`, `src/carousel/`
- `public/logos/`, `public/people/`: the shared sourcing cache
- `src/index.tsx`: imports the top-level compositions

## Known gaps

- 159 tracked media files are deleted on disk but still in git; 131 are clip-lane
  source videos, so most old clips cannot re-render until those are restored.
- Much of the pipeline is not committed, including `src/carousel/` and `clip-queue.json`.

## Related folders outside this repo

| Folder | What it is |
|---|---|
| `~/n8n-data/` | Live: n8n, logs, credentials |
| `~/.openclaw/workspace/` | Live: OpenClaw skills, LinkedIn poster, memory |
| `~/content-factory/`, `~/Content-assembly-line/`, `~/video-engine/`, `~/remotion_project/` | Look like earlier versions (last changed Feb to Jun 2026). Not confirmed unused |
| `~/.openclaw/workspace/uploaders/` | Browser-based Instagram upload scripts from 2026-06-30, before n8n |

## Publishing gotchas

- `scripts/publish-clip-r2.py` can fail with `CERTIFICATE_VERIFY_FAILED` under the python.org Python 3.12. Run it with `SSL_CERT_FILE=/etc/ssl/cert.pem`.
- If YouTube downloads fail with HTTP 403, yt-dlp is out of date. A fresh copy in a temporary venv fixed it on 2026-12-15.
