# 8. Talk Cards: architecture

| | |
|---|---|
| Skill | Back-and-forth conversation; answering open questions in full sentences |
| Ages | 3-8 |
| Status | Planned |
| Kit components | Session, Progress log, Localisation, Voice (optional), common screens |
| Unique to this app | Decks of picture cards with question ladders; a two-person screen layout; an optional turn counter |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Deck model | A deck of six cards on a theme; each card has one picture and a ladder of questions |
| Question ladder | Questions from easy to hard for the same picture: name it, describe it, explain it, imagine, connect to your own life |
| Two-person layout | The picture faces the child; the grown-up's question is small and faces the grown-up |
| Card flow | Either person taps for the next card; no timer, no score |
| Turn counter (optional) | Estimates the number of back-and-forth turns from microphone loudness alone. Nothing is recorded or stored except the count |
| Deck picker | The child chooses the theme; decks already played are marked |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> PickDeck: child chooses a theme
  PickDeck --> Card: picture shown, question shown to the grown-up
  Card --> Card: "another question" steps up the ladder
  Card --> NextCard: either taps next
  NextCard --> Card
  NextCard --> End: six cards done
  End --> [*]: "What was your favourite?"
```

About five minutes. The device is a prop on the table between two people; most of the time nobody
is looking at it.

## 3. Content files

```
content/apps/talk-cards/
  decks.json        decks, card order, picture references, ladder structure
content/art/talk-cards/      the pictures (deliberately odd: a cow in a bathtub)
content/languages/<lang>/
  talk-cards.json   the questions for every card, per rung of the ladder
```

```json
{ "card": "cow-bath", "picture": "cow-bath.svg",
  "ladder": [ "see", "describe", "why", "imagine", "you" ] }
```
```json
{ "cow-bath": { "see": "What is happening here?", "why": "Why might the cow want a bath?",
                "imagine": "What happens when the farmer comes home?",
                "you": "Tell me about a time you got very muddy." } }
```

Pictures are language-neutral; the questions are written per language, not translated word for
word, so they sound natural and fit the culture.

## 4. Items, answers and judging

This app has **no judge and no outcome.** The conversation is the learning and it happens off the
device.

- **Item:** a card.
- **Observation:** cards completed, highest rung reached on each, time on each card, and the turn
  count if the counter is on.

## 5. Levels and adaptation

| Age band | Starting rung | Typical ladder |
|---|---|---|
| 3-4 | See | See, describe |
| 5-6 | Describe | Describe, why, imagine |
| 7-8 | Why | Why, imagine, you |

No automatic adaptation: the grown-up steps up the ladder with "another question" when the child
is ready. The app only remembers the rung usually reached and starts one below it next time.

## 6. Data recorded

Per deck: cards completed, rungs reached, time, optional turn count. No audio is ever stored.

## 7. Grown-ups view

Decks played and the rungs the child usually reaches. A short guide to the technique: follow the
child's lead, expand what they say, ask rather than tell.

## 8. Web and mobile notes

- **Web:** a simple page; the turn counter uses the microphone level and so needs HTTPS and permission.
- **Mobile:** the simplest app to port. The turn counter uses the platform's audio level meter.
- Works in landscape with the device flat on a table; the grown-up's text is rotated to face them.
- Fully usable with the microphone refused: the counter is the only thing lost.

## 9. Shared test cases

Deck files: every card has a picture and at least two rungs in every supported language; rung
order is consistent. Turn counter: synthetic loudness traces give the expected counts.

## 10. Risks and open points

- **Worthless without an adult.** It suits bedtime, mealtimes and travel; it is not a way to
  occupy a child alone.
- The turn counter cannot tell two voices apart from loudness alone; it estimates alternation from
  pauses. It may be too crude to be worth showing. Build the app without it first.
- Listening to a family's conversation, even to count turns, needs a plain explanation and an off
  switch in the grown-ups area.
- Whether an app prompts better conversations than a parent would have had anyway is untested.
