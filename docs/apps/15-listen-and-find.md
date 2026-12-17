# 15. Listen & Find: architecture

| | |
|---|---|
| Skill | Holding spoken instructions in mind and acting on them in order |
| Ages | 4-10 |
| Status | Planned |
| Kit components | Adaptive, Session, Progress log, Voice, Localisation, Recorder (for the child-as-leader mode), common screens |
| Unique to this app | Scenes of tappable objects, the multi-step instruction generator, and span-based adaptation |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Scene model | A calm picture with tappable objects, each tagged (kind, colour, size, position) |
| Instruction generator | Builds a sequence of steps, each identifying exactly one object, with linking words (then, before, after, except) |
| Phrase builder | Speaks the instruction from recorded parts; shared with Listen & Colour |
| Input gate | The scene does not respond until the instruction has finished |
| Sequence checker | Compares the taps with the required order |
| Replay | On a mistake, repeats the instruction while the objects light up in order |
| Scene story | A small story revealed step by step by the instructions in a scene |
| Leader mode | An older child records their own instruction for a sibling; the grown-up or sibling judges |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Speak: instruction spoken once, scene inactive
  Speak --> Tap: scene becomes active
  Tap --> Tap: each tap is checked against the next expected step
  Tap --> Right: all steps done in order
  Tap --> Replay: wrong object or order, instruction replays with objects lighting in sequence
  Replay --> Tap: one retry
  Right --> Speak: next instruction
  Right --> [*]: 8 instructions done
```

The "hear it again" button exists but its use is recorded: needing a repeat is information.

## 3. Content files

```
content/apps/listen-and-find/
  scenes/<id>.svg         the picture
  scenes/<id>.json        objects, tags, and the scene's small story
  templates.json          instruction templates by level
  cases.json              generator and checker test cases
content/languages/<lang>/
  listen-and-find.json    words and sentence patterns (shares vocabulary with Listen & Colour)
  audio/find/             recordings
```

```json
{ "level": 3, "steps": 3, "links": ["then", "then"],
  "example": "Touch the red bird, then the big tree, then the door." }
{ "level": 5, "steps": 2, "links": ["before"],
  "example": "Before you touch the boat, touch the small cloud." }
```

## 4. Items, answers and judging

- **Item:** an instruction with a number of steps (its span).
- **Answer:** the ordered taps.
- **Outcome:** all steps right in order at the first hearing is a catch; right after one replay,
  "close"; otherwise a miss.
- **Error type recorded:** wrong object, right objects in the wrong order, or a step left out.

## 5. Levels and adaptation

| Level | Instruction |
|---|---|
| 1 | One step with one describing word |
| 2 | Two steps, "then" |
| 3 | Three steps, "then" |
| 4 | Four or five steps |
| 5 | "Before" and "after", where spoken order differs from the order to act |
| 6 | "Everything except", and conditions ("if there is a cat, touch it; if not, touch the door") |

Adaptation follows the standard method for memory span: the number of steps rises after two
successes in a row at a span and falls after two failures, so the child spends most of the time at
the edge of what they can hold. The grown-ups view reports that span.

## 6. Data recorded

Attempt: scene, instruction, span, taps, error type, repeats used, outcome, language.

## 7. Grown-ups view

Longest instruction followed without a repeat, over time. Kinds of mistake. A plain statement that
this practises following spoken instructions and is not expected to raise memory in general. The
kitchen version of the game with real objects.

## 8. Web and mobile notes

- **Web:** SVG scenes with tappable paths.
- **Mobile:** the same scene data drawn in Compose.
- Shares the phrase builder, vocabulary and much of its art with Listen & Colour. Building that
  app first makes this one small.
- Works as second-language listening practice when the profile has a second language.

## 9. Shared test cases

Every generated step identifies exactly one object; no two steps in an instruction name the same
object; "before" and "after" instructions produce the right required order; checker results for
each error type; span adaptation from sequences of outcomes.

## 10. Risks and open points

- **Limited transfer.** Research on memory training finds gains on the trained task and little
  beyond it. The honest claim is better listening to instructions, which is useful in itself.
- The same sentence-building problems across languages as Listen & Colour.
- Risk of being dull. The scene's story and the leader mode are what make it a game; they need
  testing with the kids.
