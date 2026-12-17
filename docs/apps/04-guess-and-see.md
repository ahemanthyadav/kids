# 4. Guess & See: architecture

| | |
|---|---|
| Skill | Predicting, observing and explaining |
| Ages | 5-10 |
| Status | Planned |
| Kit components | Adaptive, Session, Progress log, Voice, Sound, Recorder (optional), common screens |
| Unique to this app | Small simulations ("labs") and the predict-observe-explain sequence |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Lab interface | What every lab provides: a set-up, the possible predictions, a simulation to play, the true outcome, and the reasons on offer |
| Labs | Sink or float; ramps; shadows; balance scale; mixing colours. Each is a separate small module |
| Trial builder | Chooses the next set-up so that it differs from the last in exactly one thing |
| Prediction step | The child must commit to a guess before anything moves |
| Explanation step | Pick a reason from pictures, or say one aloud (recorded, not scored) |
| Idea tracker | Maps trials to the underlying idea (such as "size is not weight") and tracks each idea separately |
| Grown-up material | A "try it for real" card for each lab |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Setup: objects shown and named
  Setup --> Predict: "What will happen?" child picks an outcome
  Predict --> Observe: simulation plays, cannot be skipped
  Observe --> Compare: prediction shown next to the outcome
  Compare --> Explain: "Why?" pick or say a reason
  Explain --> Setup: next trial changes one thing
  Explain --> [*]: 5 trials done
```

A wrong prediction is treated as the interesting case: the app says "Surprise!", never "wrong".

## 3. Content files

```
content/apps/guess-and-see/
  labs/sink-float.json     objects, their properties, the ideas each trial tests
  labs/ramps.json
  ideas.json               the ideas, their order, and common wrong beliefs
  cases.json               outcome test cases for every lab
content/art/guess-and-see/ objects and scenes (SVG)
content/languages/<lang>/  object names, questions, reasons
```

```json
{ "id": "metal-boat", "lab": "sink-float", "idea": "shape-matters",
  "object": { "material": "steel", "shape": "bowl", "mass": 200, "volume": 600 },
  "predictions": ["sinks", "floats"],
  "reasons": ["it-is-heavy", "it-is-metal", "it-holds-air-space", "it-is-big"],
  "trueReason": "it-holds-air-space" }
```

## 4. Items, answers and judging

- **Item:** a set-up in a lab, tagged with the idea it tests.
- **Answers:** a prediction, then a reason.
- **Outcome:** recorded as two separate facts, prediction right or wrong and reason right or wrong.
  Neither is shown as a score.
- **Simulation outcome:** computed from the object's properties by a simple rule (floats if mass
  divided by volume is below water's), not animated by hand, so results are always consistent.

## 5. Levels and adaptation

| Level | What the child does |
|---|---|
| 1 | Single facts with familiar objects (stone, leaf, apple) |
| 2 | Pairs that break a wrong belief (a big log floats; a small coin sinks) |
| 3 | One-thing-changed sequences leading to a rule |
| 4 | The child chooses which two objects to compare to test an idea |
| 5 | The child designs the test: "How could we find out if shape matters?" |

Adaptation here is by idea, not by a single level number: an idea is revisited until the child
predicts it correctly on two different days, then the next idea opens.

## 6. Data recorded

Attempt: lab, set-up, idea, prediction, prediction correct, reason chosen, reason correct, time.
Optional spoken explanations as Recordings.

## 7. Grown-ups view

Per idea: prediction accuracy over time (not per session), and which wrong reasons the child
chooses most. That list is the conversation starter.

## 8. Web and mobile notes

- **Web:** each lab draws on a Canvas with a small step-by-step simulation.
- **Mobile:** Compose Canvas; the outcome rules ported with their test cases. Animation may differ
  in detail between stacks, but outcomes must not.
- PhET's research-backed simulations are the model to study; their licence is unconfirmed, so no
  code is reused.

## 9. Shared test cases

For every set-up in every lab: the computed outcome matches the stated outcome; the stated true
reason is among the offered reasons; consecutive trials in a sequence differ in exactly one property.

## 10. Risks and open points

- **A simulation that behaves unlike the real world teaches something false.** Each lab needs
  checking against a real experiment before release.
- Reasons offered as pictures can give the answer away; wording and distractors need care.
- Content-heavy: each lab is a small design project of its own.
- Evidence for the method is cited from memory and needs checking.
