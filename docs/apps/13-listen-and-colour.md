# 13. Listen & Colour: architecture

| | |
|---|---|
| Skill | Following spoken directions; describing words (colour, size, position, number); symmetry |
| Ages | 3-8 |
| Status | Planned |
| Kit components | Adaptive, Session, Progress log, Canvas (fill and mirrored strokes), Voice, Localisation, File store, common screens |
| Unique to this app | Pictures made of labelled regions, the instruction generator, and mirror drawing |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Region picture model | A line drawing where every fillable region is a separate shape with tags (object, size, position, count group) |
| Instruction generator | Builds an instruction from tags that picks out exactly one region ("the biggest kite", "the bird under the tree") |
| Phrase builder | Turns an instruction into speech from recorded parts, following each language's word order |
| Fill tool | Fills a tapped region with the chosen colour |
| Checker | Compares the region and colour chosen with the instruction |
| Mirror canvas | Repeats each stroke across 2, 4 or 8 lines of symmetry (rangoli and kolam style) |
| Free colouring | No instructions; the wind-down mode |
| Gallery and print | Finished pictures saved and printable |

## 2. Round flow (listen and colour)

```mermaid
stateDiagram-v2
  [*] --> Speak: instruction spoken, the palette is locked until it ends
  Speak --> Act: child picks a colour and taps a region
  Act --> Done: right region and colour
  Act --> Replay: not right, the fill fades and the instruction replays while the right region glows briefly
  Replay --> Act
  Done --> Speak: next instruction
  Done --> Free: 6 instructions done, the rest of the picture is the child's
  Free --> [*]
```

Locking the palette until the instruction ends makes the child listen to the whole sentence.

## 3. Content files

```
content/apps/listen-and-colour/
  pictures/<id>.svg        line art; each region is a path with an id
  pictures/<id>.json       tags for each region
  templates.json           instruction templates by level
  mirrors.json             mirror-pattern settings and starter designs
  cases.json               generator and checker test cases
content/languages/<lang>/
  listen-and-colour.json   words for colours, objects, sizes, positions; sentence patterns
  audio/colour/            recordings of each word and of whole sentences where joining sounds unnatural
```

```json
{ "region": "kite-2", "object": "kite", "size": "big", "position": { "above": "house" }, "group": "kites" }
```
```json
{ "level": 2, "template": "colour the {size} {object} {colour}" }
```

## 4. Items, answers and judging

- **Item:** an instruction naming one region and one colour.
- **Answer:** the region tapped and the colour used.
- **Outcome:** both right is a catch; right region with the wrong colour, or the reverse, is
  "close"; otherwise a miss.
- **Error type recorded:** which word was missed (colour, size, position, number, or "except").

## 5. Levels and adaptation

| Level | Instruction | Example |
|---|---|---|
| 1 | Object and colour | "Colour the sun yellow." |
| 2 | One describing word | "Colour the big fish red." |
| 3 | Position | "Colour the bird under the tree blue." |
| 4 | Two describing words, or number | "Colour the two small stars green." |
| 5 | Exclusion and order | "Colour every balloon except the highest." "First the door, then the roof." |

Up at 80%, down at 40%. Mirror patterns have their own gentle progression: 2, then 4, then 8 lines
of symmetry; then "finish the half-drawn pattern".

## 6. Data recorded

Attempt: instruction, words involved, region and colour chosen, error type, outcome, language.
Finished pictures and mirror patterns as Artwork.

## 7. Grown-ups view

Accuracy by word type (colours, sizes, positions, numbers, "except"), which shows the words a child
has not yet grasped in that language. The gallery. A suggestion to swap roles: the child gives the
instructions.

## 8. Web and mobile notes

- **Web:** regions are SVG paths, so "fill" is setting a path's colour; no pixel flood fill is
  needed for instruction pictures. Free drawing and mirror mode use Canvas.
- **Mobile:** the same region data drawn as Compose paths with hit testing.
- The instruction generator and checker are pure logic and port with their test cases.
- With a second language set on the profile, the same picture can be played in either language,
  which makes this a good second-language listening exercise.

## 9. Shared test cases

Every generated instruction identifies exactly one region (or the stated number); no instruction
uses a word missing from the language pack; checker outcomes for right, half-right and wrong
answers; mirrored strokes land where expected for 2, 4 and 8 lines.

## 10. Risks and open points

- **Sentences joined from recorded words can sound unnatural**, and word order and agreement
  (gender, case) differ by language. Some languages will need whole-sentence recordings, which
  limits how many instructions can be generated.
- Colouring itself has little research behind it. The learning claim rests on the listening.
- Colour-blind children: colours need a visible name or pattern on the palette.
- Tagging pictures is manual work: about 30 pictures to start.
