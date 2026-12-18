# Content studio: spec and requirements

Draft 3, 15 December 2026. For review. Nothing here is built because of this document.

This describes the whole tool as if it were for any user. It does not yet say which parts belong inside Feynest. That comes after this is agreed (section 15).

**How to read it:** sections 1–4 explain the idea. Sections 5–7 are the core: storyboard, asset plan, generation. Section 8 lists every ability with a number, so we can point at "G4" or "R2" later.

---

## 1. The idea

One place where you and the agents make any piece of content, from a rough idea to a published post.

It must work for a launch film, a 20-second product update, your own footage with animation added, a screen recording, a faceless channel, a carousel and a dance video.

**Three things are kept separate:**

| Layer | What it holds | Example |
|---|---|---|
| **Studio** | The tools and steps. Same for everything. | Storyboard, generation, editing, posting |
| **Brand** | How one identity looks and sounds, and where it posts | Missing Context, your personal brand, Feynest, a future business |
| **Strategy** | What to make, for whom, how often | "Two explainers a week on AI news" |

A faceless channel is a brand plus a strategy that uses the studio. The studio doesn't depend on it.

**Rules the design follows:**

1. **Think in pictures before spending.** Every planned video gets a storyboard. A simple edit can skip it.
2. **Real first, generated second.** Use real footage, people, logos and screens when they exist.
3. **You approve at three points:** the story, the spending, and the post. The agents handle the rest.
4. **Nothing is lost.** Every take, version, prompt and cost is kept.
5. **Redo the smallest part.** One bad shot never means remaking the video.
6. **No lock-in.** Any generation service can be swapped for another.
7. **Automation is earned.** A format runs alone only after it has worked by hand.

## 2. Who uses it

| Who | What they do |
|---|---|
| **You** | Set direction, record, judge, approve |
| **Manager agent** | Runs the project, asks for decisions, tracks cost and status |
| **Maker agents** | Research, write, storyboard, generate, edit, check |
| **Guest reviewer** (later) | Watches a link and leaves comments, with no access to anything else |

## 3. Use cases

| # | Use case | Starts from | What it especially needs |
|---|---|---|---|
| 1 | **Launch film** | An idea and the product | Storyboard, generated and animated shots, music, many review rounds |
| 2 | **Product update** | A feature that just shipped | Fast screen recording, zooms, voice, a reusable look |
| 3 | **Your footage plus animation** | Your clips | Transcript, best-take selection, graphics placed over footage |
| 4 | **Talking to camera** | A script or bullet points | Teleprompter, retakes, silence removal, captions |
| 5 | **Personal edit, e.g. dance** | Clips and a song | Beat detection, cuts on the beat, speed changes, colour. No script |
| 6 | **Clip from a long video** | A link or file | Finding moments, reframing, captions, added context, rights check |
| 7 | **Explainer** | A topic or article | Research with sources, script, storyboard, voice |
| 8 | **Fully generated short** | An idea | Consistent characters and places, shot-by-shot generation, AI label |
| 9 | **Carousel or still posts** | A topic or an existing video | Slide storyboard, brand templates |
| 10 | **Business content** | A product or offer | Separate brand, product photos, several sizes and versions |
| 11 | **One piece, many versions** | A finished video | New sizes, lengths, hooks, languages and captions |
| 12 | **Repeating recipe** | A proven format | Schedule, spending limit, checks, automatic stop on failure |

**Four routes cover all twelve:**

- **Planned** (1, 2, 4, 7, 8, 10): idea → storyboard → assets → edit
- **Footage first** (3, 5, 6): watch what exists → pick the best → storyboard only the gaps → edit
- **Stills** (9): slide plan → design → review
- **Repeat** (11, 12): start from something finished

## 4. The flow

