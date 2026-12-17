# 1. Lily Line: architecture

| | |
|---|---|
| Skill | Knowing where numbers sit on a number line |
| Ages | 3-10 |
| Status | **Built** on the web (`apps/lily-line`); not yet on mobile |
| Kit components | Adaptive, Session, Progress log, Voice, Sound, Localisation, common screens |
| Unique to this app | The number line, frog and fly; the distance-based judge |

## 1. Module parts

| Part | Responsibility | Today |
|---|---|---|
| Curriculum | Ten levels: range, pads or free line, labels, ticks, tolerance, item pool | `src/levels.ts` (code; to become `content/apps/lily-line/levels.json`) |
| Judge | (level, target, guess) to outcome and error | `judge()` in `src/levels.ts`, unit-tested |
| Position mapping | Value to a place along the line (0 to 1) and back; snapping to pads | `position()`, `guessAt()` |
| Round screen | Pond, line, pads, frog hop, fly reveal, counting animation | `src/main.ts`, `src/style.css` |
| Grown-up material | One question per level; meaning of "average miss" | `talk` field in each level |
| Profiles, grown-ups view, attempt log | Shared concerns | Inside `src/main.ts`; **to move into the kit** |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Present: 8 targets picked, spread across the range
  Present --> Waiting: number shown and spoken
  Waiting --> Hopping: child taps the pond
  Hopping --> Reveal: frog lands, fly appears at the true spot
  Reveal --> Counting: pad levels only, pads light up 1..target
  Counting --> Feedback
  Reveal --> Feedback
  Feedback --> Present: catch, or frog hops on to the fly
  Feedback --> RoundEnd: no targets left
  RoundEnd --> [*]
```

A missed target is put back into the queue three places later, once, and a round never exceeds
ten targets.

## 3. Content files

```
content/apps/lily-line/
  levels.json     the ten levels (language-neutral)
  prompts.json    phrase names this app speaks: "hop_to", "you_caught", "new_pond", "frog_full"
  cases.json      judge and mapping test cases
content/languages/<lang>/
  strings.json    the phrases above, and number names where the voice needs them
  audio/numbers/  recorded number names (0-20, tens, hundreds; fractions by name)
```

```json
{ "id": 5, "min": 0, "max": 100, "pads": false, "labels": [0, 50, 100],
  "ticks": [10, 20, 30, 40, 60, 70, 80, 90], "tolerance": 0.08,
  "pool": { "type": "integers", "from": 1, "to": 99 }, "talk": "lily.talk.5" }
```

Spoken numbers above 20 are assembled from recorded parts according to each language's rules, or
spoken by the device voice where no recording exists. This is the hardest language-specific part.

## 4. Items, answers and judging

- **Item:** a target value with a display label and a spoken form (`7`, `1/2` "one half", `-3` "minus 3").
- **Answer:** a position along the line from 0 to 1, converted to a value. On pad levels it snaps
  to the nearest whole number.
- **Error:** distance from the target divided by the length of the line.
- **Outcome:** on pad levels, exact is a catch and one pad off is "close". On free lines, error
  within the tolerance is a catch and within twice the tolerance is "close". Otherwise a miss.

## 5. Levels and adaptation

| Level | Line | Support | Tolerance |
|---|---|---|---|
| 1 | 0-10 | Numbered pad at every number | Exact |
| 2 | 0-10 | Pads, only 0, 5, 10 numbered | Exact |
| 3 | 0-10 | Ends labelled | 10% |
| 4 | 0-20 | Ends and middle labelled | 10% |
| 5 | 0-100 | Tens marked; 0, 50, 100 labelled | 8% |
| 6 | 0-100 | Ends labelled | 10% |
| 7 | 0-1000 | Hundreds marked | 8% |
| 8 | 0-1000 | Ends labelled | 10% |
| 9 | -10 to 10 | Ends and zero labelled | 8% |
| 10 | 0-1 (fractions) | Ends labelled | 8% |

Starting level by age band: 3-4 at 1, 5-6 at 3, 7-8 at 5, 9-10 at 7. After a round: up one level
at 80% caught or more, down one at 40% or less.

## 6. Data recorded

Attempt: profile, level, target, guess, error, outcome, time. Stored today under the browser key
`kids.lily-line.v1` (last 400 attempts per child); to move to the kit's Progress log.

## 7. Grown-ups view

Per level: tries, share caught, average miss, average miss over the last 10. Learning shows as the
last-10 figure falling below the average. Level can be set by hand.

## 8. Web and mobile notes

- **Web:** DOM elements positioned by a CSS variable along the line; frog hop is a CSS animation.
- **Mobile:** one Compose Canvas for the pond; the same position mapping and judge, ported.
- **Right-to-left languages:** the number line stays left to right; to confirm with a native speaker.

## 9. Shared test cases

Judge outcomes at, inside and outside each tolerance; pad snapping; clamping of taps beyond the
ends; the negative line (0 sits at the midpoint); every pool value inside its line. Seven such
tests exist today in `src/levels.test.ts`.

## 10. Risks and open points

- Never played on a real phone or by a child; spoken prompts unheard.
- Pads are small on a narrow phone in portrait (about 25 px); landscape is better for ages 3-4.
- Number names in 23 languages need a rule set per language.
