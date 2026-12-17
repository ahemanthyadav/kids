# Architecture: one platform, many apps

Written 2026-11-19. How the fifteen apps in [master-plan.md](master-plan.md) are built from shared
parts, on the two stacks described in [tech-stack.md](tech-stack.md). Almost all of this is design:
section 10 says what exists today.

The full set of diagrams, with explanations, is in [diagrams.md](diagrams.md).

## 1. The idea in brief

- **Three layers.** Shared *content* at the bottom, a *kit* of reusable components in the middle,
  and thin *app modules* on top. An app module contains only what is unique to its skill.
- **The kit exists twice**, once in TypeScript and once in Kotlin, with the same components, the
  same names and the same behaviour. Content and test cases are the single copy both read.
- **One shell hosts all the apps** (recommended, section 3). A child has one profile, one language
  choice and one grown-ups view across every app.

```mermaid
flowchart TB
  subgraph Apps["App modules (one per skill)"]
    A1[Lily Line] --- A2[Story Steps] --- A3[Stop & Go] --- A4[... 12 more]
  end
  subgraph Shell["Shell"]
    S1[Home and app picker] --- S2[Profiles] --- S3[Grown-ups area]
  end
  subgraph Kit["Kit (TypeScript for web, Kotlin for mobile)"]
    direction LR
    K1[Learning engine] --- K2[Content and language] --- K3[Device services] --- K4[UI components] --- K5[Storage]
  end
  subgraph Content["Shared content (plain files)"]
    C1[Language packs] --- C2[Curriculum data] --- C3[Stories and media] --- C4[Test cases]
  end
  Tools[Content tools, Python] --> Content
  Apps --> Shell --> Kit --> Content
  Apps --> Kit
```

Dependencies only point downward. An app module never talks to the browser or the phone directly,
and never reads another app's data. That is what lets the same app design exist on both stacks.

## 2. Layers and their responsibilities

| Layer | Owns | Does not own |
|---|---|---|
| **Content** | Every word, sound, picture, level definition and story, per language | Any behaviour |
| **Kit** | Everything two or more apps need: adapting difficulty, speaking, recording, drawing, storing, profiles, the grown-ups area, common screens | Anything specific to one skill |
| **Shell** | Starting up, choosing a child, choosing an app, the stop-after-three-rounds nudge, the grown-ups gate | Game rules |
| **App module** | The game: how a question is posed, how an answer is judged, what the feedback looks like | Storage, audio, languages, profiles |
| **Content tools** | Importing, generating, checking and packaging content at build time | Anything that runs on the child's device |

## 3. One shell or fifteen separate apps

| | One shell with app modules (recommended) | Fifteen separate installs |
|---|---|---|
| Child's profile and progress | Shared automatically | Hard on mobile: separate apps cannot easily share data |
| Language packs | Downloaded once | Duplicated in every app |
| Grown-ups view | One place for everything | Fifteen places |
| Installing | Once | Fifteen times |
| Store listing later | One listing; also possible to release a single app as shell plus one module | One listing per app |

**Recommendation: one shell.** On the web this is one site where each app loads on demand. On
mobile it is one installed app. Each app module can still be built as a standalone app (the shell
plus that one module) if a separate release is ever wanted, so nothing is lost.

This is the owner's decision to confirm, because the original idea was "a bunch of apps".

## 4. Kit components

Each component has the same name and contract on both stacks.

### Learning engine

| Component | What it does | Used by |
|---|---|---|
| **Adaptive** | Picks the level after each round, aiming at about 80% success. Chooses items spread across the range. Brings a missed item back later in the round. | Every app |
| **Scheduler** | Decides which items return on which day (spaced repetition). | Sound Safari, Word Garden, Trace & Write |
| **Session** | Round length, the real ending, the nudge to stop after three rounds, calm pacing between items. | Every app |
| **Progress log** | Records every attempt in one common form (section 6) and answers questions such as "error at level 5 over the last two weeks". | Every app, grown-ups area |

### Content and language

| Component | What it does |
|---|---|
| **Content loader** | Loads a language pack and curriculum files on demand, checks their version, and falls back (home language, then English) when something is missing. |
| **Localisation** | Interface phrases, number names, native numerals, right-to-left layout, the right font per script. |
| **Voice** | Plays a spoken prompt by name. Order of preference: the family's own recording, the shipped recording, the device voice. |