| Step | What happens | What comes out | Who decides |
|---|---|---|---|
| 1. **Brief** | Goal, audience, brand, length, size, deadline, budget, references | One-page brief | You |
| 2. **Research and gather** | Facts with sources, existing footage, style references | Source list, media bin | Agent |
| 3. **Story** | Angle, hook options, script or beat list | Chosen script | **You: approval 1** |
| 4. **Storyboard** | Each shot drawn, timed and described | Picture board, then a rough moving version | You |
| 5. **Asset plan** | What each shot needs and how to get it, with cost | Asset list and total price | **You: approval 2, the spending** |
| 6. **Collect and generate** | Find, record, build and generate | Approved takes for each shot | Agent drafts, you pick the important ones |
| 7. **Edit and animate** | Cut, graphics, captions, voice, music, sound | Version 1 | Agent |
| 8. **Review** | Comments on exact moments, changes, compare versions | Approved version | You |
| 9. **Finish** | Final quality, sizes, cover, captions, checks | Export pack | Agent |
| 10. **Post** | Text per platform, time, labels | Live links | **You: approval 3** |
| 11. **Learn** | Results, and what to repeat or stop | Notes for the brand | Agent, then you |

You can go back to any step. Changing one shot marks only the things that depend on it as out of date.

---

## 5. Storyboard

This is where the video is really made. It is cheap to change here and expensive to change later.

### What each shot card holds

| Field | Example |
|---|---|
| Picture | A sketch, reference, generated still or real frame |
| Purpose | "Show how messy ten terminals feel" |
| Words | The exact line spoken or shown |
| Length | 2.5 seconds |
| Framing and movement | Close-up, slow push in |
| On-screen text and graphics | "10 agents. 0 overview." |
| People, places, objects | Linked to saved references, e.g. "Feynest window, dark" |
| Sound | Music lifts, keyboard noise |
| Link to the next shot | Window shrinks into the canvas |
| How it will be made | Record / find / build / generate / already have |
| Status | Idea → drafted → approved → assets ready → in the edit |

### What it must do

| ID | Requirement | Priority |
|---|---|---|
| S1 | Turn a script, beat list or rough idea into a first board | Must |
| S2 | Show the board as pictures in order, with words and length under each | Must |
| S3 | Add, delete, split, join and reorder shots, and redo one picture alone | Must |
| S4 | Accept your sketches, photos, screenshots and reference clips as frames | Must |
| S5 | Offer two or three visual directions for key shots before choosing | Must |
| S6 | Keep people, places, products and style consistent using saved references | Must |
| S7 | Play the board as a **rough moving version** with timing, scratch voice and music | Must |
| S8 | Let you comment on and approve single shots or the whole board | Must |
| S9 | Warn about weak spots: slow opening, a line with nothing on screen, too many similar shots, a fact with no source | Should |
| S10 | Build a board backwards from existing footage or a reference video, to study its structure | Should |
| S11 | Use templates for proven structures, e.g. problem → reveal → proof → call to action | Should |
| S12 | Plan vertical and wide versions together, marking what must stay in frame | Should |
| S13 | Export the board as a PDF or short video to share | Later |

**For a dance or music edit,** the board follows the song instead of a script: sections, beats, and the energy of each part.

**Done means:** someone who hasn't heard the idea can watch the rough moving version and tell you the story back.

## 6. Asset plan

When the board is agreed, the studio works out everything needed to make it real. For every shot it asks these questions **in this order**:

1. Do we **already have** it?
2. Can we **find** a real one we're allowed to use?
3. Should you **record** it?
4. Can we **build** it in code: text, charts, interface animation, our component library?
5. Only then, should we **generate** it?

The order can be overridden when a generated shot is the creative idea.

### Example for one launch film

| Shot | Needs | Route | Cost | State |
|---|---|---|---|---|
| 1 | Desk covered in terminal windows, slow push in | Generate: still first, then video | Paid | Waiting for approval |
| 2 | Real product opening | Record screen | Free | You, 5 minutes |
| 3 | Agents linking together | Build in code | Free | Ready |
| 4 | Person leaning back, relieved | Find stock, or generate if none fits | Free or paid | Searching |
| All | Voice, music, three sound effects | Your voice or a voice service; licensed music | Mixed | Not started |

### What it must do

