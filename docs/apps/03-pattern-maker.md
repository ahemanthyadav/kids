# 3. Pattern Maker: architecture

| | |
|---|---|
| Skill | Seeing, continuing, translating and inventing patterns |
| Ages | 4-9 |
| Status | Planned |
| Kit components | Adaptive, Session, Progress log, Voice, Sound, common screens |
| Unique to this app | The pattern engine (rules, not stored sequences) and the bead string |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Pattern engine | Generates a sequence from a rule and a set of tokens; finds the unit of repeat; checks whether a child's sequence follows a rule |
| Token sets | Interchangeable "materials": colours, shapes, sizes, sounds, animals |
| Task types | Continue, find the mistake, translate to other tokens, invent |
| Bead string view | A horizontal string with empty slots and a tray of tokens |
| Sound player | Plays a pattern as notes, so a pattern can be heard as well as seen |
| Grown-up material | "Continue my pattern" two-player mode |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Show: pattern appears and plays as sound
  Show --> Fill: child fills the empty slots from the tray
  Fill --> Check: all slots filled
  Check --> Correct: follows the rule
  Check --> ShowUnit: does not, the repeating unit is bracketed and replayed
  ShowUnit --> Fill: wrong beads return to the tray
  Correct --> Show: next pattern
  Correct --> [*]: 6 patterns done
```

In the "invent" task the child builds a pattern and the engine tries to find a rule in it. If it
finds one, the app continues the pattern; if not, it asks the child to show the repeating part.

## 3. Content files

```
content/apps/pattern-maker/
  rules.json      rule templates by level
  tokens.json     token sets and which may be combined
  cases.json      engine test cases
```

```json
{ "id": "abb", "level": 2, "kind": "repeat", "unit": ["A", "B", "B"],
  "show": 7, "blanks": 3, "tasks": ["continue", "mistake", "translate"] }
{ "id": "grow-1", "level": 4, "kind": "grow", "unit": ["A"], "separator": "B", "step": 1 }
```

Patterns are generated from rules, so there is no fixed list to memorise. Language-neutral apart
from spoken instructions.

## 4. Items, answers and judging

- **Item:** a rule, a token set and a task type.
- **Answer:** the tokens placed in the empty slots (or, for "mistake", the slot tapped).
- **Outcome:** all slots right at the first check is a catch; one slot wrong, "close"; otherwise a miss.
- **Error measure:** share of slots wrong.
- **Translate task:** correct if the structure matches (ABB), whichever tokens the child assigns.

## 5. Levels and adaptation

| Level | Rule | Tasks |
|---|---|---|
| 1 | AB | Continue |
| 2 | ABB, AAB, ABC | Continue, find the mistake |
| 3 | Any of the above | Translate to different tokens; to sounds |
| 4 | Growing: 1, 2, 3 of a token | Continue |
| 5 | Two attributes at once (colour AB with size AAB) | Continue, find the mistake |
| 6 | Invent a pattern for someone else | Open-ended |

Up at 80%, down at 40%. Level 3 (translation) is the telling step: a child can pass levels 1-2 by
copying appearance without seeing the rule.

## 6. Data recorded

Attempt: rule, task type, token set, slots wrong, outcome. Invented patterns are saved as Artwork.

## 7. Grown-ups view

Accuracy by rule and by task type, with translation shown separately.

## 8. Web and mobile notes

- **Web:** DOM elements with drag or tap-to-place; Web Audio for notes.
- **Mobile:** Compose with drag gestures; the kit's Sound for notes.
- Tap-to-place (tap a token, tap a slot) must work everywhere, as dragging is hard for small hands.

## 9. Shared test cases

Generation of each rule to a given length; unit detection (`ABBABB` gives `ABB`); structure matching
across token sets; growing rules; rule detection on invented patterns, including sequences with
no rule.

## 10. Risks and open points

- Colour-only tokens exclude colour-blind children: every token set needs a second cue (shape or mark).
- Rule detection on short invented patterns is ambiguous (`ABAB` could be `AB` or `ABAB`); take the shortest.
- Evidence for this skill is cited from memory and needs checking.
