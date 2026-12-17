# Existing open-source projects: what to reuse

Surveyed 2026-11-19 through the GitHub API (stars, licence, last push) plus the licence files of the
main candidates. Claims about field trials and awards are from memory and marked **[recall]**.

GitHub stars understate this field: the serious children's projects are developed elsewhere (KDE,
XPRIZE, non-profits) and only mirrored on GitHub. Topic searches (`kids`, `educational-games`,
`early-learning`, `children`) return mostly hobby projects under 100 stars with no evidence base.

## Decision

**Do not fork any whole project. Keep our own kit and rules, and borrow in three ways.**

1. **Use as-is on the kids' tablet now:** GCompris. It covers breadth while we build depth.
2. **Reuse code** where the licence is permissive and the stack matches ours (TypeScript/JavaScript):
   Sugarizer, Feed the Monster, Blockly, ts-fsrs, Capacitor.
3. **Reuse curriculum and art, not code**, from the projects with the best evidence but an
   incompatible or stale stack: Kitkit School, onebillion, Antura.

## Full apps for children

| Project | Stars | Licence | Stack | Last push | What it is | Verdict |
|---|---|---|---|---|---|---|
| GCompris (`gcompris/GCompris-qt`) | 266 (mirror) | AGPL-3.0 | Qt/QML | 2026-11 | 208 activities for ages 2-10, on Android and iOS | Install it. Do not reuse code: AGPL and a different stack. Good catalogue of activity ideas. |
| Sugarizer (`llaske/sugarizer`) | 231 | Apache-2.0 | JavaScript | 2026-11 | 62 web activities incl. Tangram, Fraction Bounce, Abacus, Memorize | Best match for code reuse. Start app 2 from its Tangram. |
| Kitkit School (`XPRIZE/GLEXP-Team-KitkitSchool`) | 51 | Apache-2.0 | C++ (cocos2d-x) | 2019-11 | Full early literacy and numeracy course; Global Learning XPRIZE co-winner **[recall]** | Reuse the skill sequence and art. Code is six years stale. |
| onebillion onecourse (`XPRIZE/GLEXP-Team-onebillion`) | 34 | Apache-2.0 | Java (Android) | 2019-11 | Reading, writing and numeracy course; XPRIZE co-winner with trial evidence from Malawi **[recall]** | Same: sequence and art. |
| Antura (`vgwb/Antura`) | 128 | BSD-2 code, CC-BY-4.0 art | Unity (C#) | 2026-11 | Literacy and language-learning game, actively maintained | Reuse art and mini-game designs for the sound game. |
| Feed the Monster (`curiouslearning/FeedTheMonsterJS`) | 5 | MIT | TypeScript | 2026-09 | Letter-sound game by Curious Learning, used in many languages **[recall]** | Same stack as ours. Candidate base for app 3 (sound game). |
| Tux Math (`tux4kids/tuxmath`) | 54 | unclear | C | 2026-08 | Arithmetic drill arcade game | Skip: timed drill, desktop-first. |
| eduActiv8 | 49 | GPL-3.0 | Python | 2025-10 | Desktop activity suite | Skip. |
| JSKidPix (`vikrum/kidpix`) | 761 | GPL-3.0 | JavaScript | 2025-11 | Drawing toy | Skip: a recreation of an existing product, and not a learning goal. |
| PhET sims (`phetsims/number-play`, `number-line-integers`) | <10 each | none shown on GitHub | TypeScript | 2026-10 | Research-backed maths and science simulations | Reference only until the licence is confirmed. Good model for the guess-then-see lab. |

## Coding for children (portfolio app 7)

| Project | Stars | Licence | Verdict |
|---|---|---|---|
| Blockly (`RaspberryPiFoundation/blockly`) | 13,618 | Apache-2.0 | Use for the path planner. |
| Blockly Games | 1,373 | Apache-2.0 | Level designs to learn from; last push 2024. |
| ScratchJr | 706 | BSD-3 | Archived 2022. Design reference for ages 5-7. |
| Scratch GUI, Snap!, Music Blocks, Turtle Blocks | 97-4,805 | AGPL-3.0 | Skip code. Let older kids use Scratch itself. |
| CodeCombat | 8,586 | MIT | Too old an audience (text coding), and a large platform. |

## Building blocks

| Project | Stars | Licence | Use |
|---|---|---|---|
| ts-fsrs (`open-spaced-repetition/ts-fsrs`) | 882 | MIT | Spaced-repetition scheduler: bring missed items back across days, not only within a round. Add to the kit when app 3 needs it. |
| Capacitor (`ionic-team/capacitor`) | 17,121 | MIT | Wrap the web apps for the app stores. |
| PixiJS / Phaser | 48,828 / 40,744 | MIT | Only if an app needs heavier animation than DOM and CSS. Lily Line does not. |
| OpenMoji | 4,588 | CC-BY-SA-4.0 | Consistent illustrations in place of system emoji (attribution and share-alike apply to the art). |
| Piper (offline voices) | 11,336 | MIT | Archived 2025. Stay with the device's built-in voice for now. |

## Platforms (not for us)

Kolibri (1,179 stars, MIT) and Oppia (7,000, Apache-2.0) are content-delivery platforms for schools,
with servers and accounts. They do not fit "no accounts, no network".

## Licence rule

- **Apache-2.0, MIT, BSD:** fine to build on. Keep the notices.
- **AGPL / GPL:** fine to *use* at home. Building on the code means releasing our app under the same
  licence if we ever distribute it, so we do not mix it in.
- **CC-BY art:** credit the source in the app's grown-ups page.
- **No licence shown:** treat as not reusable until confirmed.

## What "combining" means in practice

| Our app | Take the skill sequence from | Take code from | Add from our kit |
|---|---|---|---|
| 2. Shape puzzle | (spatial research) | Sugarizer Tangram | Adaptive levels, answer-showing feedback, parent view |
| 3. Sound game | Kitkit School and onebillion literacy order | Feed the Monster | No-reward design, spaced return of missed sounds (ts-fsrs) |
| 7. Path planner | Blockly Games levels | Blockly | Short rounds, grown-up question |

What we add on top is our own rule set: adaptive difficulty, feedback that shows the answer, no
rewards, and a parent view of real accuracy. I did not inspect each project closely enough to say
none of them already does all four.