| ID | Requirement | Priority |
|---|---|---|
| A1 | Create the full asset list from the board: video, images, voice, music, sound, graphics, logos, fonts, data | Must |
| A2 | Suggest a route for each asset and say why | Must |
| A3 | Show the total estimated cost, including expected retries, before any spending | Must |
| A4 | Show missing items, who has them, and what is blocked | Must |
| A5 | Make a recording list for you: what to film, framing, length, lines | Must |
| A6 | Record source, licence, credit needed and permission for every item | Must |
| A7 | Search our own library before searching outside or paying | Must |
| A8 | Reuse one asset in several shots, and update it everywhere when it changes | Should |
| A9 | Suggest a cheaper route when the plan goes over budget | Should |

Real people are never generated doing or saying things they didn't do, unless it's you and you approve it. A real image or a plainly generic stand-in is used instead.

## 7. Generation

### What it can generate

| Type | Used for | Examples of services today |
|---|---|---|
| **Image from text or references** | Storyboard frames, backgrounds, covers, start frames | Nano Banana, FLUX |
| **Image editing** | Change one thing, extend a frame, remove a background | Nano Banana and others |
| **Video from an image** | The main route: approve a still, then move it | Kling, Seedance, Gemini Omni |
| **Video from text** | Fast exploration, simple B-roll | Same |
| **Video from references** | Same person, product or place across shots | Seedance, Kling |
| **Change an existing video** | Restyle, remove an object, continue a shot | Runway and others |
| **Talking presenter** | Avatar or lip-sync, only with consent | HeyGen |
| **Voice** | Narration, your cloned voice, dubbing | Cartesia, ElevenLabs |
| **Music and sound effects** | Bed, hits, room sound | ElevenLabs, licensed libraries |
| **Repair** | Larger size, smoother motion, clean audio | To be chosen |

### How one shot is generated

1. Take the approved frame and references from the storyboard.
2. Write the prompt, movement and settings from the shot card.
3. Pick a service that fits the shot, and show the price.
4. Make low-cost drafts.
5. Check them for broken hands, faces, text, logos, flicker and mismatches with nearby shots.
6. Show you the best ones side by side.
7. Make the final at full quality.
8. Put it in the edit, with its full history saved.

A cheap draft doesn't guarantee the same final, because many services create a new result each time. The studio should test this for each service, and upscale an approved draft where that works better.

### What it must do

| ID | Requirement | Priority |
|---|---|---|
| G1 | Use several outside services through one common way of asking | Must |
| G2 | Start generation from a storyboard shot, with its references already attached | Must |
| G3 | Run many jobs in the background, show progress, and survive a restart | Must |
| G4 | Show the estimated price first and the actual price after | Must |
| G5 | Set limits per project, brand and month. Stop at the limit | Must |
| G6 | Compare takes side by side, then pick, reject with a reason, or ask for a variation | Must |
| G7 | Save service, model version, prompt, references, settings, cost and date for every take | Must |
| G8 | Keep a reference library of people, places, products and styles for each brand | Must |
| G9 | Never charge twice because of a retry: check whether the first job finished | Must |
| G10 | Download results straight away, because service links can expire | Must |
| G11 | Record whether commercial use is allowed for that model | Must |
| G12 | Flag content that needs an AI label when posted | Must |
| G13 | Check every take automatically before showing it | Should |
| G14 | Suggest a service by shot type, based on our own past results | Should |
| G15 | Test one short shot before paying for a batch | Must |
| G16 | Switch service without changing the storyboard when one fails or closes | Must |
| G17 | Use models on your own computer when suitable | Later |

### Prices checked on official pages, 15 December 2026

| Service | Price | Notes |
|---|---|---|
| Gemini Omni 1.2 Flash | about $0.023/s at 360p, $0.07/s at 720p, $0.104/s at 1080p | 3–15 second clips with sound |
| Kling 3 Pro on fal | $0.14/s | Newer Kling versions are listed without a price there |
| Kling 4.5 on Runway | about $0.25/s at 1080p | |
| Seedance 2.5 on Runway | $0.30/s at 720p, $0.68/s at 1080p | |
| Runway Gen-4.5 | $0.12/s | |
| Nano Banana 3 image | about $0.034 each at 1K | Good price for storyboard frames |

