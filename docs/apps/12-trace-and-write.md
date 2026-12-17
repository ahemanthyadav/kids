# 12. Trace & Write: architecture

| | |
|---|---|
| Skill | Forming letters, numerals and aksharas by hand |
| Ages | 4-8 |
| Status | Planned; last in the build order because of its data needs |
| Kit components | Adaptive, Scheduler, Session, Progress log, Canvas (stroke capture), Voice, Localisation, common screens |
| Unique to this app | Stroke models for every symbol, the stroke comparer, and fading support |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Symbol model | Each symbol as an ordered list of strokes; each stroke is a path with a start point and direction |
| Stroke comparer | Compares the child's strokes with the model: number of strokes, order, direction, shape and placement |
| Support modes | Watch the firefly, trace over the path, join dots, copy beside a model, write from memory |
| Replay view | Plays the child's attempt next to the model, stroke by stroke |
| Pre-writing patterns | Zigzags, loops and waves as drawing games before any symbol |
| Use-it step | Immediately after writing: write the first symbol of a pictured word |
| Teaching order | Per script: simple shapes first, visually similar symbols kept apart |
| Stroke editor (tool) | A small in-house tool for drawing the stroke model of each symbol |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Show: symbol named aloud, firefly draws it
  Show --> Write: child writes with the current level of support
  Write --> Compare: strokes compared with the model
  Compare --> Replay: attempt replayed beside the model, first difference highlighted
  Replay --> Write: try again (up to 3 tries)
  Compare --> UseIt: good enough
  UseIt --> Show: next symbol
  UseIt --> [*]: 5 symbols done
```

## 3. Content files

```
content/languages/<lang>/
  script.json           symbols, teaching order, similar-looking groups
  strokes/<symbol>.json stroke model for each symbol
  audio/symbols/        the name or sound of each symbol
content/apps/trace-and-write/
  patterns.json         pre-writing patterns
  tolerance.json        how strict the comparer is at each support mode
  cases.json            comparer test cases
```

```json
{ "symbol": "क", "strokes": [
    { "path": [[0.20, 0.25], [0.80, 0.25]], "note": "top line, left to right" },
    { "path": [[0.50, 0.25], [0.50, 0.85]] },
    { "path": [[0.50, 0.50], [0.30, 0.42], [0.28, 0.60], [0.50, 0.58]] } ] }
```

Coordinates are fractions of the writing box, so models are independent of screen size.

## 4. Items, answers and judging

- **Item:** a symbol with a support mode.
- **Answer:** the child's strokes as timed points.
- **Comparison, in order:** right number of strokes; right order; each stroke starts near the right
  place and runs the right way; each stroke's shape is close to the model after scaling.
- **Error:** average distance between the child's strokes and the model, as a share of the box.
- **Outcome:** catch, close or miss by tolerance, which loosens for younger age bands. The feedback
  always names one thing ("start at the top"), never a mark out of ten.

## 5. Levels and adaptation

| Support mode | What the child sees |
|---|---|
| 1 Trace | The full path, with an animated start dot |
| 2 Dots | Start dot and a few guide dots |
| 3 Copy | The model beside an empty box |
| 4 Memory | An empty box and the spoken name only |

Support fades per symbol: two good attempts move that symbol to the next mode. The research found
the benefit in freehand writing and not in tracing, so the aim is to reach mode 3 or 4 quickly.
The Scheduler brings each symbol back at mode 4 on later days.

Symbol sets grow by script: for English, lines and circles, then lowercase by shape family, then
capitals and numerals. For akshara scripts, vowels and simple consonants, then the rest by visual
complexity, then vowel signs, then common conjuncts.

## 6. Data recorded

Attempt: symbol, support mode, stroke-count match, order match, error, outcome. Schedule entry per
symbol. The best recent attempt of each symbol as Artwork for the child's "page".

## 7. Grown-ups view

A grid of the script's symbols showing the support mode reached for each, and symbols that keep
slipping. A reminder to follow up with pencil and paper, with a printable sheet of the week's symbols.

## 8. Web and mobile notes

- **Web:** Canvas 2D with pointer events (pressure and tilt where a stylus provides them).
- **Mobile:** Compose Canvas with the platform's low-latency stylus input; this app benefits most
  from being native.
- The comparer is pure logic over point lists and ports with its test cases.
- Symbols with detached marks, and scripts with a connecting top line, need rules for which strokes
  may be joined or reordered.

## 9. Shared test cases

For sample symbols: a correct attempt passes; reversed direction, wrong order, missing stroke and
mirror image each fail for the right reason; scaling and small shifts do not cause failure. Every
stroke model: paths inside the box, at least two points per stroke.

## 10. Risks and open points

- **Stroke data is the blocker.** No open source of stroke-order data for Indian scripts has been
  found. Each script needs hundreds of symbols drawn in the stroke editor and checked by someone
  who teaches that script.
- "Correct" stroke order varies between schools and regions; the comparer needs alternates.
- A finger on glass is not a pencil. A stylus is strongly preferred, and transfer to paper is uncertain.
- An on-device handwriting recogniser could complement the comparer by confirming that the result
  is legible. See [../ai-and-on-device-models.md](../ai-and-on-device-models.md).
