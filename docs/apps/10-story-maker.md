# 10. Story Maker: architecture

| | |
|---|---|
| Skill | Inventing a story with a beginning, a problem and an ending, and telling it |
| Ages | 4-10 |
| Status | Planned; shares its engine with Story Steps |
| Kit components | Session, Progress log, Recorder, Canvas, File store, Voice, Localisation, common screens |
| Unique to this app | Idea cards, the scene builder, the book model and the bookshelf |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Idea cards | Three decks: characters, places, problems. A shake or a tap deals one of each |
| Book model | A book as up to five scenes; each scene has a picture (built or drawn) and a narration clip |
| Scene builder | Places picture pieces (characters, objects, backgrounds) on a scene; move, resize, flip |
| Drawing mode | The child draws the scene instead, using the kit's Canvas |
| Narration | One recording per scene, using the Recorder from Story Steps |
| Story-part hints | The same five icons as Story Steps, shown as a gentle checklist, never required |
| Book player | Plays the finished book: pictures with the child's narration |
| Bookshelf | The child's saved books, replayable and deletable (deleting is behind the grown-ups gate) |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Deal: three idea cards
  Deal --> Deal: "again" re-deals one card, twice at most
  Deal --> Scene: first scene, empty
  Scene --> Scene: build or draw the picture, record the narration
  Scene --> NextScene: add a scene (up to five)
  NextScene --> Scene
  Scene --> Finish: child taps "the end"
  Finish --> Play: the book is played back
  Play --> Shelf
  Shelf --> [*]
```

A book can be left unfinished and continued another day from the shelf.

## 3. Content files

```
content/apps/story-maker/
  cards.json            ids of characters, places and problems, with picture references
  pieces.json           the picture-piece library, grouped
  cases.json            book-file test cases
content/art/story-maker/        pieces and backgrounds (SVG)
content/languages/<lang>/
  story-maker.json      the spoken and written text of each card
```

```json
{ "deck": "problem", "id": "lost-voice", "picture": "lost-voice.svg" }
```
```json
{ "lost-voice": "has lost its voice", "shy-dragon": "a shy dragon", "supermarket": "in a supermarket" }
```

A saved book, on the device only:

```json
{ "id": "b-17", "cards": ["shy-dragon", "supermarket", "lost-voice"],
  "scenes": [ { "pieces": [ { "id": "dragon", "x": 0.3, "y": 0.6, "scale": 1.2 } ],
                "drawing": null, "narration": "b-17-s1.audio", "parts": ["who"] } ] }
```

## 4. Items, answers and judging

**No judge.** There is no wrong story.

- **Item:** a dealt set of three cards.
- **Observation:** scenes made, scenes narrated, narration time, cards actually used (grown-up
  tick), story parts present (grown-up tick, same five as Story Steps).

## 5. Levels and adaptation

| Level | What changes |
|---|---|
| 1 | Two cards (character, place); up to three scenes; pieces only |
| 2 | Three cards; up to five scenes |
| 3 | Story-part hints shown as a checklist |
| 4 | A "twist" card arrives after the second scene and must be worked in |
| 5 | Title and captions typed by the child (ages 8-10); a fourth card |

Levels are chosen by the child or a grown-up, not moved automatically: more constraints are a
creative challenge, not a difficulty to be forced.

## 6. Data recorded

Books (pictures, narration clips, structure) in the File store. Per book: scenes, narration time,
level, optional grown-up ticks. A storage cap warns the grown-up before anything is removed.

## 7. Grown-ups view

The bookshelf, with playback and the tick boxes for story parts. Over time: books finished, scenes
per book, narration time. Export of a single book as a file, only on request, so it can be sent to
a grandparent.

## 8. Web and mobile notes

- **Web:** the scene builder is the one screen complex enough to justify Svelte; Canvas for drawing.
- **Mobile:** Compose with drag, pinch and rotate gestures, which are easier natively than on the web.
- The book file format is shared, so in principle a book could move between stacks, but nothing
  syncs: books stay on the device that made them.
- Shaking to deal uses the Motion component; a tap does the same for devices without it.

## 9. Shared test cases

Book files load and save unchanged; a book with a missing clip still plays; dealing never repeats
the previous set; re-deal limits; piece positions stay within the scene.

## 10. Risks and open points

- **The picture-piece library decides how good this feels.** A thin library gives the same stories
  every time. About 150 pieces is a reasonable start, and it is the main cost.
- Evidence that story-making raises creativity in general is moderate at best. The claim is
  practice in narrative.
- Recordings and drawings of a child are the most personal data in the project. They never leave
  the device unless a grown-up exports one.
- Young children may build scenes and skip the telling. The narration prompt should come first.