**Rough example:** a 60-second film with 12 frames drawn three times, and 30 seconds of generated video.

| Part | Sum | Cost |
|---|---|---|
| Storyboard pictures | 36 × $0.034 | about $1.20 |
| Video drafts | 90 s × $0.07 | about $6.30 |
| Finals, two tries each | 60 s × $0.14 | about $8.40 |
| **Total** | before voice, music and agent use | **about $16** |

On Seedance 2.5 at 1080p, the same finals would be about $41.

**Why swapping services matters:** OpenAI's Sora video API closed on 24 September 2026. Google closed the Veo 3.1 preview in its Gemini API on 22 October and points people to Gemini Omni. Our shot-plan file still names Imagen and Veo, so it needs updating.

---

## 8. All other abilities

**Today** means in this folder now: **Yes**, **Partly** or **No**.

### Projects and library

| ID | Requirement | Priority | Today |
|---|---|---|---|
| P1 | One project holds the brief, script, board, media, versions and posts | Must | Partly: spread across folders |
| P2 | Start from an idea, link, file, recording, old project or template | Must | Partly |
| P3 | Show every project's step, next action and who it's waiting for | Must | No |
| P4 | Search media by words, people, objects and brand | Must | No |
| P5 | Find duplicates and unused large files. Ask before deleting | Should | No |
| P6 | Save useful pieces for reuse: intros, animations, sounds, components | Must | Yes: 152 components |

### Bringing in footage

| ID | Requirement | Priority | Today |
|---|---|---|---|
| F1 | Add files from the Mac or phone, or by link. Keep originals untouched | Must | Partly |
| F2 | Make a transcript with the time of each word | Must | Yes |
| F3 | Split footage into scenes and describe each one | Must | No |
| F4 | Rank the best takes and moments, with reasons | Must | Partly: done by an agent |
| F5 | Detect beats and sections in music | Must for dance | No |
| F6 | Make light preview copies of large files | Should | No |

### Recording

| ID | Requirement | Priority | Today |
|---|---|---|---|
| C1 | Record screen, camera, microphone and computer sound as separate tracks | Must | No single tool |
| C2 | Save cursor and click positions, so zooms can be changed later | Must | Partly: used in earlier product videos |
| C3 | Teleprompter linked to the storyboard | Should | No |
| C4 | Retake one line or shot, and keep all takes | Must | Partly |
| C5 | Hide private information and notifications before and after recording | Must | No |

### Editing and animation

| ID | Requirement | Priority | Today |
|---|---|---|---|
| E1 | Make the first cut from the storyboard or chosen moments | Must | Partly |
| E2 | Edit by changing the transcript, and by asking in plain words | Must | Partly: by asking |
| E3 | Timeline for trimming, moving and layering by hand | Should | No: use an outside editor first |
| E4 | Animated text, charts, interface scenes and shapes | Must | Yes |
| E5 | Graphics that sit over or follow things in real footage | Should | Partly |
| E6 | Captions with brand styles, checked for spelling and position | Must | Yes |
| E7 | Change shape between vertical, square and wide, keeping the subject visible | Must | Partly |
| E8 | Remove silences, filler words and bad takes. Show what was removed | Must | Partly |
| E9 | Cut to the beat, change speed, stabilise, adjust colour | Must for dance | No |
| E10 | Mix voice, music and effects, with consistent loudness | Must | Partly |
| E11 | Send the project to Premiere, Resolve or Final Cut | Should | No |

### Review and versions

| ID | Requirement | Priority | Today |
|---|---|---|---|
| R1 | Comment on an exact moment or range, and draw on the frame | Must | No |
| R2 | Turn comments into jobs, then show what changed for each | Must | No |
| R3 | Keep every version, compare two together, go back to any one | Must | Partly: file names |
| R4 | Change one shot without rendering everything, where possible | Must | Partly |
| R5 | Show clear states: draft, needs you, changes asked, approved | Must | No |
| R6 | Private link for outside reviewers | Later | No |

### Checks before export

