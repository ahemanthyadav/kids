# Kids learning apps: the combined plan

Written 2026-11-19. This is the single reference for the project. It merges the earlier research
notes, app portfolio, proposal and open-source survey, which are kept unchanged in `docs/archive/`.

Research claims are marked **[checked]** when the source was looked up on the day of writing
(through abstracts and summaries, not full texts) and **[recall]** when cited from memory. Recalled
claims must be checked before being quoted publicly.

## 1. Summary

Fifteen small apps for children aged 3 to 10, in four families. Each teaches one named skill and
cites the research behind it. One is built (Lily Line). All are planned for English and the 22
scheduled Indian languages.

| # | App | Skill | Ages | Evidence | Size | Status |
|---|---|---|---|---|---|---|
| | **Numbers and thinking** | | | | | |
| 1 | Lily Line | Where numbers sit on a number line | 3-10 | Strong | Small | Built |
| 2 | Shape Builder | Turning and combining shapes in the mind | 4-10 | Strong for the skill | Medium | Planned |
| 3 | Pattern Maker | Repeating and growing patterns | 4-9 | Moderate | Small | Planned |
| 4 | Guess & See | Predicting, observing, explaining | 5-10 | Good for the method | Medium | Planned |
| 5 | Path Planner | Planning a sequence of steps | 6-10 | Moderate | Medium | Idea |
| | **Language, speaking and listening** | | | | | |
| 6 | Story Steps | Listening to a story and retelling it aloud | 4-9 | Strong | Medium | Planned |
| 7 | Sound Safari | Sounds inside words, then letter sounds | 3-7 | Strong | Medium, per script | Planned |
| 8 | Talk Cards | Back-and-forth conversation with a grown-up | 3-8 | Strong for the skill; app form untested | Small | Planned |
| 9 | Word Garden | Meeting, using and keeping new words | 5-10 | Strong for the method | Medium | Planned |
| | **Creativity and drawing** | | | | | |
| 10 | Story Maker | Inventing and narrating your own story | 4-10 | Moderate | Medium (shares 6's engine) | Planned |
| 11 | What Else? | Coming up with many different ideas | 5-10 | Moderate, with caveats | Small | Planned |
| 12 | Trace & Write | Forming letters and aksharas by hand | 4-8 | Moderate | Medium, plus stroke data per script | Planned |
| 13 | Listen & Colour | Following spoken directions; describing words; symmetry | 3-8 | Weak for colouring, moderate for listening | Small | Planned |
| | **Concentration** | | | | | |
| 14 | Stop & Go | Self-control: stopping, waiting, switching rules | 3-7 | Moderate | Small | Planned |
| 15 | Listen & Find | Holding spoken instructions in mind | 4-10 | Moderate; limited transfer | Small | Planned |

Size is relative effort: Lily Line was "small".

### Decisions so far

- **One skill per app, no "smarter child" claims.** Brain-training games do not transfer.
- **No rewards, adverts, accounts, tracking or network use.** Fun comes from the activity itself.
- **Our own kids first.** A store release is a later decision.
- **Two separate stacks** (owner's decision, 2026-11-19): TypeScript for the web, Kotlin
  Multiplatform for Android and iOS. They share content, not code. Each app is prototyped on the
  web and ported to mobile once it has passed its tests with the kids (section 7).
- **Build on open-source work selectively** (section 6). No project is forked whole.
- **Languages in stages**, starting with English and the home language (section 5).
- **Next builds:** Story Steps, then Stop & Go (section 8).

## 2. What the research says

### 2.1 Educational apps in general

- Most "educational" apps are not. A content analysis of the 100 most-downloaded children's
  educational apps plus 24 that preschoolers actually used found that the most common score on every
  quality dimension was 1 out of 3. Free apps scored worse, mainly because of distracting
  enhancements and adverts. (Meyer et al., 2021, *Journal of Children and Media*) **[checked]**
- Well-made apps do work. A meta-analysis of 36 experimental and quasi-experimental studies
  (preschool to grade 3) found an average effect of +0.31 SD on achievement, similar for maths and
  literacy. Effects were larger for preschoolers and for narrow, well-defined skills than for broad
  ones. (Kim, Gilbert, Yu & Gale, 2021, *AERA Open*) **[checked]**
- "Brain training" does not transfer. Games that train memory or attention improve performance on
  those games, with little evidence of improvement in school or everyday thinking. (Simons et al.,
  2016, *Psychological Science in the Public Interest*; Melby-Lervåg & Hulme, 2013) **[recall]**

The consequence: each app teaches **one specific, well-evidenced skill**, and none claims to make
children generally smarter.

### 2.2 The framework: four pillars plus a learning goal

Hirsh-Pasek, Zosh, Golinkoff, Gray, Robb & Kaufman (2015), "Putting Education in 'Educational' Apps",
*Psychological Science in the Public Interest* 16(1), 3-34. **[checked]**

Children learn best when they are:

| Pillar | Meaning | What it rules out |
|---|---|---|
| Active | Minds-on: thinking, predicting, deciding. Not merely tapping. | Tap-to-watch animations, swipe-through content |
| Engaged | Attention stays on the learning itself | Pop-ups, coins, side animations, adverts |
| Meaningful | Connects to what the child already knows and to real life | Abstract drill with no context |
| Socially interactive | Talk with a person about it | Solo-only design with nothing to discuss |

All four must serve a **defined learning goal**. Without one, the app is entertainment.

### 2.3 Techniques with strong evidence

| Technique | Finding | Source |
|---|---|---|
| Linear number games | About an hour of playing a simple linear number board game improved preschoolers' magnitude comparison, number line estimation, counting and numeral identification. Gains held 9 weeks later. A circular board did not work: the straight line matters. | Siegler & Ramani 2008, 2009; Ramani, Siegler & Hitti 2012 **[checked]** |
| Spatial training | Spatial skills are trainable and the gains transfer: average effect g = 0.47 over 217 studies. A smaller review of ages 0-8 found a larger effect (g = 0.96, 20 studies). Evidence of transfer to maths in children is thinner. | Uttal et al. 2013, *Psychological Bulletin*; Yang et al. 2020 **[checked]** |
| Retrieval practice | Recalling an answer strengthens memory more than seeing it again. | Roediger & Karpicke 2006 **[recall]** |
| Spacing | Short sessions spread over days beat one long session. | Cepeda et al. 2006 **[recall]** |
| Feedback that informs | Showing where the right answer is teaches more than "right/wrong". On number lines, feedback on a few items quickly shifts children to accurate estimates. | Opfer & Siegler 2007 **[recall]** |
| Predict, then see | Making a prediction before seeing the outcome increases learning and curiosity. | Brod, Hasselhorn & Bunge 2018 **[recall]** |
| Explaining | Asking a child "why?" or "how do you know?" deepens understanding. | Chi et al. 1994; Legare & Lombrozo 2014 **[recall]** |
| Curiosity as an information gap | Curiosity peaks when a child knows a little and can see what they do not know yet. | Loewenstein 1994 **[recall]** |
| Systematic phonics | Explicit teaching of letter-sound links is the best-evidenced route into reading. | National Reading Panel 2000 **[recall]** |
| Dialogic reading | Adults asking open questions during stories grows vocabulary. | Whitehurst et al. 1988 **[recall]** |

### 2.4 Things that backfire

| Practice | Why we avoid it | Source |
|---|---|---|
| Rewards for doing the activity (coins, prizes, streaks) | Expected rewards reduce children's later interest in the activity itself. | Lepper, Greene & Nisbett 1973 **[recall]** |
| Decorative animation and sound | "Seductive details" pull attention away from the content. | Mayer's multimedia principles **[recall]** |
| Adverts, upsells, endless play | The main reason free apps scored lowest. | Meyer et al. 2021 **[checked]** |
| Long sessions for young children | AAP guidance for ages 2-5 is about one hour a day of high-quality media, used together with an adult. | AAP 2016 policy statement **[checked]** |

### 2.5 Language, speaking and listening

- **Conversation matters more than words heard.** In 4- to 6-year-olds, the number of
  back-and-forth turns with an adult predicted language scores and language-area brain activity
  better than the number of words heard, independent of family income. (Romeo et al. 2018,
  *Psychological Science*, 36 children) **[checked]**
- **Responsiveness is the active ingredient.** Toddlers learned new words from a live person and
  from a live video call, but not from the same content pre-recorded. (Roseberry, Hirsh-Pasek &
  Golinkoff 2014, *Child Development*) **[checked]**
- **Asking questions during stories builds speaking vocabulary.** Dialogic reading, where the adult
  prompts the child to talk about the book, had a moderate effect on expressive vocabulary
  (d = 0.59, 9 studies). The effect was much smaller for 4- to 5-year-olds and for at-risk children.
  (Mol, Bus, de Jong & Smeets 2008) **[checked]**
- **Story retelling can be taught.** In a randomized trial with kindergarteners, children given
  small-group narrative teaching (Story Champs) scored significantly higher on story retelling.
  (Petersen, Staskowski & Spencer 2022) **[checked]**
- **On-screen stories: animation helps, extras hurt.** Across 43 studies, animation, music and
  sound that match the story improved comprehension. Hotspots, games and dictionaries distracted
  from it. (Takacs, Swart & Bus 2015, *Review of Educational Research*) **[checked]**
- **Sounds in words predict reading.** Alphabet knowledge and phonological awareness are among the
  six strongest early predictors of later reading, and teaching them had large effects on
  phonological awareness. The panel cautioned that long-term benefit is less certain. (National
  Early Literacy Panel 2008) **[checked]**
- **New words stick through use and spaced return.** Words taught in several contexts, used by the
  child, and revisited over days are retained far better than words met once. (Beck, McKeown &
  Kucan, *Bringing Words to Life*; Cepeda et al. 2006) **[recall]**

### 2.6 Creativity

- **Creativity training works, but less than first reported.** An early review of 70 studies found
  an average effect of about d = 0.64. A 2024 re-analysis found 0.53 with strong signs of
  publication bias, so the true effect is smaller. (Scott, Leritz & Mumford 2004; Sio &
  Lortie-Forgues 2024, *Psychological Bulletin*) **[checked]**
- **What is trained is idea generation**: producing many ideas (fluency), of different kinds
  (flexibility), that are unusual (originality). (Torrance; Guilford) **[recall]**
- **Limits help.** A constraint ("use only these three things") tends to produce more original work
  than a blank page. (Stokes 2005) **[recall]**
- **Pretend play is not a proven cause of creativity.** A major review found the evidence weak.
  We therefore do not claim it. (Lillard et al. 2013, *Psychological Bulletin*) **[recall]**

### 2.7 Drawing and colouring

- **Writing letters by hand builds letter recognition; tracing and typing did not.** In pre-reading
  5-year-olds, the brain's reading network responded to letters only after the children had printed
  them freehand. (James & Engelhardt 2012, *Trends in Neuroscience and Education*; sample size not
  retrieved) **[checked]**
- **Copying shapes at age 4-5 predicts later maths and reading.** Design copying was the strongest
  fine-motor predictor of later achievement in several datasets. This is a correlation: nobody has
  shown that training copying raises achievement. (Grissmer et al. 2010; Cameron et al. 2012)
  **[checked]**
- **Drawing a word helps remember it.** Adults recalled drawn words much better than written ones
  across seven experiments. I found no replication with children. (Wammes, Meade & Fernandes 2016)
  **[checked]**
- **Colouring-in has almost no research behind it.** I found no controlled study comparing
  colouring inside outlines with free drawing, and no good evidence that colouring builds
  creativity. Fine-motor practice is the most plausible benefit. **[checked: nothing found]**

The consequence: free drawing and handwriting get their own place. Colouring is used as a calm,
enjoyable carrier for listening and language practice, and is not sold as creativity.

### 2.8 Concentration

This is the area where apps most often overclaim.

- **Many activities improve self-control, and none transfers widely.** Games, martial arts, yoga and
  school curricula all helped children aged 4 to 12. What worked shared two features: repeated
  practice and steadily rising challenge. Gains rarely spread to unpractised skills, and computer
  training in 4- and 6-year-olds produced few gains. (Diamond & Lee 2011, *Science*) **[checked]**
- **Movement games with changing rules work in preschool.** "Red Light, Purple Light" circle games
  (stop, go, then reverse the rule) raised self-regulation scores in a trial with 276 children. A
  smaller 2019 follow-up found similar-sized but not statistically significant gains. (Schmitt et
  al. 2015; McClelland et al. 2019) **[checked]**
- **Fast pacing harms attention straight away.** Four-year-olds did worse on self-control tasks
  right after 9 minutes of a fast-paced cartoon than after a slow one or drawing. Small study, and
  only the immediate effect was measured. (Lillard & Peterson 2011, *Pediatrics*) **[checked]**
- **Mindfulness for attention is unproven.** Across 33 trials the benefit for attention disappeared
  when compared with an active control group. (Dunning et al. 2019) **[checked]**

The consequence: no "focus training" brain games. Concentration is addressed in two ways: one
movement-based self-control app, and calm pacing in every app.

### 2.9 What makes a learning game engaging

- **Games do teach.** Digital games beat non-game teaching by about 0.33 standard deviations across
  57 comparisons, and better-designed versions beat standard ones by a further 0.34. Design matters
  as much as the medium. (Clark, Tanner-Smith & Killingsworth 2016) **[checked]**
- **Put the learning inside the game's core action.** When the maths was the fighting move itself,
  children learned more and chose to play longer than when the same maths was a quiz between
  levels. (Habgood & Ainsworth 2011, "Zombie Division") **[recall]**
- **Lasting enjoyment comes from three needs:** choice (autonomy), getting better at something
  (competence), and doing it with someone (relatedness). (Ryan, Rigby & Przybylski 2006; the
  studies were with older players) **[checked]**
- **Rewards for playing reduce later interest.** (Lepper, Greene & Nisbett 1973) **[recall]**

## 3. Design rules

### 3.1 The ten rules (binding for every app)

1. **One skill per app**, named in a sentence, with a published source for why it matters.
2. **The core action is the thinking.** Whatever the child does with their finger is the skill itself.
3. **Feedback shows the answer.** No buzzers and no red crosses: the child sees where the right
   answer was and how far off they were.
4. **No extrinsic rewards.** No coins, shops, streaks, leaderboards or daily nags. Progress is shown
   as information.
5. **Adaptive difficulty** aiming at roughly 80% success, moving up and down automatically.
6. **Short rounds with a real ending**, about 2 to 3 minutes. After three rounds the app suggests
   stopping.
7. **Usable without reading** for ages 3 to 5: spoken prompts, pictures, large touch targets.
8. **A grown-up prompt every round**: one question to talk about together.
9. **No adverts, no accounts, no tracking, no network.** All data stays on the device.
10. **A parent view behind a gate** showing real accuracy, never a score.

### 3.2 The fun we use, and the fun we refuse

| Use | Why | Refuse | Why |
|---|---|---|---|
| The child's own voice and creations played back | Ownership and pride | Coins, gems, shops | Shifts the goal from the activity to the prize |
| Choice of character, story or topic | Autonomy | Streaks and daily nags | Compulsion, not interest |
| Challenge that rises as skill rises | Competence | Timers and countdown pressure | Raises anxiety, favours guessing |
| Surprise, silliness, "what happens if" | Curiosity | Fast cuts, flashing, constant sound | Harms attention |
| Playing with a grown-up or sibling | Relatedness | Leaderboards | Comparison discourages the weaker child |
| Animation that shows the story or the answer | Supports understanding | Tappable extras unrelated to the task | Distracts from it |

### 3.3 Three tests every app must pass

1. **Remove the learning. Does the game still work?** If yes, the learning is bolted on. Redesign.
2. **Do the kids ask to play again**, with no rewards? If not, it is not fun enough.
3. **Does the measured skill improve over two weeks** in the grown-ups view? If not, it is not teaching.

### 3.4 Shared foundations

- **Calm by default.** Slow transitions, no background music during thinking, one thing on screen
  at a time. This is the concentration design applied to every app.
- **Voice recordings never leave the device.** Stored locally, deletable from the grown-ups view,
  no cloud speech services. The same holds for drawings. This is rule 5 in `AGENTS.md`.
- **One kit.** Profiles, adaptive difficulty, grown-ups view and speech already exist. To add:
  audio recording and playback, a day-based scheduler, and motion sensing.
- **Content is the main cost**, not code: stories, pictures, recorded sounds and word lists.
- **Language packs.** All content sits in data files per language, so a second language can be added
  without code changes.

## 4. The apps

### 4.1 Lily Line (number sense) — built

- **Skill:** knowing where numbers sit on a number line. Ages 3-10.
- **Research basis:** linear number games (Siegler & Ramani 2008, 2009; Ramani, Siegler & Hitti
  2012) **[checked]**; feedback on estimates (Opfer & Siegler 2007) **[recall]**.
- **How it plays:** a number is shown and spoken. The child taps where it lives on the line and a
  frog hops there. A fly appears at the right spot. If the frog was close it catches the fly;
  otherwise it hops on to the fly, so the child sees how far off they were.
- **Why it is fun:** the frog, the hop, and never being told "wrong".
- **Getting harder:** ten levels. Numbered lily pads from 0 to 10, then estimating on 0-10, 0-20,
  0-100 and 0-1000, then negative numbers and fractions. Up after a round with 80% caught, down
  after 40% or less.
- **Grown-up's part:** one question per round, such as "Is 12 closer to 10 or to 20?"
- **What we measure:** how far from the right spot each tap lands, per level.
- **Status:** playable in `apps/lily-line`. Speaks English only, through the device voice. Not yet
  tried on a real device or by a child.

### 4.2 Shape Builder (spatial reasoning)

- **Skill:** turning and combining shapes in the mind. Ages 4-10.
- **Research basis:** spatial training transfers (Uttal et al. 2013; Yang et al. 2020)
  **[checked]**. Transfer to maths in children is less certain.
- **How it plays:** a silhouette (a boat, a fox) and a tray of pieces. The child chooses a piece
  and its rotation *before* dropping it, so the turning happens in the head and not by trial and
  error. A wrong choice shows the piece sliding out and the gap it should have matched.
- **Why it is fun:** pictures emerge from plain shapes; a free-build mode with no target.
- **Getting harder:** more pieces; rotations, then flips; silhouettes without inner lines; later,
  "which of these is the same shape turned round?"
- **Grown-up's part:** the same puzzle with paper pieces on the table.
- **What we measure:** share of pieces placed correctly at the first attempt.
- **Needs:** could start from Sugarizer's Tangram activity (Apache-2.0 licence).

### 4.3 Pattern Maker (patterns and rules)

- **Skill:** seeing, continuing and inventing repeating and growing patterns. Ages 4-9.
- **Research basis:** early patterning skill predicts later maths (Rittle-Johnson and colleagues)
  **[recall]**.
- **How it plays:** a string of beads. The child continues it, finds the bead that breaks the rule,
  rebuilds the same pattern from different things (colours into sounds or shapes), and finally
  invents a pattern for someone else to continue.
- **Why it is fun:** patterns play back as music; setting a puzzle for a parent.
- **Getting harder:** AB, then ABB and ABC, then growing patterns (1, 2, 3 beads), then two rules at once.
- **Grown-up's part:** continue the child's pattern, and sometimes get it wrong on purpose.
- **What we measure:** accuracy by pattern type. Rebuilding with different materials is the hard,
  telling step.

### 4.4 Guess & See (curiosity and scientific thinking)

- **Skill:** predicting, observing and explaining. Ages 5-10.
- **Research basis:** predicting before seeing raises learning and curiosity (Brod, Hasselhorn &
  Bunge 2018); explaining deepens understanding (Legare & Lombrozo 2014) **[recall]**.
- **How it plays:** a small experiment: will it sink or float, which ramp is faster, where will
  the shadow fall, which side of the balance goes down. The child commits to a guess, watches what
  happens, then picks or records a reason. The next experiment changes one thing only.
- **Why it is fun:** being surprised; the pull of "let me try that again".
- **Getting harder:** from single facts to rules ("heavy things do not always sink"), then the
  child designs the test.
- **Grown-up's part:** repeat one experiment for real, in the sink or with a torch.
- **What we measure:** prediction accuracy per idea over time, not per session.
- **Risks:** the simulations must behave like the real world. PhET's research-backed simulations
  are the model to study.

### 4.5 Path Planner (planning and sequencing)

- **Skill:** planning a sequence of steps and fixing it when it fails. Ages 6-10.
- **Research basis:** moderate. We claim planning practice, not that "coding makes you smarter".
- **How it plays:** the child lays out arrows and actions to guide a character through a small
  map, then runs the whole plan and watches. A failed plan is edited, not restarted.
- **Why it is fun:** watching your own plan run; shorter and cleverer solutions.
- **Getting harder:** longer paths, then "repeat" blocks, then conditions ("if wall, turn").
- **Grown-up's part:** be the robot. The child gives spoken instructions across the room.
- **What we measure:** puzzles solved on the first run, and number of edits.
- **Needs:** Blockly (Apache-2.0 licence); level ideas from Blockly Games.

### 4.6 Story Steps (listening and retelling)

- **Skill:** understanding a spoken story and retelling it in order. Ages 4-9.
- **Research basis:** narrative teaching trial (Petersen et al. 2022); story animation findings
  (Takacs et al. 2015); retrieval practice.
- **How it plays:**
  1. The child picks one of three short picture stories and listens (60 to 90 seconds).
  2. Five picture icons appear: who, the problem, the feeling, what they did, the ending.
  3. The child retells the story aloud, tapping each icon as they tell that part. The app records.
  4. The app plays the recording back over the pictures. The child's telling has become the audiobook.
- **Why it is fun:** hearing your own voice tell the story; choosing the story; funny characters.
- **Getting harder:** icons fade one by one until the child retells unaided; stories grow from
  three parts to five, then add a second problem.
- **Grown-up's part:** listens to the retelling and ticks which parts were included (ten seconds).
  One question to ask: "Why did she feel that way?"
- **What we measure:** story parts included per retelling; length of retelling in seconds.
- **Needs:** microphone recording stored on the device; about 20 original stories with pictures.
- **Risks:** story writing and art are the real cost. Automatic scoring of children's speech is
  unreliable **[recall]**, so scoring stays with the grown-up.

### 4.7 Sound Safari (sounds in words)

- **Skill:** hearing first sounds, rhymes and syllables, then blending sounds, then letter-sound
  links. Ages 3-7.
- **Research basis:** National Early Literacy Panel 2008; systematic phonics (National Reading Panel
  2000 **[recall]**).
- **How it plays:** an animal is hiding. The app says its name in separated sounds ("c ... a ... t").
  The child blends them and taps the right animal out of three, and it appears. Other rounds: feed
  the animal only things starting with its sound; find the one that does not rhyme.
- **Why it is fun:** peek-a-boo reveal; animal noises; the child can say the sounds aloud too.
- **Getting harder:** syllables, then first sounds, then rhymes, then two-sound and three-sound
  blending, then letters on screen. Missed sounds return on later days.
- **Grown-up's part:** "What else starts with sss?" played around the house.
- **What we measure:** accuracy per sound and per task type.
- **Needs:** recorded human speech sounds. A device's built-in voice cannot pronounce single
  sounds cleanly, so this needs real recordings. Could build on Feed the Monster (MIT licence).
- **Risks:** this app is redesigned per script, not translated (section 5). English first.

### 4.8 Talk Cards (conversation)

- **Skill:** taking turns in conversation; answering open questions in full sentences. Ages 3-8.
- **Research basis:** conversational turns (Romeo et al. 2018); dialogic reading (Mol et al. 2008);
  responsiveness (Roseberry et al. 2014).
- **How it plays:** the device lies between child and grown-up and shows one odd picture (a cow in
  a bathtub). It gives the grown-up one open question in small print. They talk. Either taps for the
  next card when done. A deck is six cards, about five minutes.
- **Why it is fun:** silly pictures; undivided attention from a parent; the child can choose the deck.
- **Getting harder:** from "what do you see?" to "why?" to "what would you do?" to "tell me about a
  time when...".
- **Grown-up's part:** this app *is* the grown-up's part. The evidence says the talk does the
  teaching, and the app only starts it.
- **What we measure:** decks completed. Optionally the number of turns, counted on the device by
  detecting alternating voices, with nothing recorded.
- **Risks:** useless if no adult joins. Good for bedtime and car journeys.

### 4.9 Word Garden (vocabulary)

- **Skill:** learning and keeping useful new words (such as "enormous", "fragile", "reluctant"). Ages 5-10.
- **Research basis:** rich vocabulary teaching (Beck et al.); spacing and retrieval.
- **How it plays:** each word arrives in a four-line illustrated mini-story. The child then uses it
  three ways: picks the picture that shows it, decides whether a sentence makes sense ("Could a
  mouse be enormous?"), and says their own sentence aloud (recorded). The word comes back after 1,
  3, 7 and 21 days.
- **Why it is fun:** silly yes-or-no questions; hearing yourself use a "big word"; a garden where
  each kept word is a plant, as a record of what they know.
- **Getting harder:** word lists by age band; later rounds ask for opposites and for choosing
  between two near-meanings.
- **Grown-up's part:** a "word of the day" to use at dinner.
- **What we measure:** words kept after 21 days. This is the honest number, not words "seen".
- **Needs:** a spaced-repetition scheduler (ts-fsrs, MIT licence); a vetted word list.

### 4.10 Story Maker (creative storytelling)

- **Skill:** inventing a story with a beginning, a problem and an ending. Ages 4-10.
- **Research basis:** the same story structure as Story Steps; constraints aid originality (Stokes).
  Evidence that this raises general creativity is moderate at best.
- **How it plays:** the child shakes the device for three random cards (a character, a place, a
  problem, such as "a shy dragon", "a supermarket", "lost its voice"), arranges up to five scenes
  from picture pieces, and records a narration for each. The result is saved as their own book.
- **Why it is fun:** absurd combinations; a growing shelf of books they made; reading them to family.
- **Getting harder:** more cards to weave in; a "twist" card mid-story; for ages 8-10, typing a
  title and captions.
- **Grown-up's part:** the audience. Prompt: "What happens next? What could go wrong?"
- **What we measure:** stories finished; story parts present (same five as Story Steps).
- **Needs:** the Story Steps engine plus a scene builder and a picture library.

### 4.11 What Else? (idea generation)

- **Skill:** producing many, varied and unusual ideas. Ages 5-10.
- **Research basis:** creativity training reviews (Scott et al. 2004; Sio & Lortie-Forgues 2024);
  incomplete-figure tasks (Torrance).
- **How it plays:** two modes with no wrong answers.
  - *Squiggle:* a random scribble appears. The child draws on it to turn it into something, then
    gets the same squiggle again to make something different.
  - *What else could it be?* A picture of a spoon. The child says or draws everything else it could
    be (a boat for a mouse, a catapult).
- **Why it is fun:** freedom; a gallery of their own inventions; swapping with a sibling to guess.
- **Getting harder:** more turns on the same squiggle; a constraint card ("it must be something that flies").
- **Grown-up's part:** "Which idea is the strangest? Which would nobody else think of?"
- **What we measure:** ideas per prompt, shown to the grown-up only. We do not score originality.
- **Risks:** evidence that this transfers to real-world creativity is modest. We claim practice in
  idea generation and nothing more.

### 4.12 Trace & Write (handwriting)

- **Skill:** forming letters, numerals and aksharas by hand. Ages 4-8.
- **Research basis:** James & Engelhardt 2012; fine-motor findings (Grissmer 2010; Cameron 2012);
  visual complexity slows akshara learning (Nag et al. 2014) **[checked]**.
- **How it plays:** a firefly shows the stroke order. The child follows it (tracing), then joins
  dots, then writes the symbol from memory on a blank slate. The app compares the strokes with the
  model and replays the child's attempt beside it. Each symbol is then used straight away: write
  the first letter of the pictured word.
- **Why it is fun:** the child's own strokes glow and animate; a page of their best writing builds
  up; pre-writing levels are drawing games (zigzags for mountains, loops for waves).
- **Getting harder:** patterns, then simple symbols, then complex ones. Tracing support fades,
  because the research found the benefit in freehand writing and not in tracing.
- **Grown-up's part:** five minutes with pencil and paper afterwards. A finger on glass is not a pencil.
- **What we measure:** stroke accuracy without the guide, per symbol.
- **Needs:** stroke-order data for every script. I do not know of an open source for Indian
  scripts, so this may have to be drawn by hand, script by script. A stylus is strongly preferred.
- **Risks:** transfer from touchscreen to paper is uncertain **[recall]**.

### 4.13 Listen & Colour (colouring with a purpose)

- **Skill:** following spoken directions and learning describing words (colours, sizes, positions,
  numbers), plus symmetry. Ages 3-8.
- **Research basis:** listening practice with rising challenge. Colouring itself has no solid
  evidence, so the learning sits in the instructions.
- **How it plays:** three modes on original line drawings.
  - *Listen and colour:* "Colour the biggest kite green." "Colour the bird that is under the tree."
  - *Mirror patterns:* rangoli and kolam style designs where each stroke is mirrored, 2, 4 or 8
    ways. The child completes or invents a symmetric pattern.
  - *Free colouring:* no instructions. This is the wind-down mode.
- **Why it is fun:** colouring is already loved; mirror patterns look impressive with little
  effort; finished pictures go in a gallery and can be printed.
- **Getting harder:** one attribute, then two ("the small red fish"), then position words, then
  "all except".
- **Grown-up's part:** swap roles. The child gives the colouring instructions.
- **What we measure:** instructions followed correctly at each level.
- **Needs:** flood-fill colouring; recorded instructions per language; original line art.

### 4.14 Stop & Go (self-control)

- **Skill:** stopping on a signal, waiting, and switching rules. Ages 3-7.
- **Research basis:** "Red Light, Purple Light" trials (Schmitt et al. 2015; McClelland et al.
  2019); Diamond & Lee 2011.
- **How it plays:** the device is the game leader and the child plays with their body, away from
  the screen.
  - *Freeze dance:* dance while the music plays, freeze when it stops. Held in the hand, the device's
    motion sensor checks the freeze.
  - *Opposites:* slow music now means dance fast. Purple means go and orange means stop, then they swap.
  - *Wait for it:* move only when you hear the drum, not the bell.
- **Why it is fun:** it is dancing and musical statues. Siblings and parents can join.
- **Getting harder:** longer freezes, more rules, rule reversals. This is the "rising challenge"
  that the research names as essential.
- **Grown-up's part:** play too. Children love catching an adult moving.
- **What we measure:** how still the freeze was, and for how long, by level.
- **Needs:** motion sensor access; original music loops.
- **Risks:** motion sensing from a hand-held phone is untested by us. Fallback: a grown-up judges.

### 4.15 Listen & Find (listening memory)

- **Skill:** holding spoken instructions in mind and acting on them. Ages 4-10.
- **Research basis:** rising-challenge practice (Diamond & Lee 2011). Transfer beyond following
  spoken instructions is not expected **[recall]**.
- **How it plays:** a calm picture scene. A voice says "Touch the red bird, then the big tree." The
  child waits for the instruction to end, then taps in order. Wrong order: the voice repeats it
  while the items light up in sequence.
- **Why it is fun:** each scene hides a small story revealed by the instructions; older children
  give instructions to a sibling by recording their own.
- **Getting harder:** two steps to five; adding "before" and "after"; "touch everything except...".
- **Grown-up's part:** play the same game in the kitchen with real objects.
- **What we measure:** the longest instruction followed correctly.

### 4.16 Drawing inside other apps

| App | Drawing mode | Basis |
|---|---|---|
| Story Maker | Draw your own scenes instead of using picture pieces | Ownership; narrative skill |
| Word Garden | Draw the new word before using it | Drawing effect (adults only so far) |
| What Else? | Already drawing-based (Squiggle) | Idea generation |

## 5. Languages: English and the 22 scheduled Indian languages

I have read "all official Indian languages" as the 22 languages in the Eighth Schedule of the
Constitution **[recall]**: Assamese, Bengali, Bodo, Dogri, Gujarati, Hindi, Kannada, Kashmiri,
Konkani, Maithili, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi,
Tamil, Telugu and Urdu. With English that is 23 languages in about 13 scripts, three of them
written right to left (Urdu, and commonly Kashmiri and Sindhi).

### What the research says

- **Home language first.** India's NEP 2020 recommends the home language as the medium of teaching
  to at least Grade 5. Indian reviews report better early literacy with mother-tongue teaching, but
  the evidence is mostly descriptive, and it depends on teaching quality. **[checked]**
- **Indian scripts are learned differently from English.** In Kannada, children tune in to
  syllables first, and awareness of single sounds develops much more slowly than in English
  learners. Mastering the full set of aksharas takes most of primary school. Visually complex
  symbols are learned later. (Nag 2007; Nag, Snowling, Quinlan & Hulme 2014; seen through
  summaries) **[checked]**

### What this changes

| Area | English | Indian languages |
|---|---|---|
| Sound Safari | Single sounds, blending, phonics | Syllables first; akshara sets ordered by frequency and visual simplicity; vowel signs, then conjuncts. A different game design, not a translation. Urdu-script languages differ again. |
| Trace & Write | 26 letters | Hundreds of akshara forms per script; stroke data needed for each of about 13 scripts |
| Stories | Written by us or open-licensed | StoryWeaver (Pratham Books) publishes thousands of levelled children's stories under CC BY 4.0 in the major Indian languages. Its read-along audio is under a no-derivatives licence and cannot be reused. **[checked]** |
| Voice | Device voice is adequate | Device voices are missing or poor for many of these languages **[recall]**. See below. |
| Numbers (Lily Line) | Done | Number names per language; option to show native numerals |

### Voice, in order of preference

1. **The family records it.** A grown-up records the prompts once in the home language through the
   grown-ups view. It costs nothing, gets the dialect right, and the child hears a familiar voice.
2. **Human recordings shipped with the app** for the main languages.
3. **Generated ahead of time** with open Indian-language speech models and shipped as audio files,
   so the app still makes no network calls. AI4Bharat's IndicVoices-R work covers all 22 languages
   and its Indic-TTS covers 13. Licences are reported inconsistently and must be confirmed.
   **[checked]**

### Rollout

Twenty-three languages cannot all be done well at once. Proposed order:

| Stage | Languages | Condition |
|---|---|---|
| 0 | English and the children's home language | Start here |
| 1 | Hindi, Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Odia, Malayalam, Punjabi, Assamese | Open stories exist for all twelve except Malayalam, which I did not confirm |
| 2 | Nepali, Konkani, Maithili, Sanskrit, Sindhi, Kashmiri, Dogri, Bodo, Manipuri, Santali | As content and reviewers are found |

- **Every language needs a native-speaker reviewer.** No machine-translated literacy content for
  children.
- **Language-light apps reach all 23 soonest:** Stop & Go, What Else?, Lily Line and Listen & Colour
  need only a short list of recorded phrases each.
- **Language-heavy apps go one language at a time:** Sound Safari, Trace & Write, Word Garden.
- **Two languages per child.** A profile holds a home language and an optional second language, so
  stories and words can be heard in both.

### Engineering consequences

- A **language pack** per language: interface phrases, audio files, script data (symbol list,
  teaching order, strokes), word lists and stories.
- Fonts for every script (the Noto family covers them under an open licence **[recall]**) and
  right-to-left layout.
- Lily Line currently speaks English through the device voice. It needs moving to language packs
  before any second language is added.

## 6. Building on existing open-source work

Surveyed 2026-11-19 through the GitHub API (stars, licence, last push) plus the licence files of the
main candidates. No project's code was run or read. Stars understate this field: the serious
children's projects are developed elsewhere and only mirrored on GitHub.

### 6.1 Decision

**Do not fork any whole project. Keep our own kit and rules, and borrow in three ways.**

1. **Use as-is on the kids' tablet now:** GCompris. It covers breadth while we build depth.
2. **Reuse code** where the licence is permissive and the stack matches ours (TypeScript/JavaScript):
   Sugarizer, Feed the Monster, Blockly, ts-fsrs. These apply to the web stack only.
3. **Reuse curriculum and art, not code**, from the projects with the best evidence but an
   incompatible or stale stack: Kitkit School, onebillion, Antura.

### 6.2 Full apps for children

| Project | Stars | Licence | Stack | Last push | What it is | Verdict |
|---|---|---|---|---|---|---|
| GCompris (`gcompris/GCompris-qt`) | 266 (mirror) | AGPL-3.0 | Qt/QML | 2026-11 | 208 activities for ages 2-10, on Android and iOS | Install it. Do not reuse code: AGPL and a different stack. Good catalogue of activity ideas. |
| Sugarizer (`llaske/sugarizer`) | 231 | Apache-2.0 | JavaScript | 2026-11 | 62 web activities incl. Tangram, Fraction Bounce, Abacus, Memorize | Best match for code reuse. Start Shape Builder from its Tangram. |
| Kitkit School (`XPRIZE/GLEXP-Team-KitkitSchool`) | 51 | Apache-2.0 | C++ (cocos2d-x) | 2019-11 | Full early literacy and numeracy course; Global Learning XPRIZE co-winner **[recall]** | Reuse the skill sequence and art. Code is six years stale. |
| onebillion onecourse (`XPRIZE/GLEXP-Team-onebillion`) | 34 | Apache-2.0 | Java (Android) | 2019-11 | Reading, writing and numeracy course; XPRIZE co-winner with trial evidence from Malawi **[recall]** | Same: sequence and art. |
| Antura (`vgwb/Antura`) | 128 | BSD-2 code, CC-BY-4.0 art | Unity (C#) | 2026-11 | Literacy and language-learning game, actively maintained | Reuse art and mini-game designs for the sound game. |
| Feed the Monster (`curiouslearning/FeedTheMonsterJS`) | 5 | MIT | TypeScript | 2026-09 | Letter-sound game by Curious Learning, used in many languages **[recall]** | Same stack as ours. Candidate base for Sound Safari. |
| Tux Math (`tux4kids/tuxmath`) | 54 | unclear | C | 2026-08 | Arithmetic drill arcade game | Skip: timed drill, desktop-first. |
| eduActiv8 | 49 | GPL-3.0 | Python | 2025-10 | Desktop activity suite | Skip. |
| JSKidPix (`vikrum/kidpix`) | 761 | GPL-3.0 | JavaScript | 2025-11 | Drawing toy | Skip: a recreation of an existing product, and not a learning goal. |
| PhET sims (`phetsims/number-play`, `number-line-integers`) | <10 each | none shown on GitHub | TypeScript | 2026-10 | Research-backed maths and science simulations | Reference only until the licence is confirmed. Good model for the guess-then-see lab. |

### 6.3 Coding for children

| Project | Stars | Licence | Verdict |
|---|---|---|---|
| Blockly (`RaspberryPiFoundation/blockly`) | 13,618 | Apache-2.0 | Use for the path planner. |
| Blockly Games | 1,373 | Apache-2.0 | Level designs to learn from; last push 2024. |
| ScratchJr | 706 | BSD-3 | Archived 2022. Design reference for ages 5-7. |
| Scratch GUI, Snap!, Music Blocks, Turtle Blocks | 97-4,805 | AGPL-3.0 | Skip code. Let older kids use Scratch itself. |
| CodeCombat | 8,586 | MIT | Too old an audience (text coding), and a large platform. |

### 6.4 Building blocks

| Project | Stars | Licence | Use |
|---|---|---|---|
| ts-fsrs (`open-spaced-repetition/ts-fsrs`) | 882 | MIT | Spaced-repetition scheduler: bring missed items back across days, not only within a round. Add to the kit when Word Garden needs it. |
| Capacitor (`ionic-team/capacitor`) | 17,121 | MIT | Not used: mobile has its own Kotlin stack. |
| PixiJS / Phaser | 48,828 / 40,744 | MIT | Only if an app needs heavier animation than DOM and CSS. Lily Line does not. |
| OpenMoji | 4,588 | CC-BY-SA-4.0 | Consistent illustrations in place of system emoji (attribution and share-alike apply to the art). |
| Piper (offline voices) | 11,336 | MIT | Archived 2025. Stay with the device's built-in voice for now. |

### 6.5 Platforms (not for us)

Kolibri (1,179 stars, MIT) and Oppia (7,000, Apache-2.0) are content-delivery platforms for schools,
with servers and accounts. They do not fit "no accounts, no network".

### 6.6 Licence rule

- **Apache-2.0, MIT, BSD:** fine to build on. Keep the notices.
- **AGPL / GPL:** fine to *use* at home. Building on the code means releasing our app under the same
  licence if we ever distribute it, so we do not mix it in.
- **CC-BY art:** credit the source in the app's grown-ups page.
- **No licence shown:** treat as not reusable until confirmed.

### 6.7 What we take for which app

| Our app | Skill sequence from | Code from | Content from |
|---|---|---|---|
| Shape Builder | Spatial research | Sugarizer Tangram | Our own |
| Sound Safari | Kitkit School and onebillion (English); akshara research (Indian scripts) | Feed the Monster | Recorded sounds |
| Story Steps | Narrative teaching research | Our own | StoryWeaver stories (CC BY 4.0) |
| Word Garden | Vocabulary research | ts-fsrs scheduler | Vetted word lists |
| Path Planner | Blockly Games levels | Blockly | Our own |

## 7. Technology

The full description is in [tech-stack.md](tech-stack.md), and the layers and shared components
are in [architecture.md](architecture.md). In brief:

- **Two stacks:** TypeScript and Vite for the web (in use); Kotlin Multiplatform with Compose for
  Android and iOS (planned, nothing built yet).
- **Shared between them:** language packs, level data, stories, audio, pictures and test cases,
  as plain files that both stacks read.
- **Workflow:** prototype on the web, test with the kids, port to mobile what passes.

The web stack today:

- **Layout:** `packages/kit` holds shared code; each app lives in `apps/<name>`.
- **In the kit today:** adaptive difficulty, on-device storage, speech through the device voice,
  simple sounds, and the hold-to-open grown-ups gate.
- **To add, in this order:** language packs with recorded audio; audio recording and playback;
  a day-based scheduler; motion sensing; a drawing canvas with flood fill.
- **Each app keeps its learning content as plain data and functions with unit tests**, as
  `apps/lily-line/src/levels.ts` does.
- **Commands:** `npm run dev`, `npm test`, `npm run check`, `npm run build` (see `README.md`).

## 8. Build order

| Step | Build | Why now |
|---|---|---|
| 0 | Two weeks of Lily Line with the kids; language packs and level data moved into shared content files | Tests the whole approach on a real child, and prepares the content both stacks will read |
| 0b | Mobile groundwork: Android toolchain installed, Kotlin project created, Lily Line ported | Proves the mobile stack on the smallest app before more depend on it |
| 1 | Story Steps | Covers listening and speaking; creates the recording engine three other apps reuse |
| 2 | Stop & Go | Small; serves the youngest; the main concentration app |
| 3 | Story Maker | Mostly reuses the Story Steps engine; adds creativity and drawing |
| 4 | Shape Builder | Strong evidence; a starting point exists in Sugarizer |
| 5 | Sound Safari | High value for ages 3-7, but needs recorded sounds and a design per script |
| 6 | What Else?, Talk Cards, Listen & Colour | All small |
| 7 | Word Garden, Listen & Find | After the scheduler exists |
| 8 | Trace & Write | After stroke data exists for the first script |
| 9 | Pattern Maker, Guess & See, Path Planner | Chosen by which child needs what |

Each app gets two weeks of play with the kids, judged by the three tests in section 3.3, before the
next one starts. Content (stories, pictures, recorded sounds, word lists) is the main cost
throughout, not code.

## 9. How we will know it works

For our own kids: the parent view records the error on every attempt. If error at a given level does
not fall over two weeks of short sessions, the app is not teaching and gets redesigned. Whether the
kids ask to play it again without rewards is the test of fun.

## 10. Open questions for the owner

1. **Which language do the children speak at home?** That is the first language pack after English.
2. **How old are the children who will test these?** It decides whether the apps for ages 3-7 or
   those for 5-10 come first.
3. **Who makes the pictures?** Hand-drawn, a commissioned illustrator, or open-licensed art such as
   OpenMoji and the Antura set (credit required).

## 11. Known gaps

- Lily Line has only been played in a headless desktop browser, never on a phone or by a child.
- Spoken prompts and offline use are untested.
- No open source of stroke-order data for Indian scripts has been found.
- Licences of the Indian speech models and of the PhET simulations are unconfirmed.
- About half of the research citations are from memory.

## 12. Sources

### General and numeracy

- Hirsh-Pasek et al. 2015: https://doi.org/10.1177/1529100615569721
- Summary of the framework: https://www.psychologicalscience.org/index.php/publications/educational-apps.html
- Meyer et al. 2021 (PDF): https://kathyhirshpasek.com/wp-content/uploads/sites/9/2021/03/How-educational-are-educational-apps-for-young-children-App-store-content-analysis-using-the-Four-Pillars-of-Learning-framework.pdf
- Penn State summary of Meyer et al.: https://news.psu.edu/story/657763/2021/05/11/research/top-educational-apps-children-might-not-be-beneficial-promised
- Kim et al. 2021: https://cepr.harvard.edu/resource/measures-matter-meta-analysis-effects-educational-apps-preschool-grade-3-childrens
- Siegler 2009 overview of the board-game studies (PDF): https://www.cmu.edu/dietrich/psychology/cs/research-teaching/docs/SieglerBoardGamesCDPerp2009.pdf
- What Works Clearinghouse review of Siegler & Ramani 2009: https://ies.ed.gov/ncee/wwc/study/73725
- Ramani, Siegler & Hitti 2012 (PDF): https://education.umd.edu/sites/default/files/uploads/Ramani%20et%20al.%2C%202012%20%281%29.pdf
- Uttal et al. 2013, Northwestern summary: https://news.northwestern.edu/stories/2012/08/uttal-spatial-thinking
- Yang et al. 2020: https://www.frontiersin.org/articles/10.3389/fpsyg.2020.01938/full
- Gilligan, Thomas & Farran 2020 (spatial training and maths): https://pmc.ncbi.nlm.nih.gov/articles/PMC7379338
- AAP 2016 guidance, news report: https://www.edweek.org/leadership/pediatricians-set-new-guidelines-on-electronic-media-use-by-young-children/2016/10

### Language, creativity, drawing, concentration and engagement

- Romeo et al. 2018: https://mitili.mit.edu/node/197
- Roseberry, Hirsh-Pasek & Golinkoff 2014: https://pmc.ncbi.nlm.nih.gov/articles/PMC3962808
- Mol et al. 2008: https://doi.org/10.1080/10409280701838603
- Petersen, Staskowski & Spencer 2022: https://pubs.asha.org/doi/10.1044/2021_LSHSS-20-00162
- Takacs, Swart & Bus 2015: https://pmc.ncbi.nlm.nih.gov/articles/PMC4647204
- National Early Literacy Panel 2008, summary by Shanahan & Lonigan: https://pmc.ncbi.nlm.nih.gov/articles/PMC3507462
- Scott, Leritz & Mumford 2004, *Creativity Research Journal* 16(4), 361-388, and Sio & Lortie-Forgues 2024: both figures come from secondary reviews, not the papers themselves. One such review: https://orbit.dtu.dk/en/publications/studying-creativity-training-programs-a-methodological-analysis/
- Diamond & Lee 2011: https://pmc.ncbi.nlm.nih.gov/articles/PMC3159917/
- Schmitt et al. 2015, news release: https://www.sciencedaily.com/releases/2014/11/141121141230.htm
- McClelland et al. 2019: https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02365/text
- Lillard & Peterson 2011: https://pmc.ncbi.nlm.nih.gov/articles/PMC9923845
- Dunning et al. 2019: https://eprints.whiterose.ac.uk/144191
- Clark, Tanner-Smith & Killingsworth 2016: https://www.sri.com/publication/education-learning-pubs/digital-learning-pubs/digital-games-design-and-learning-a-systematic-review-and-meta-analysis-brief/
- Ryan, Rigby & Przybylski 2006: https://selfdeterminationtheory.org/player-experience-of-needs-satisfaction-pens/
- James & Engelhardt 2012: https://doi.org/10.1016/j.tine.2012.08.001
- Cameron et al. 2012: https://pmc.ncbi.nlm.nih.gov/articles/PMC3399936
- Design copying and maths, review: https://www.naeyc.org/resources/pubs/yc/mar2018/design-copying-mathematics
- Wammes, Meade & Fernandes 2016: https://uwaterloo.ca/news/node/3110
- Nag et al. 2014, akshara learning: https://www.neuroscience.ox.ac.uk/publications/478869
- Summary of Nag's Kannada work: https://axl.ekstep.org/resources/blogs/the-akshara-journey-how-children-learn-to-read-kannada.html
- Mother-tongue teaching in India, analysis: https://www.indiaspend.com/why-early-learning-in-mother-tongue-is-more-effective-but-hard-to-implement-in-india
- StoryWeaver licence and scale: https://www.digitalpublicgoods.net/r/storyweaver
- AI4Bharat IndicVoices-R: https://arxiv.org/html/2409.05356v2
- AI4Bharat Indic Parler-TTS: https://huggingface.co/ai4bharat/indic-parler-tts
- Habgood's thesis on Zombie Division (the 2011 paper itself was not retrieved): https://eprints.nottingham.ac.uk/10385
