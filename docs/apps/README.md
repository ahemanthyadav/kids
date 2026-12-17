# Per-app architecture

One file per app, all in the same format. They detail the app modules described in
[../architecture.md](../architecture.md); the reasons for each app are in
[../master-plan.md](../master-plan.md). Only Lily Line is built: the rest are designs.

| # | App | File | Departs from the standard contract? |
|---|---|---|---|
| 1 | Lily Line | [01-lily-line.md](01-lily-line.md) | No. The reference implementation |
| 2 | Shape Builder | [02-shape-builder.md](02-shape-builder.md) | No |
| 3 | Pattern Maker | [03-pattern-maker.md](03-pattern-maker.md) | Partly: the "invent" task has no right answer |
| 4 | Guess & See | [04-guess-and-see.md](04-guess-and-see.md) | Partly: adapts by idea, not by level |
| 5 | Path Planner | [05-path-planner.md](05-path-planner.md) | No |
| 6 | Story Steps | [06-story-steps.md](06-story-steps.md) | **Yes: judged by a grown-up, not by code** |
| 7 | Sound Safari | [07-sound-safari.md](07-sound-safari.md) | No, but one design per writing-system family |
| 8 | Talk Cards | [08-talk-cards.md](08-talk-cards.md) | **Yes: no judge at all** |
| 9 | Word Garden | [09-word-garden.md](09-word-garden.md) | Partly: the outcome is retention after 21 days |
| 10 | Story Maker | [10-story-maker.md](10-story-maker.md) | **Yes: no judge; levels chosen by the child** |
| 11 | What Else? | [11-what-else.md](11-what-else.md) | **Yes: no judge** |
| 12 | Trace & Write | [12-trace-and-write.md](12-trace-and-write.md) | No |
| 13 | Listen & Colour | [13-listen-and-colour.md](13-listen-and-colour.md) | No |
| 14 | Stop & Go | [14-stop-and-go.md](14-stop-and-go.md) | Partly: the answer is a motion trace |
| 15 | Listen & Find | [15-listen-and-find.md](15-listen-and-find.md) | No |

## Each file contains

1. Module parts and their responsibilities
2. Round flow (state diagram)
3. Content files, with examples
4. Items, answers and judging
5. Levels and adaptation
6. Data recorded
7. Grown-ups view
8. Web and mobile notes
9. Shared test cases
10. Risks and open points

## What the fifteen designs show about the shared contract

- **Four apps have no automatic judge** (Story Steps, Talk Cards, Story Maker, What Else?). The
  contract needs an "observation" variant: what was done and for how long, plus optional grown-up
  ticks, in place of an outcome and an error.
- **Three kinds of adaptation are needed**, not one: by level after a round (most apps), by item
  across days (Sound Safari, Word Garden, Trace & Write), and by span within a round (Listen & Find).
- **Two apps share a phrase builder** that speaks generated sentences (Listen & Colour, Listen &
  Find). It belongs in the kit.
- **Two apps share the story parts and the recorder** (Story Steps, Story Maker).
- **Sentence building across 23 languages** is the hardest shared problem, ahead of any code.

Possible uses of AI in each app are in [../ai-and-on-device-models.md](../ai-and-on-device-models.md).