| ID | Requirement | Priority | Today |
|---|---|---|---|
| Q1 | Watch frames across the whole video for overlap, cut-off text and blank screens | Must | Partly: done by an agent |
| Q2 | Check sound level, sync, length, size and file format | Must | Partly |
| Q3 | Check facts, names, quotes and sources | Must | Partly |
| Q4 | Check rights, credits and AI labels | Must | No |
| Q5 | Export each platform version, cover, captions file and text together | Must | Partly |

### Brands

| ID | Requirement | Priority | Today |
|---|---|---|---|
| B1 | Save colours, fonts, logo, caption style, voice, music taste and examples | Must | Partly |
| B2 | Save tone, words to avoid, audience and topics | Must | Partly |
| B3 | Connect accounts to a brand, and block posting to the wrong one | Must | Partly |
| B4 | Save what worked and failed, with evidence | Must | Yes for Missing Context |

### Styles and formats

You want a system that can make many styles and formats, not one fixed template. It works by keeping four things separate and combining them:

| Piece | What it decides | Example |
|---|---|---|
| **Look** | Colour, type, texture, drawing style, how things move | Paper collage; clean 3D; archive film |
| **Format** | The order of beats and how the story unfolds | Rise and fall; "why nobody can copy"; ranking |
| **Voice** | Who is telling it and in what tone | Dry and curious |
| **Story** | This episode's subject, facts and surprise | The product decision that sank a company |

**The rule:** each channel has one recognisable look and voice, with three or four formats inside it. A new channel gets a new look.

| ID | Requirement | Priority | Today |
|---|---|---|---|
| K1 | Save a look as a kit: colours, type, motion rules, reference frames, generation prompts, components | Must | Partly: themes exist |
| K2 | Save a format as a beat structure that works with any look | Must | Partly: a few fixed templates |
| K3 | Show the same scene in several looks, so you can choose by eye | Must | No |
| K4 | Build a new look or format from references, without copying one creator | Must | No |
| K5 | Check each new video against recent ones and flag when it feels repeated or generic | Must | No |
| K6 | Track results by look and by format separately, to learn which one caused the result | Should | No |

### Characters and 3D

| ID | Requirement | Priority | Today |
|---|---|---|---|
| H1 | Build a recurring character once and reuse it across videos and formats | Must | No |
| H2 | Keep a library of its poses, expressions, actions and sets | Must | No |
| H3 | Use Blender for rich scenes, and Three.js for lighter scenes inside Remotion | Must | Partly: Blender is installed, Three.js isn't |
| H4 | Match mouth and gestures to recorded or generated speech | Should | No |
| H5 | Preview 3D scenes quickly at low quality before the full render | Must | No |

### Posting

| ID | Requirement | Priority | Today |
|---|---|---|---|
| D1 | Post to Instagram and YouTube | Must | Yes |
| D2 | Post to LinkedIn, X and TikTok | Should | LinkedIn built but off. Others no |
| D3 | Preview title, caption, cover and video as each platform shows it | Must | No |
| D4 | Calendar and queue, with pause, edit and cancel | Must | Partly: command line |
| D5 | Post only the exact version you approved | Must | Partly |
| D6 | Confirm the post is live, save its link, and never post twice | Must | Partly: checked by script |
| D7 | Warn before an account connection expires | Must | No |
| D8 | Use one posting route per account, so two jobs don't clash | Must | No: one daily job is separate |

### Learning

| ID | Requirement | Priority | Today |
|---|---|---|---|
| L1 | Collect views, watch time, shares, saves and follows | Must | Partly |
| L2 | Link results to the hook, format, length, topic and cost | Must | Partly |
| L3 | Run fair tests that change one thing | Should | Partly |
| L4 | Give one short weekly summary: repeat, stop, try | Should | No |

### Recipes, the automatic part

| ID | Requirement | Priority | Today |
|---|---|---|---|
| X1 | Turn a finished project into a reusable recipe | Must | Partly: scripts |
| X2 | Choose the level: ask every time, ask only before posting, or run alone | Must | No |
| X3 | Set a schedule, quality checks, monthly limit and maximum posts | Must | Partly |
| X4 | Stop after a failure, bad results or a platform warning, and tell you | Must | Partly |
| X5 | Keep the topic, script or visuals from becoming copies of each other | Must | No |

