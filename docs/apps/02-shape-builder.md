# 2. Shape Builder: architecture

| | |
|---|---|
| Skill | Turning and combining shapes in the mind |
| Ages | 4-10 |
| Status | Planned |
| Kit components | Adaptive, Session, Progress log, Sound, Canvas (for free build), common screens |
| Unique to this app | Piece geometry, the commit-before-placing interaction, puzzle generation and checking |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Geometry | Pieces as polygons on a grid; rotate by quarter or eighth turns; flip; test whether a placed piece lies inside the silhouette without overlap |
| Puzzle set | Silhouettes with one known solution each, tagged by difficulty |
| Puzzle checker (build time) | Confirms each puzzle is solvable and counts its solutions |
| Choice step | The child picks a piece and its orientation from a tray *before* it moves |
| Placement view | Animates the chosen piece into the gap, or out again with the gap outlined |
| Free build | A blank board with all pieces, saved as Artwork |
| Grown-up material | A paper cut-out sheet of the same pieces to print |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> ShowPuzzle: silhouette with one gap highlighted
  ShowPuzzle --> Choose: tray shows 3-4 piece-and-rotation options
  Choose --> Fits: correct option
  Choose --> Slides: wrong option, piece is tried and slides out, gap shape is outlined
  Slides --> Choose: that option is greyed
  Fits --> ShowPuzzle: next gap
  Fits --> Picture: silhouette complete, picture revealed
  Picture --> [*]
```

A round is two or three silhouettes. The child never drags and twists by trial and error: choosing
first is what makes the turning happen in the head.

## 3. Content files

```
content/apps/shape-builder/
  pieces.json     the piece set (seven classic pieces, plus extras)
  puzzles.json    silhouettes, solutions and difficulty tags
  cases.json      geometry test cases
content/art/shape-builder/   the revealed pictures (SVG)
```

```json
{ "id": "boat-01", "level": 3, "grid": 8,
  "solution": [ { "piece": "tri-large", "at": [0, 4], "turn": 90, "flip": false } ],
  "order": ["tri-large", "square", "tri-small"],
  "distractors": "auto" }
```

Language-neutral apart from the names of the pictures.

## 4. Items, answers and judging

- **Item:** one gap in a silhouette, with a set of options (one correct; distractors are the right
  piece wrongly turned, a mirror image, or a similar piece).
- **Answer:** the chosen option.
- **Outcome:** correct at the first choice is a catch; at the second, "close"; otherwise a miss.
- **Error type recorded:** wrong rotation, mirror image or wrong piece. This is the informative part.

## 5. Levels and adaptation

| Level | Pieces | What the options test |
|---|---|---|
| 1 | 2-3, inner lines shown | Which piece (no turning) |
| 2 | 3-4, inner lines shown | Quarter turns |
| 3 | 4-5, inner lines shown | Quarter and eighth turns |
| 4 | 5-7, inner lines hidden | Turns; the child also chooses which gap to fill next |
| 5 | 7 | Mirror-image distractors |
| 6 | No silhouette | "Which of these is the same shape turned round?" |

Up at 80% first-choice correct over a round, down at 40%.

## 6. Data recorded

Attempt: puzzle, gap, chosen option, error type, outcome, thinking time. Artwork from free build.

## 7. Grown-ups view

First-choice accuracy by level, and a split of mistakes into rotation, mirror and wrong piece.

## 8. Web and mobile notes

- **Web:** SVG polygons; could start from Sugarizer's Tangram activity (Apache-2.0), though its
  free-drag interaction would be replaced by the choice step.
- **Mobile:** Compose Canvas with path drawing; the geometry module ported with its test cases.
- Geometry uses whole-number grid coordinates so both stacks give identical results.

## 9. Shared test cases

Rotation and flip of each piece; inside-silhouette and overlap tests; every puzzle's stored solution
checks as valid; distractor generation never produces a second correct option.

## 10. Risks and open points

- Puzzles with several solutions make "wrong" unfair. The checker must reject them or accept all.
- Making good silhouettes is design work: about 40 are needed for a satisfying range.
- Commit-first may frustrate 4-year-olds used to dragging. Level 1 needs testing with a real child.