### Device services

| Component | What it does | Used by |
|---|---|---|
| **Sound** | Short effects and music loops. | Every app |
| **Recorder** | Asks for the microphone, records, stores on the device, plays back, deletes. | Story Steps, Story Maker, Word Garden, What Else?, family prompt recording |
| **Canvas** | Finger or stylus drawing, captured as strokes; colour fill; save as a picture. | What Else?, Trace & Write, Listen & Colour, Story Maker, Word Garden |
| **Motion** | Reports how still the device is. | Stop & Go |
| **Permissions** | One polite, spoken, child-proof way of asking for microphone or motion access, with a grown-up present. | Recorder, Motion |

### Interface components

| Component | What it does |
|---|---|
| **Common screens** | Round-end screen, grown-up question card, progress dots, big buttons, "hear it again" button. |
| **Feedback** | The shared pattern for showing the right answer without a buzzer or a red cross. |
| **Grown-ups area** | Hold-to-open gate; per-child accuracy for every app; level override; language and voice settings; recording the family's prompts; deleting recordings, drawings and profiles. |
| **Profiles** | Up to six children per device: avatar, age band, home language, optional second language. No names, birthdays or photos. |

### Storage

| Component | Holds | Web | Mobile |
|---|---|---|---|
| **Settings store** | Profiles, preferences | `localStorage` | DataStore |
| **Progress store** | Attempts, schedule entries | IndexedDB | Local database |
| **File store** | Recordings, drawings, downloaded packs | IndexedDB | App files |

Apps reach all three only through the kit, so the storage technology can change without touching an app.

## 5. The app module contract

Every app supplies the same five things. Written here in neutral terms; each stack expresses it in
its own language.

| Part | Meaning | Lily Line example |
|---|---|---|
| **Descriptor** | Id, skill sentence, age range, evidence note, which kit components it needs, which languages it supports | `lily-line`, "where numbers sit on a line", 3-10, needs Adaptive and Voice |
| **Curriculum** | Levels and item pools, as content files | Ten levels from 0-10 with pads to fractions |
| **Judge** | Pure function: (level, item, answer) to outcome and error | Distance from target as a share of the line |
| **Round screen** | The game itself: presents an item, takes an answer, shows the feedback | The pond, frog and fly |
| **Grown-up material** | The question for each level, and how this app's numbers should be read | "Is 12 closer to 10 or to 20?"; "average miss" |

The kit drives the loop and the app fills in the game:

```mermaid
sequenceDiagram
  participant Shell
  participant Kit
  participant App as App module
  Shell->>Kit: start round (child, app)
  Kit->>Kit: Adaptive picks level and items
  loop each item
    Kit->>App: present item
    App->>Kit: Voice: say prompt
    App->>App: child answers
    App->>Kit: Judge result (outcome, error)
    Kit->>Kit: Progress log records it, Adaptive may requeue
    App->>App: show where the right answer was
  end
  Kit->>Kit: choose next level, update Scheduler
  Kit->>Shell: round-end screen, grown-up question, stop nudge
```

The **Judge** and the **Curriculum** are the parts that must be identical on web and mobile. They
are checked by the shared test cases.

The contract is worked out in detail for each app in [apps/](apps/README.md). Four apps have no
automatic judge and need an "observation" variant of it.

## 6. Data model (all on the device)

| Record | Fields | Notes |
|---|---|---|
| **Profile** | id, avatar, age band, home language, second language | Never a name, birthday or photo |
| **Attempt** | profile, app, skill, item, level, outcome, error, language, time | One common form for every app; this is what the grown-ups view reads |
| **Level state** | profile, app, current level, rounds played | |
| **Schedule entry** | profile, app, item, due date, memory strength | Only for apps using the Scheduler |
| **Recording** | profile or family, app, purpose, file, time | Deletable from the grown-ups area |
| **Artwork** | profile, app, strokes or picture, time | Deletable from the grown-ups area |
| **Settings** | voice on or off, interface language, installed packs | |

There is no server copy of any of this, and no export unless a grown-up asks for one.

## 7. Shared content