**A recipe may run alone only when:** you approved at least five pieces in a row without major changes, its cost is known, its sources are allowed, and you switched it on.

## 9. What needs your approval

| Action | Rule |
|---|---|
| Research, writing, boards, code animation, previews | Agents go ahead |
| Paid generation | Approve the plan and limit once. Ask again only above the limit |
| Your face or voice | Always ask for that project |
| Posting | Always ask, unless it's an approved recipe |
| Deleting originals, adding accounts, changing a budget | Always ask |

Approving a plan never means approving the post.

## 10. What the studio remembers

```
Brand ── accounts, look, voice, references, learnings
  └─ Project ── brief, budget, route
       ├─ Story ── script versions, sources
       ├─ Storyboard ── shots in order
       │     └─ Shot ── words, timing, frame, needs
       │           └─ Asset ── route, rights, cost
       │                 └─ Take ── service, prompt, file, score
       ├─ Versions ── comments, changes, approval
       └─ Posts ── platform, text, link, results
Recipe ── made from a project, with limits and a schedule
```

Plans should be plain files that any agent can read. Large media stays in folders, with the plan pointing to it.

## 11. Conditions it must meet

- **Disk:** this Mac runs short of space (8.4 GB free after a clean-up on 15 December), which is still tight for 3D or video work. Show project size, use previews, and ask before moving old media to outside storage.
- **Long jobs:** they continue after a restart and never repeat a paid job or a post.
- **Failures:** say what failed, what is safe, and what to do next. Never hide a failure.
- **Secrets:** account keys stay in the Mac's secure storage, never in plans, notes or logs.
- **Privacy:** show which files will go to an outside service before the first upload.
- **Rights:** unknown rights are shown as unknown, and block posting until you decide.
- **Earning rules:** YouTube's entry bar doubles on 1 February 2027. Details are in `docs/CHANNEL_TOPIC_RESEARCH.md`.
- **Platform rules:** YouTube requires disclosure of realistic AI-made or altered content. Mass-produced or barely changed reused content can lose monetisation. Instagram limits recommendations for accounts that mostly repost.

## 12. What already exists in the market

| Type | Product | Take this | What it leaves out for us |
|---|---|---|---|
| Storyboard | **LTX Studio** | Script becomes scenes and shots. Saved people and objects. Edit one frame. Moving board and PDF | Our real footage, code animation, full posting |
| Generation | **Higgsfield, Krea, Flora** | Many models in one place, visual canvas, references | Plan-wide cost control and final edit |
| Service access | **fal, Runway, Replicate** | One connection to several models | A story or an editor |
| Editing by text | **Descript** | Transcript edits, AI agent, removed retakes, export to editing apps | Storyboard-led production |
| Recording | **Screen Studio** | Automatic zoom, changeable cursor, camera layouts, all shapes | Story and wider production |
| Clipping | **OpusClip** | Find moments by request, follow the subject, brand templates | Deep original editing |
| Review | **Frame.io** | Comments on moments, versions, comparison *(known features, not confirmed on its pages this time)* | Making the video |
| Posting | **Postiz, Buffer** | Many platforms, calendar, connection for agents | Making the content |
| Code video | **Remotion** | Exact, reusable animation that agents can write | Review and planning |

**Our difference:** these products each cover part of the work. Ours joins the story, real footage, code animation, generation, review and posting in one project, with an agent that understands the whole video. This is my reading of the products above, not proof that no competitor does it.

**Build, connect or borrow:**

| Build ourselves | Connect to | Leave to others for now |
|---|---|---|
| Storyboard, asset plan, take history, review, brand memory, recipes | Generation, voice, music, stock, posting services | Full professional timeline, colour grading, training our own models |

## 13. Biggest gaps today

