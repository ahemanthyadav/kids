# 11. What Else?: architecture

| | |
|---|---|
| Skill | Producing many, varied and unusual ideas |
| Ages | 5-10 |
| Status | Planned |
| Kit components | Session, Progress log, Canvas, Recorder (optional), File store, Voice, common screens |
| Unique to this app | The squiggle generator, the "same start, different idea" loop, and the gallery |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Squiggle generator | Makes a random, simple starting line from a seed number, so the same squiggle can be shown again exactly |
| Object prompts | Pictures of everyday things for "what else could it be?" |
| Idea loop | Presents the same starting point repeatedly; each response is one idea |
| Response capture | A drawing on top of the squiggle, or a spoken idea, or both |
| Constraint cards | Optional limits: "it must be something that flies", "use only three lines" |
| Gallery | All the child's ideas for a prompt, side by side; a guessing mode for a sibling or parent |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Prompt: a squiggle or an object appears
  Prompt --> Idea: child draws on it or says what it could be
  Idea --> Again: "What else?" the same prompt, fresh
  Again --> Idea
  Idea --> Gallery: child taps "that's all" (or after 6 ideas)
  Gallery --> [*]: ideas shown together
```

Nothing is ever marked right or wrong. The only encouragement is the question "what else?".

## 3. Content files

```
content/apps/what-else/
  squiggles.json     generator settings by level (number of curves, corners, closed or open)
  objects.json       object prompts with picture references
  constraints.json   constraint cards
  cases.json         generator test cases
content/art/what-else/       object pictures (SVG)
content/languages/<lang>/
  what-else.json     spoken prompts and constraint wording
```

```json
{ "level": 2, "curves": [2, 3], "corners": [0, 1], "closed": false, "strokeWidth": 6 }
```

Squiggles are generated, not stored, so the supply never runs out. The app is nearly
language-neutral: a handful of spoken phrases per language.

## 4. Items, answers and judging

**No judge.**

- **Item:** a prompt (a squiggle seed or an object) with an optional constraint.
- **Response:** a drawing, a recording, or both.
- **Observation:** number of ideas per prompt (fluency). A grown-up may group ideas into kinds
  (flexibility) in the grown-ups view. Originality is not scored: there is no fair way to do it
  for one child.

## 5. Levels and adaptation

| Level | Prompt | Limit |
|---|---|---|
| 1 | One simple curve | None; aim for 2 ideas |
| 2 | Two or three curves, a corner | None; aim for 3 |
| 3 | Object prompts ("what else could a spoon be?") | None |
| 4 | Any | One constraint card |
| 5 | Two squiggles to combine in one picture | Optional constraint |

The child picks the mode. The app raises the suggested number of ideas gently when the child
regularly exceeds it, and never shows a count as a target on screen.

## 6. Data recorded

Per prompt: seed or object, constraint, number of ideas, time. Each idea as Artwork (strokes over
the squiggle) and an optional Recording. Deletable from the grown-ups area.

## 7. Grown-ups view

Ideas per prompt over time, and the galleries. A prompt for conversation: "Which is the strangest?
Which would nobody else think of?" The view says plainly that this measures practice at producing
ideas and not creativity in general.

## 8. Web and mobile notes

- **Web:** Canvas 2D with pointer events; strokes stored as points so drawings stay small and can
  be replayed.
- **Mobile:** Compose Canvas; stylus pressure where available.
- The squiggle generator must give the same line from the same seed on both stacks, so it uses its
  own simple random-number routine, not the platform's.
- This app is the first user of the kit's Canvas and sets its design.

## 9. Shared test cases

The generator: a given seed and level produces the same points on both stacks; squiggles stay
inside the drawing area; consecutive seeds differ visibly. Stroke data saves and reloads unchanged.

## 10. Risks and open points

- Evidence that idea-generation practice transfers to real-world creativity is modest, and the
  published effect sizes are inflated by publication bias.
- Showing a count of ideas can turn play into a quota. The count stays in the grown-ups view.
- Some children draw the same thing every time. The constraint cards are the gentle nudge.
- An on-device model that guesses what a drawing is could add a playful "is it a...?" response.
  See [../ai-and-on-device-models.md](../ai-and-on-device-models.md); it must never judge the idea.
