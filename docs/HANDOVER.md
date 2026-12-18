# Handover: content studio workdesk

Written 15 December 2026 by Claude, for the next manager (Antigravity). Feynest's handover is the short version of this.

## Read first

1. This file.
2. `docs/CONTENT_STUDIO_SPEC.md`: the spec, Draft 3, not yet approved. Decisions are in section 16.
3. `docs/CHANNEL_BRIEF_DECISION.md`: the new channel and episode 1 (Sonos).
4. `docs/PIPELINE_MAP.md`: where the existing posting pipeline lives and what is running.

Antigravity reads `AGENTS.md` but not `CLAUDE.md`. `CLAUDE.md` lists the production docs to check before making anything: `PRODUCTION_WORKFLOW.md`, `ASSET_SOURCING.md`, `COMPONENT_REGISTRY.md` with `LIBRARY/component-registry.json`, and `CAROUSEL_PIPELINE.md`.

## Watch out: a job can post by itself

`com.cliplane.hookexperiment` runs once a day and starts its own Claude session, whichever agent is managing this workdesk. Its log of 14 December says that once the Instagram token is replaced, the next run posts `clip-lovable-dur-test-a2` right away and `b1` 24 hours later. The token was replaced on 15 December, so the next run can post.

The user has been offered a pause several times and hasn't answered. The job has not been changed. Check `~/n8n-data/hook-experiment-logs/` and `experiments/hook-test-log.json` for what it has done since.

## The goal

Turn this workdesk into a content studio that makes any kind of content and posts it: launch films, product updates, edited footage, faceless channels, carousels. The order the user set:

1. Write and agree the spec.
2. Test it on a real project: a new faceless channel.
3. Sort each ability into native Feynest feature, agent skill, outside service, or not now.

Feynest is built in other workdesks. Don't build Feynest features here.

## Decided by the user

- They act as director. Agents make. They approve the story, the spending and the post.
- New channel, separate from The Missing Context, which stays on AI and tech news.
- Topic: the product decision behind how companies win or fail. Global audience, English.
- Goal is ad income. Shorts test topics, and winners become long videos.
- One look per channel with several formats, and one recurring 3D host.
- They record the voice for episode 1. Generated voices come later, for character videos.
- $50 a month at most to start.
- First story: Sonos's 2024 app.

## Suggested, not approved

The spec as a whole, the "you choose at the decision" moment, the four formats, the episode title and beats, and the sort into native / skill / service / not now.

## Done on 15 December

- Instagram token renewed. Posting works again. Renew by early February 2027.
- Six Skydive clips posted to Instagram and YouTube. All six Instagram posts were checked live, and so were the last two YouTube videos.
- A seventh clip, `out/clip-skydive-lost-forever.mp4` (Steve Way), is made but not posted. Don't post it without a yes.
- Spec, channel research and channel brief written.
- About 2.5 GB cleaned up. 8.4 GB was free afterwards.

## Waiting on the user

- 5–8 reference videos, and the other items in the canvas note `k-mxoxbcmm-9m-nwed`.
- Feedback on the spec.
- Pause the daily job, or leave it on?
- Post the seventh clip?
- Channel name, and whether a digital copy of their voice or face is allowed.
- Two Feynest memory notes awaiting approval: `content-studio-goal` and `interview-with-in-chat-options`.

## Next steps

1. When the reference videos arrive, make three different looks of the same Sonos scene as still images, for the user to choose from.
2. Verify the Sonos facts before scripting. Still weak: the original Bloomberg report, company filings, the exact launch day, and the September 2026 redesigned app (only Wikipedia so far).
3. Write the script, storyboard and asset plan for episode 1. Get approval before spending.
4. After the spec is agreed, do the sort for the Feynest workdesk.

Task T-1 (tidy the pipeline folders, commit the work) was never approved to start.

## How the user likes to work

- They are a product lead and want to be interviewed and given small tasks.
- Ask questions through the in-chat question tool with options, not as a text list.
- Ask before moving, labelling, adding or removing things on the canvas when in doubt.
- Commit, push, post or spend only when they say so.

## Easy to break

- **Nothing from 15 December is committed**, and much of the older pipeline isn't either, including the carousel code and `clip-queue.json`. Don't run `git clean`, `git reset --hard`, `git checkout .` or `git stash`.
- Local `main` is 4 commits ahead of GitHub. Its history holds the only known copies of 131 deleted clip files. Don't rewrite or shrink it.
- Keep the two `clip-lovable-dur-test` files in `out/`. The daily job needs them.
- Keep `~/Library/Caches/feynest-cm-e2e`. Feynest's tests use it.
- Never ask for tokens in chat or write them into files. The Instagram token lives only in n8n.
- LinkedIn posting is off and needs a working AI key.

## Canvas

| What | ID |
|---|---|
| Spec board | `f-mxoxai9c-9h-mxma` |
| Channel board | `f-mxoy451x-a8-2zaz` |
| The user's worksheet | `k-mxoxbcmm-9m-nwed` |
| How we source and post today, older boards | `f-mxow0cgf-3q-c3vc`, `f-mxow0o0l-53-u25o`, `f-mxowwyjk-6x-jwk1`, `f-mxowxayc-7v-rg9t` |
| Earlier plan, replaced by the spec | `k-mxowa1kg-67-hl6m` |
