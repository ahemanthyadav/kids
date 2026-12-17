# Rules for working in this repo

1. **The ten design rules in `docs/master-plan.md` section 3.1 are binding.** In particular: one skill per
   app, feedback that shows the answer, no extrinsic rewards (coins, streaks, shops, leaderboards),
   no adverts, no accounts, no analytics, no network calls at runtime.
2. **A new app needs an entry in `docs/master-plan.md` (sections 1 and 4) first**, naming the skill and the published
   evidence for it. If the evidence is weak, say so there.
   That file is the single reference: update it, not the copies in `docs/archive/`.
3. **Mark every research claim** as checked (with a link) or cited from memory. Never invent a
   citation or an effect size.
4. **Original work only.** No recreations of existing games, characters, art or music.
5. **Children's data stays on the device.** Profiles hold an avatar and play history, never a name,
   birthday or photo. Voice recordings and drawings are stored on the device only, are never
   uploaded, and can be deleted from the grown-ups view.
6. **Learning content is pure data and functions** (see `apps/lily-line/src/levels.ts`) with unit
   tests. Shared behaviour goes in `packages/kit`.
7. Before finishing a change: `npm run check && npm test && npm run build`, then play a round in a
   browser at phone size.
8. No personal details, IP addresses or secrets in tracked files.
