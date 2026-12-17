# Kids

Small learning apps for children aged 3 to 10, built on published learning research and tested on
our own kids first. Each app teaches one specific skill. No adverts, accounts, tracking or rewards.

- [docs/README.md](docs/README.md): **index of all the documentation**, with decisions made and decisions waiting.
- [docs/diagrams.md](docs/diagrams.md): fifteen architecture diagrams with explanations.
- [docs/master-plan.md](docs/master-plan.md): **the single reference.** The research, the design rules, all
  fifteen apps, the languages plan (English and the 22 scheduled Indian languages), the open-source
  projects we build on, and the build order.
- [docs/tech-stack.md](docs/tech-stack.md): the two stacks (TypeScript for web, Kotlin Multiplatform for mobile), what they share, and what we leave out.
- [docs/architecture.md](docs/architecture.md): the layers and shared components that let one platform carry all fifteen apps.
- [docs/apps/](docs/apps/README.md): a detailed architecture for each of the fifteen apps.
- [docs/ai-and-on-device-models.md](docs/ai-and-on-device-models.md): where AI and on-device models could help, and where they must not be used. An exploration, not adopted.
- `docs/archive/`: the four earlier documents the plan was merged from. Kept for history; do not update them.
- [AGENTS.md](AGENTS.md): rules for anyone (human or AI) changing this repo.

## Apps

| App | Skill | Status |
|---|---|---|
| [Lily Line](apps/lily-line) | Where numbers sit on a number line (ages 3-10, ten levels from 0-10 up to fractions) | Playable |

## Layout

```
packages/kit/      shared code: adaptive difficulty, on-device storage, speech, sounds, parent gate
apps/lily-line/    the first app
docs/              research and portfolio
```

Web and mobile are separate stacks (see [docs/tech-stack.md](docs/tech-stack.md)). The web apps
are written in TypeScript and built with Vite; they run in any mobile or desktop browser, can be
added to a phone's home screen, and work offline after the first load. The mobile apps will be
Kotlin Multiplatform with Compose, for Android and iOS; none is built yet. Both will read the same
content files.

## Commands

```bash
npm install
npm run dev      # start Lily Line; also prints a network address for a phone or tablet on the same Wi-Fi
npm test         # unit tests
npm run check    # type check
npm run build    # production build in apps/lily-line/dist
npm run diagrams # redraw docs/diagrams/*.png and check every diagram in the docs
```

Opening the network address on a tablet is enough to play. Adding it to the home screen with
offline play needs the page served over HTTPS (for example with `tailscale serve`); this has not
been tried yet.

## How Lily Line works

A number is shown and spoken. The child taps where it lives on the line and the frog hops there. A
fly then appears at the right spot. If the frog was close it catches the fly; otherwise it hops on
to the fly, so the child sees how far off they were. A round is 8 numbers and a missed number comes
back once. Difficulty moves up after a round with 80% caught and down after 40% or less. After three
rounds the frog is full and the app suggests stopping.

Hold the "Grown-ups" button on the home screen for two seconds to see each child's accuracy, change
their level, or turn the voice off.