1. **No visual storyboard.** The current shot plan is a text file without pictures or a rough moving version.
2. **No connected image or video generation.** There is only a plan document for images.
3. **No place to review.** Feedback isn't attached to a moment in the video.
4. **No project view.** Files and status are spread around.
5. **No footage understanding beyond speech,** which dance and personal edits need.

## 14. Prove it before building it

Run three real projects by hand with this spec, using simple boards and files. **You chose the new faceless channel to go first.**

| Order | Project | What it tests |
|---|---|---|
| **1** | First episode of a new faceless channel, plus shorts cut from it or leading to it | Research, storyboard, look and format kits, generation, repeatability |
| **2** | One 30–60 second Feynest launch or update film | Recording, product animation, review |
| **3** | One edit from your own footage | Footage first, beats, no script |

Write down each time we wait, repeat work, lose a file or can't explain something. Those moments show what the tool really needs.

**The first version is good enough when:**

- a project goes from brief to approved video without losing a file or decision
- every shot has an approved frame before paid video starts
- final spending is within 20% of the estimate
- one shot can be replaced without redoing the others
- the second video in a format takes clearly less of your time than the first

## 15. What comes next

After you agree this spec, we sort every numbered ability into one of four groups:

- **Native in Feynest:** used in most projects, needs your eyes or hands, and works better on a canvas
- **Agent skill:** a repeatable method, with no new screen
- **Outside service:** someone else already does it well
- **Not now**

That sorted list is what goes to your Feynest workdesk.

## 16. Decisions

**Decided by you on 15 December 2026**

| Question | Your answer | What it changes |
|---|---|---|
| Your role | Director | Effort goes into storyboard, comparing takes and review. No full timeline for now |
| First project | New faceless channel | See section 14 |
| Past problems | All four: explaining your vision, too many rounds, generic results, scattered process | Sections 5, 8 (review, styles) and the project view matter most |
| Giving your vision | All four: talking, sketching, choosing options, reference videos | The storyboard must accept every one of them |
| Channel goal | Ad income | Needs long videos as well as shorts |
| Length | Shorts to test topics, then long videos from winners | Formats must work at both lengths |
| Style | One look per channel, several formats | The styles and formats part of section 8 |
| Your time | More at first, then less | Recipes start only after early episodes are right |
| Channel topic | The product decision behind how companies win or fail | Brief is in `docs/CHANNEL_BRIEF_DECISION.md` |
| Audience | Global, English | |
| Voice | You record the first episode. Generated voices later, for character videos | Needs recording with easy retakes |
| Characters | One recurring 3D host | Needs the character abilities in section 8 |
| Monthly limit | $50 at most to start | Mostly real footage and things we build |

**Still open:** channel name and look, use of a digital copy of your voice or face, and whether others will use this later.

---

## Sources

Checked 15 December 2026:
[Google prices](https://aistudio.google.com/docs/pricing) ·
[Google video](https://aistudio.google.com/docs/video) ·
[OpenAI closures](https://developers.openai.com/api/docs/deprecations) ·
[fal prices](https://fal.ai/pricing) ·
[Runway prices](https://docs.dev.runwayml.com/guides/pricing/) ·
[ElevenLabs](https://elevenlabs.io/docs/overview/intro) ·
[LTX storyboard](https://ltx.io/studio/platform/ai-storyboard-generator) ·
[Descript](https://www.descript.com/mcp) ·
[Screen Studio](https://screen.studio/) ·
[OpusClip](https://www.opus.pro/) ·
[Postiz](https://docs.postiz.com/public-api/introduction) ·
[YouTube AI disclosure](https://support.google.com/youtube/answer/14328491) ·
[YouTube monetisation](https://support.google.com/youtube/answer/1311392) ·
[Instagram originality](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram)

Higgsfield, Krea, Flora, Replicate and Buffer come from search results and other articles, not a full check of their official pages. Prices change often, so check again before choosing a service.

In this folder: `docs/PRODUCTION_WORKFLOW.md`, `docs/ASSET_SOURCING.md`, `docs/GEMINI_ASSETS_PLAN.md`, `docs/PIPELINE_MAP.md`, `src/shot-plan.ts`.
