# 14. Stop & Go: architecture

| | |
|---|---|
| Skill | Self-control: stopping on a signal, waiting, and switching rules |
| Ages | 3-7 |
| Status | Planned; recommended second build |
| Kit components | Adaptive, Session, Progress log, Motion, Sound (music), Voice, Permissions, common screens |
| Unique to this app | The cue sequencer, the rule engine, and stillness measurement |

## 1. Module parts

| Part | Responsibility |
|---|---|
| Game definitions | Freeze dance, Opposites, Wait for it. Each is a set of cues and a rule mapping cue to action |
| Rule engine | Holds the current rule (which cue means go, which means stop) and switches it between phases |
| Cue sequencer | Schedules music, silences, colours and sounds with unpredictable timing within set limits |
| Stillness meter | Turns motion-sensor readings into "moving" or "still", with a short settling time after a stop cue |
| Leader screen | Large colour and symbol visible across a room; the child is not meant to watch it closely |
| Judge mode | When no motion sensor is available or the device is not being held: a grown-up taps "froze" or "moved" |
| Group mode | Several children; no sensing; the app only leads |

## 2. Round flow

```mermaid
stateDiagram-v2
  [*] --> Explain: the rule is spoken and shown ("dance when the music plays")
  Explain --> Go: go cue
  Go --> Stop: stop cue at an unpredictable moment
  Stop --> Hold: settling time, then stillness is measured for the hold period
  Hold --> Go: hold complete
  Hold --> Wobble: movement detected, a soft "wobble" sound, no penalty
  Wobble --> Go
  Go --> Switch: after several cycles the rule changes and is explained again
  Switch --> Go
  Go --> [*]: about 2 minutes
```

## 3. Content files

```
content/apps/stop-and-go/
  games.json        the three games, their cues and rules
  levels.json       hold times, number of rules, switch frequency
  cases.json        rule-engine and stillness test cases
content/audio/stop-and-go/     original music loops (fast and slow), drum, bell
content/languages/<lang>/
  stop-and-go.json  the spoken rule explanations
```

```json
{ "game": "opposites", "level": 3,
  "cues": ["slow-music", "fast-music", "silence"],
  "rules": [ { "slow-music": "dance-fast", "fast-music": "dance-slow", "silence": "freeze" } ],
  "hold": [3, 6], "cyclesBeforeSwitch": 4 }
```

Nearly language-neutral: a dozen spoken phrases per language. One of the first apps that can reach
every language.

## 4. Items, answers and judging

- **Item:** one stop cue (or one rule-conflict cue in Opposites and Wait for it).
- **Answer:** the motion trace during the hold, or the grown-up's tap.
- **Outcome:** still for the whole hold is a catch; still for most of it, "close"; otherwise a miss.
- **Measures:** time to become still after the cue; share of the hold spent still; for rule-switch
  cues, whether the first response followed the new rule.

## 5. Levels and adaptation

| Level | Hold | Rules |
|---|---|---|
| 1 | 2-3 seconds | Music means dance, silence means freeze |
| 2 | 3-6 seconds | Same, with longer and less predictable stretches |
| 3 | 3-6 seconds | Opposites: slow music means dance fast |
| 4 | 5-8 seconds | Two cue types at once (music and colour); one changes meaning mid-round |
| 5 | 5-10 seconds | Wait for it: move only on the drum, not the bell; rule reverses twice |

Up at 80% of holds complete, down at 40%. The rising challenge is the part the research identifies
as essential, so the level must not stay comfortable.

## 6. Data recorded

Attempt: game, level, cue, rule in force, time to still, share of hold still, outcome, sensed or
judged. No raw motion data is kept after the round.

## 7. Grown-ups view

Longest steady hold by week; success on the first cue after a rule switch. A short list of the same
games to play without any device (musical statues, "Simon says"), which is where most of the
benefit is likely to come from.

## 8. Web and mobile notes

- **Web:** DeviceMotion events. Needs HTTPS, and on iOS a permission tap. Sensor rates and units
  differ between browsers, so the stillness meter works on changes relative to a short baseline.
- **Mobile:** the platform accelerometer through the kit's Motion component; more consistent, and
  works with the screen off, which suits a phone held in a small hand or tucked in a pocket.
- The screen must stay awake during a round on both stacks.
- The stillness meter is logic over a stream of readings and ports with recorded test traces.

## 9. Shared test cases

Rule engine: the right action for every cue under every rule, before and after a switch. Cue
sequencer: timings within limits, never the same gap twice running. Stillness meter: recorded
traces of holding still, swaying, walking and a dropped device give the expected results.

## 10. Risks and open points

- **Motion sensing from a hand-held phone is untried.** Breathing and a child's natural sway may
  read as movement. The threshold needs tuning with real children; judge mode is the fallback.
- A phone in a dancing three-year-old's hand will be dropped. A case, a wrist strap, or the phone
  in a pocket or on a table in group mode.
- The evidence is for group games led by a teacher over weeks. Whether a device-led version gives
  the same benefit is unknown.
- The contract's "answer" is a sensor trace here. Like Story Steps, this app should be built before
  the module contract is fixed.
