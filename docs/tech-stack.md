# Tech stack

Decided 2026-11-19 by the owner: **web and mobile are separate stacks.** This replaces the earlier
single-codebase plan (TypeScript wrapped with Capacitor). The plan for the apps themselves is in
[master-plan.md](master-plan.md).

Status words: **in use** means it is in the repo and working; **planned** means chosen but not yet
added; **to decide** means an open choice. Statements about Kotlin and iOS tooling are from memory
unless a source is given.

## 1. Overview

| | Web | Mobile |
|---|---|---|
| Runs on | Any browser: desktop, tablet, phone | Android and iOS, as installed apps |
| Language | TypeScript | Kotlin |
| UI | DOM, SVG and Canvas | Compose Multiplatform |
| Build | Vite | Gradle (Kotlin Multiplatform) |
| Status | In use: Lily Line is playable | Planned: nothing built yet |

The mobile choice is **Kotlin Multiplatform with Compose Multiplatform**: one Kotlin codebase for
both Android and iOS. I have taken this from the owner's question about KMM; say if native Android
only, or Flutter, was meant instead.

**What the two stacks share is content, not code:** language packs, level definitions, stories,
audio, pictures, the design rules and the test cases (section 4).

## 2. Web stack

| Layer | Choice | Status |
|---|---|---|
| Language | TypeScript 7.0, strict mode | In use |
| Build and dev server | Vite 8.3 | In use |
| Unit tests | Vitest 5.1 | In use |
| End-to-end tests | Playwright, phone-size play-through | Planned |
| Documentation diagrams | Mermaid sources rendered by `tools/render-diagrams.mjs` (uses `mermaid` and `puppeteer-core`, development only) | In use |
| Repo layout | npm workspaces: shared kit plus one folder per app | In use |
| Game screens | Plain DOM, CSS, inline SVG; Canvas 2D for drawing | In use (canvas planned) |
| Other screens (profiles, grown-ups view, editors) | Svelte 5, from the second app on | Planned |
| Sound effects | Web Audio API | In use |
| Voice | Recorded audio files per language; device voice (Web Speech API) as fallback | Device voice in use; recorded audio planned |
| Recording | MediaRecorder API | Planned; needs HTTPS |
| Motion sensing | DeviceMotion events | Planned; needs HTTPS, and a permission tap on iOS |
| Storage | `localStorage` now; IndexedDB for recordings and drawings | In use / planned |
| Offline and install | Service worker and web app manifest | In use; offline play untested |
| Spaced repetition | `ts-fsrs` (MIT) | Planned |
| Block programming | Blockly (Apache-2.0) | Planned |

The web version needs HTTPS for the microphone, motion sensing and offline install. At home that
means something like `tailscale serve`, which is untried.

## 3. Mobile stack

| Layer | Choice | Status |
|---|---|---|
| Language | Kotlin | Planned |
| Shared code across Android and iOS | Kotlin Multiplatform | Planned |
| UI | Compose Multiplatform (stable on Android and iOS) | Planned |
| Build | Gradle | Planned |
| Drawing and game graphics | Compose Canvas | Planned |
| Reading content files | `kotlinx.serialization` (JSON) | Planned |
| Storage | DataStore for settings; a local database (Room or SQLDelight) for play history; app files for recordings and drawings | To decide between Room and SQLDelight |
| Voice | Recorded audio files per language; platform text-to-speech as fallback | Planned |
| Recording, audio playback, motion sensors | Platform APIs behind a small common interface (Android and iOS implementations) | Planned |
| Spaced repetition | A Kotlin FSRS implementation, or a port of the same algorithm | To decide |
| Block programming (Path Planner) | Our own simple block editor in Compose; Blockly is web-only | To decide |
| Unit tests | `kotlin.test` | Planned |
| Android builds | Android SDK and a JDK on the workstation | Not installed |
| iOS builds | A Mac with Xcode and an Apple developer account | Not available yet |

Until a Mac is available, iPhones and iPads are served by the web version in Safari.

## 4. What both stacks share

