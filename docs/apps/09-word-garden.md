# 9. Word Garden: architecture

| | |
|---|---|
| Skill | Learning new words, using them, and keeping them |
| Ages | 5-10 |
| Status | Planned |
| Kit components | Scheduler, Session, Progress log, Voice, Recorder, Canvas (optional), Localisation, common screens |
| Unique to this app | The word-lesson sequence, the three use tasks, and the garden as a record of words kept |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Word entry model | A word with a child-friendly meaning, a four-line mini-story, pictures, sense-check sentences, and related words |
| Lesson sequence | Meet the word in its story, then use it three ways |
| Use tasks | Pick the picture that shows it; sense check ("Could a mouse be enormous?"); say your own sentence (recorded) |
| Draw-it step (optional) | Draw the word before using it |
| Review session | Words due today, each tested with one quick task before any new word is offered |
| Garden view | One plant per word; its growth shows how long the word has been kept |
| Word chooser | Picks new words by age band, a few per session, never more than the child can review |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Review: words due today, one task each
  Review --> NewWord: reviews done (or none due)
  NewWord --> Story: mini-story with the word, read aloud
  Story --> Picture: which picture shows it?
  Picture --> Sense: two yes-or-no sense checks
  Sense --> Say: say your own sentence, recorded and played back
  Say --> NewWord: up to three new words
  Say --> Garden: session ends
  Garden --> [*]
```

A session is the day's reviews plus at most three new words.

## 3. Content files

```
content/languages/<lang>/
  words.json            word entries by age band
  audio/words/          each word, meaning, story and sense-check sentence
content/art/word-garden/      pictures for the picture task
content/apps/word-garden/
  schedule.json         review intervals and the rule for "kept"
  cases.json            scheduling test cases
```

```json
{ "word": "fragile", "band": "7-8", "meaning": "easy to break",
  "story": ["Grandma's cup was very old.", "It was thin and fragile.", "..."],
  "pictures": { "yes": ["eggshell.svg"], "no": ["rock.svg", "boot.svg"] },
  "sense": [ { "q": "Is a brick fragile?", "a": false }, { "q": "Is a soap bubble fragile?", "a": true } ] }
```

Word lists are chosen per language by someone who knows it: useful, slightly ambitious words that
appear in books but not in a young child's everyday talk.

## 4. Items, answers and judging

- **Item:** a word with a task type.
- **Answers and outcomes:** picture and sense tasks are right or wrong. The spoken sentence is
  recorded but not scored; the grown-up may mark it as a good use.
- **The outcome that matters is retention:** a word counts as *kept* when answered correctly at the
  21-day review. Words answered wrongly at a review drop back to a short interval.

## 5. Levels and adaptation

| Aspect | How it adapts |
|---|---|
| Which words | Lists by age band; the band moves up when most recent words are kept |
| How many | New words per session shrink if reviews are being missed, grow (to three) if not |
| When they return | After 1, 3, 7 and 21 days, adjusted per word by the Scheduler |
| Task difficulty at review | Picture, then sense check, then opposites and "which word fits better?" at later reviews |

## 6. Data recorded

Attempt: word, task type, outcome, review number. Schedule entry per word per child. Recordings of
spoken sentences; drawings as Artwork.

## 7. Grown-ups view

Words kept (the honest number), words in progress, words the child keeps missing, and the sentences
the child recorded. A "word of the day" to use at dinner.

## 8. Web and mobile notes

- **Web:** `ts-fsrs` (MIT) for scheduling.
- **Mobile:** a Kotlin implementation of the same algorithm, or a port. Both must produce the same
  due dates from the same history; the shared test cases check this.
- The app must behave sensibly when not opened for a week: reviews pile up, so it caps a session
  and spreads the backlog over the following days.

## 9. Shared test cases

Due dates from given review histories, identical on both stacks; backlog spreading; the "kept"
rule; every word entry has a story, at least one yes and two no pictures, and two sense checks with
opposite answers.

## 10. Risks and open points

- **Daily use is assumed by spaced repetition, but the design rules forbid streaks and nagging.**
  The app must work for a child who plays twice a week, with more modest results.
- The garden must read as a record, not a reward to be farmed. No watering, no wilting plants.
- Word lists and mini-stories are substantial writing work per language.
- The drawing step rests on research with adults only.
