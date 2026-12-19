# kids — Open-Source Comparison & Adoption Plan

**Project**: Research-based learning apps for ages 3-10 (web-first)

---

## ✅ NONE NEEDED

This is a complete, independent project with its own full stack:

- **apps/lily-line/** — Number line app (playable)
- **packages/kit/** — Shared: Session, Progress, Localisation, common screens
- **Design rules** (docs/master-plan.md §3.1):
  1. One skill per app
  2. Feedback shows the answer
  3. No extrinsic rewards (no coins, streaks, shops, leaderboards)
  4. No adverts, no accounts, no analytics, no network calls at runtime
  5. Original work only (no recreations)
  6. Children's data stays on device (localStorage only)

---

## 🎯 Current Status

- **Build**: `npm run check && npm test && npm run build` — all pass
- **Lily Line**: Playable number line app
- **Tests**: 7 passed (vitest)
- **Build**: Vite, 54ms
- **Apps planned**: Lily Line → Story Steps → Stop & Go → Story Maker → Shape Builder → Sound Safari → What Else?/Talk Cards/Listen & Colour → Word Garden/Listen & Find → Trace & Write → Pattern Maker/Guess & See/Path Planner

---

## 🎯 Open Items

1. **ts-fsrs** (spaced-repetition scheduler) — planned for step 7
2. **Vetted word lists per language**
3. **Talk Cards** (step 6) & **Word Garden** (step 7)

---

*See ARCHITECTURE_COMPARISON.md for full cross-project analysis.*