```
content/
  schema/                 what each file type must contain, with a version number
  languages/
    en/  hi/  ta/ ...     one folder per language
      strings.json        interface phrases and number names
      audio/              recorded prompts, by prompt name
      script.json         symbols, teaching order, stroke data (for Sound Safari, Trace & Write)
      words.json          vocabulary lists by age band
      stories/            stories with pictures, credits and licence
  apps/
    lily-line/
      levels.json         curriculum for this app (language-neutral)
      prompts.json        which phrases this app speaks
      cases.json          test cases: inputs and expected outcomes
    story-steps/ ...
  art/                    shared pictures (SVG)
```

Rules for content:

- **Language-neutral and language-specific are kept apart.** Lily Line's levels are the same in
  every language; only the spoken phrases differ.
- **Every file states its schema version.** The loader refuses a pack it does not understand.
- **Every story, picture and sound carries its source and licence**, shown in the grown-ups area.
- **A language is offered for an app only when its pack is complete for that app** and a native
  speaker has reviewed it.

## 8. Which app needs which component

| App | Adaptive | Voice | Recorder | Canvas | Motion | Scheduler | Stories | Script data |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 1 Lily Line | ● | ● | | | | | | |
| 2 Shape Builder | ● | | | ● | | | | |
| 3 Pattern Maker | ● | ● | | | | | | |
| 4 Guess & See | ● | ● | ○ | | | | | |
| 5 Path Planner | ● | | | | | | | |
| 6 Story Steps | | ● | ● | | | | ● | |
| 7 Sound Safari | ● | ● | | | | ● | | ● |
| 8 Talk Cards | | ○ | | | | | | |
| 9 Word Garden | | ● | ● | ○ | | ● | | |
| 10 Story Maker | | | ● | ● | | | ● | |
| 11 What Else? | | | ○ | ● | | | | |
| 12 Trace & Write | ● | ● | | ● | | ● | | ● |
| 13 Listen & Colour | ● | ● | | ● | | | | |
| 14 Stop & Go | ● | | | | ● | | | |
| 15 Listen & Find | ● | ● | | | | | | |

● required, ○ optional. Every app also uses Session, Progress log, Sound, Localisation, common
screens, Profiles and the grown-ups area.

Three apps need something no other app does: Shape Builder (dragging and rotating pieces), Path
Planner (a block editor) and Guess & See (small physical simulations). Those parts stay inside the
app module.

## 9. Order of building the kit

Components are built when the first app needs them, not before.

| Step | Kit work | Unlocks |
|---|---|---|
| 0 | Move Lily Line's levels to content files. Content loader, Localisation, Voice with recorded audio. Profiles, grown-ups area and Progress log moved from Lily Line into the kit. Shell. | Second language for Lily Line; every later app |
| 1 | Recorder, File store, Permissions | Story Steps, then Story Maker, What Else?, Word Garden |
| 2 | Motion | Stop & Go |
| 3 | Canvas | Story Maker drawing, What Else?, Listen & Colour, Shape Builder |
| 4 | Scheduler | Sound Safari, Word Garden |
| 5 | Stroke capture and comparison on top of Canvas | Trace & Write |

On mobile, the Kotlin kit follows the same order, one step behind the web, as apps pass their
tests and are ported.

## 10. What exists today

| Part | State |
|---|---|
| Web kit (`packages/kit`) | Small: level adaptation, spread item picking, a simple store, device voice, tones, hold-to-open gate |
| Lily Line (`apps/lily-line`) | Playable. Its levels and judge are already pure and unit-tested, which matches the contract. Profiles, the grown-ups view and the attempt log live inside the app and need moving into the kit |
| Shell | Does not exist; Lily Line is its own page |
| Shared content folder | Does not exist; levels are TypeScript code and phrases are English strings in the code |
| Mobile kit and apps | Nothing built |
| Content tools | Nothing built |

## 11. Decisions and risks

- **To confirm: one shell hosting all apps** (section 3).
- **Keeping two kits in step** is the main ongoing cost. The contract in section 5, the shared
  content and the shared test cases are the defence; look and feel can still drift.
- **The contract is drawn from one built app.** Story Steps and Stop & Go are very different from
  Lily Line (no right answer to judge in a retelling; the child is away from the screen), so expect
  the contract to change when they are built. Build those two before fixing it.
- **Content volume.** Fifteen apps in 23 languages is a great deal of recorded audio. The
  completeness rule in section 7 lets languages arrive app by app.
