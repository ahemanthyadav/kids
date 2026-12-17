# 7. Sound Safari: architecture

| | |
|---|---|
| Skill | Hearing the sounds inside words, then linking sounds to written symbols |
| Ages | 3-7 |
| Status | Planned |
| Kit components | Adaptive, Scheduler, Session, Progress log, Voice (recorded sounds), Sound, Localisation, common screens |
| Unique to this app | The sound-unit model, which differs by writing system, and the listening games |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Sound-unit model | What the units of a language are and how words break into them. Supplied per language, in one of three families (below) |
| Word bank | Pictured words, each broken into its units, with recordings of the whole word and of each unit |
| Game types | Blend (hear the parts, find the picture), first sound, odd one out (rhyme), count the beats, match sound to symbol |
| Distractor chooser | Picks wrong options that differ from the target in a controlled way (same first sound, similar sound) |
| Teaching order | The sequence in which units are introduced, per language |
| Reveal view | The hiding animal that appears on a correct answer |

### Three families of language pack

| Family | Languages | Units taught, in order |
|---|---|---|
| Alphabetic | English | Syllables, first sounds, rhyme, blending single sounds, letter-sound links |
| Akshara | Hindi, Bengali, Tamil, Telugu, Kannada, Malayalam, Marathi, Gujarati, Odia, Punjabi, Assamese and others | Syllables (beats), first syllable, rhyme, basic consonant-vowel aksharas, vowel signs, conjuncts |
| Arabic-script | Urdu, Kashmiri, Sindhi | Syllables, first sounds, letters with their positional forms |

The same games run on all three; only the unit model and the teaching order change.

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Play: an animal hides, the prompt is spoken in parts
  Play --> Choose: three pictures (or symbols) appear
  Choose --> Reveal: correct, the animal appears and the word is said whole
  Choose --> Replay: wrong, the parts are replayed slowly while the right picture pulses
  Replay --> Choose: the wrong option is removed
  Reveal --> Play: next item
  Reveal --> [*]: 8 items done
```

Every prompt is audio. The "hear it again" button is always available.

## 3. Content files

```
content/languages/<lang>/
  script.json            units, family, teaching order, visual complexity of each symbol
  words.json             word bank: picture, units, age band
  audio/units/           one clean recording per unit
  audio/words/           one recording per word
content/apps/sound-safari/
  games.json             game types and the level at which each opens
  cases.json             segmentation and distractor test cases
```

```json
{ "word": "कमल", "picture": "lotus.svg", "units": ["क", "म", "ल"],
  "beats": 2, "first": "क", "rhymes": ["नल", "फल"] }
```

Unit recordings must be made by a person: a device voice cannot say a single sound cleanly.

## 4. Items, answers and judging

- **Item:** a target unit or word, a game type, and two distractors.
- **Answer:** the option tapped.
- **Outcome:** right first time is a catch; right second time, "close"; otherwise a miss.
- **Tracked per unit**, not just per level, so the Scheduler knows which sounds to bring back.

## 5. Levels and adaptation

| Stage | English | Akshara languages |
|---|---|---|
| 1 | Clap the beats in a word | Clap the beats in a word |
| 2 | First sound | First syllable |
| 3 | Rhyme odd one out | Rhyme odd one out |
| 4 | Blend two, then three sounds | Blend two, then three aksharas |
| 5 | Sound to letter | Sound to basic akshara, simplest shapes first |
| 6 | Short words to read | Vowel signs, then common conjuncts |

Within a stage, Adaptive moves between easier and harder distractors. Across days, the Scheduler
brings back units the child missed. A stage opens when its units are mostly known on two different days.

## 6. Data recorded

Attempt: unit or word, game type, options shown, option chosen, outcome, language. Schedule entry
per unit per child.

## 7. Grown-ups view

A grid of the language's units coloured by how well each is known, and which pairs the child
confuses most. The household game for the week ("What else starts with ...?").

## 8. Web and mobile notes

- **Web:** could adapt Feed the Monster's code (MIT, TypeScript) for the English pack; the
  akshara design is our own.
- **Mobile:** Compose; the unit model and distractor chooser port with their test cases.
- Symbols on screen depend on correct script rendering, which must be verified per script in Compose.
- Audio must start without delay; unit clips are preloaded for the round.

## 9. Shared test cases

Per language: every word's units join back into the word; beats counted correctly; first unit
correct; distractors never include a second correct answer; teaching order covers every unit once.

## 10. Risks and open points

- **One design per writing-system family, and expert review per language.** This is the most
  language-dependent app in the portfolio.
- Regional accents: the recorded voice may not match how the family speaks. The family-recording
  option in the kit helps for prompts but not for a full word bank.
- The akshara teaching order is based on research seen through summaries; it needs a specialist's check.