| Shared item | Form | Why it matters |
|---|---|---|
| Language packs | JSON files plus audio, one folder per language | Translate and record once, for both stacks |
| Level and curriculum data | JSON (ranges, targets, tolerances, teaching order) | The learning design is identical on both |
| Stories, word lists, script data, stroke data | JSON and SVG | Content is the main cost of the project |
| Pictures | SVG where possible | Both stacks can draw vector art |
| Test cases | JSON: inputs and the expected outcomes | Each stack runs the same cases, so the two cannot drift apart silently |
| Design rules and app specifications | `master-plan.md` | One description of how every app must behave |

Today Lily Line's levels are TypeScript code (`apps/lily-line/src/levels.ts`). Moving them into a
shared JSON file is the first step toward this.

## 5. Repository layout (planned)

```
content/     shared: language packs, level data, stories, test cases
web/         the TypeScript workspace (today's packages/ and apps/)
mobile/      the Kotlin Multiplatform project: shared kit module plus one module per app
tools/       Python scripts that prepare content (stories, audio, stroke data)
docs/
```

The current layout (`packages/` and `apps/` at the top level) stays until the mobile project is
started; moving it is a mechanical change.

## 6. How the two stacks work together

1. **Prototype on the web.** A new app is built first in TypeScript, because a browser link is the
   fastest way to put it in front of the kids.
2. **Test for two weeks** against the three tests in the master plan (section 3.3).
3. **Port to mobile only what passes.** By then the design, levels and content are settled, and the
   Kotlin version reuses the content files and test cases.

This keeps the cost of having two stacks down: designs that fail are only ever built once.

## 7. Costs and risks of separate stacks

- **Every app that succeeds is built twice,** and every later change is made twice.
- **Two toolchains to maintain:** Node and Vite, and Gradle and the Android SDK (plus Xcode later).
- **Behaviour can drift** between the two versions. The shared test cases reduce this but only
  cover the logic, not look and feel.
- **Indian-script rendering in Compose is unverified by us.** It must be checked for each script
  before a language ships on mobile.
- **Two libraries have no direct mobile equivalent:** Blockly and `ts-fsrs` (section 3).

## 8. Content tooling (build time)

| Content | Source | Tooling | Status |
|---|---|---|---|
| Stories | StoryWeaver (CC BY 4.0) and our own | Python script converting stories to language-pack files with credits | Planned |
| Generated speech where no recording exists | Open Indian-language speech models (AI4Bharat) | Python, run once on the workstation's GPU; output shipped as audio files | To decide; licences unconfirmed |
| Pictures | Our own, a commissioned illustrator, or open-licensed sets | SVG | To decide |
| Stroke-order data | None found for Indian scripts | Probably a small in-house drawing tool | To decide |

Neither stack makes network calls while a child is using an app.

## 9. Deliberately not used

| Not used | Why |
|---|---|
| Backend, database server, user accounts | Design rule 9: no accounts, no network, data stays on the device |
| Analytics, crash reporting, advertising SDKs | Design rule 9 |
| Cloud speech recognition or cloud text-to-speech | Children's voices would leave the device |
| Capacitor or other web wrappers | Replaced by the native mobile stack |
| Compose for Web | Still Beta according to the Kotlin stability page (checked 2026-11-19); the web has its own stack |
| Flutter, React Native, Rust or Go game engines | One mobile stack is enough |
| AGPL or GPL code | Would force our apps under the same licence if published |

## 10. Quality checks

| Check | Web | Mobile |
|---|---|---|
| Types | `npm run check` (in use) | Kotlin compiler |
| Unit tests | `npm test`, 7 tests (in use) | `kotlin.test` (planned) |
| Shared test cases | Planned | Planned |
| Build | `npm run build` (in use) | Gradle (planned) |
| End-to-end | Playwright (planned). One play-through was done by hand in Chromium | To decide |
| Real devices, real children | Not done yet | Not done yet |

## Sources

- Kotlin Multiplatform, stability of supported platforms: https://kotlinlang.org/docs/multiplatform/supported-platforms.html
- Compose Multiplatform 1.9.0, web target Beta: https://blog.jetbrains.com/kotlin/2025/09/compose-multiplatform-1-9-0-compose-for-web-beta/
