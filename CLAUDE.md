# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## What this is

kids: Research-based learning apps for ages 3-10, web-first.
First app: Lily Line (number line) — playable, no git yet for other apps.

## Commands

```bash
# Type-check + test + build
npm run check && npm test && npm run build

# Dev server
npm run dev

# Play at phone size in browser
```

## Architecture

- **apps/lily-line/** — Number line app (playable)
  - `src/levels.ts` — Pure data/functions for levels (unit tested)
  - `packages/kit/` — Shared: Session, Progress, Localisation, common screens
- **Design rules** (docs/master-plan.md §3.1):
  1. One skill per app
  2. Feedback shows the answer
  3. No extrinsic rewards (no coins, streaks, shops, leaderboards)
  4. No adverts, no accounts, no analytics, no network calls at runtime
  5. Original work only (no recreations)
  6. Children's data stays on device (localStorage only)

## Rules

1. **No personal data** — No names, birthdays, photos; voice/drawings on device only
2. **Learning content = pure data + functions** — Unit tested in `apps/lily-line/src/levels.test.ts`
3. **Shared behaviour in `packages/kit`**
4. **Before finishing**: `npm run check && npm test && npm run build`, then play at phone size