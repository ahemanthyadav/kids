# 5. Path Planner: architecture

| | |
|---|---|
| Skill | Planning a sequence of steps and fixing it when it fails |
| Ages | 6-10 |
| Status | Idea |
| Kit components | Adaptive, Session, Progress log, Sound, common screens |
| Unique to this app | The program model, the interpreter, the block editor and the map |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Program model | A plan as a tree of steps: move, turn, pick up, repeat N, if-wall |
| Interpreter | Runs a plan on a map one step at a time and reports what happened at each step. Pure and identical on both stacks |
| Map model | Grid, walls, start, goal, things to collect |
| Block editor | Lets the child build and edit the plan |
| Runner view | Plays the interpreter's steps as animation, highlighting the block being run |
| Solver (build time) | Finds the shortest plan for each map, to confirm it is solvable and to set a target length |
| Grown-up material | "Be the robot": the child gives spoken instructions across the room |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Plan: map shown, empty plan
  Plan --> Run: child presses go
  Run --> Solved: goal reached
  Run --> Stuck: hit a wall or ran out of steps, the failing block is highlighted
  Stuck --> Plan: the plan is kept for editing
  Solved --> Plan: next map
  Solved --> [*]: 4 maps done
```

The whole plan is written before it runs. A failed plan is edited, never wiped: finding and fixing
the mistake is the skill.

## 3. Content files

```
content/apps/path-planner/
  maps.json       maps, allowed blocks, target plan length
  cases.json      interpreter test cases (plan, map, expected trace)
content/languages/<lang>/   block labels (also shown as icons, so reading is not required)
```

```json
{ "id": "m12", "level": 3, "size": [5, 5], "start": [0, 4, "east"], "goal": [4, 0],
  "walls": [[2, 4], [2, 3]], "blocks": ["forward", "left", "right", "repeat"],
  "targetLength": 5 }
```

## 4. Items, answers and judging

- **Item:** a map with a set of allowed blocks.
- **Answer:** a plan.
- **Outcome:** solved on the first run is a catch; solved after edits, "close"; abandoned, a miss.
- **Also recorded:** number of runs, number of edits between runs, plan length against the target.

## 5. Levels and adaptation

| Level | Blocks available | Maps |
|---|---|---|
| 1 | Forward, turn | Straight lines and one corner |
| 2 | Forward, turn, pick up | Several corners |
| 3 | Adds repeat | Paths with obvious repetition |
| 4 | Repeat inside repeat | Staircases, spirals |
| 5 | Adds "if wall ahead" | One plan that must work on two maps |
| 6 | Fix a broken plan | A given plan with one mistake |

Up after a round with most maps solved on the first or second run; down after a round with
abandoned maps.

## 6. Data recorded

Attempt: map, final plan, runs, edits, plan length, outcome, time.

## 7. Grown-ups view

Share of maps solved on the first run, average number of runs, and whether the child uses repeat
once it is available.

## 8. Web and mobile notes

- **Web:** Blockly (Apache-2.0) for the block editor, converted to the program model before running.
- **Mobile:** Blockly is web-only. Either a simple block editor of our own in Compose, or the app
  stays web-only. To decide when this app is scheduled.
- The interpreter and program model are plain logic and port directly with the shared test cases.
- If the mobile editor is our own, building the same simple editor for the web as well would keep
  the two versions alike and avoid a large library.

## 9. Shared test cases

For each (plan, map) pair: the exact sequence of positions; where a failing plan stops and why;
repeat and nested repeat; the conditional; a step limit that stops endless plans; each map's stored
shortest plan solves it.

## 10. Risks and open points

- The weakest evidence in the portfolio. Claim planning practice only.
- Overlaps with Scratch and similar tools that older children may already use.
- The mobile block editor is real work for a single app; it is the main reason this app is last in
  the build order.
