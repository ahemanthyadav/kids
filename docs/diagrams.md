# Architecture diagrams

Fifteen diagrams of the planned system. They show a design: only Lily Line and a small web kit
exist today (see [architecture.md](architecture.md), section 10).

Each picture is rendered from a Mermaid source file of the same name in [diagrams/](diagrams/).
To change one, edit its `.mmd` file and run `npm run diagrams`, which redraws every picture and
also checks the diagrams embedded in the other documents.

| # | Diagram | Answers the question |
|---|---|---|
| 1 | [System context](#1-system-context) | Who uses it, and where does data go? |
| 2 | [Layers](#2-layers) | What are the main parts? |
| 3 | [Kit components](#3-kit-components) | What does the shared kit contain? |
| 4 | [Two stacks](#4-two-stacks-one-set-of-content) | How do web and mobile relate? |
| 5 | [Content pipeline](#5-content-pipeline) | How does content get made and checked? |
| 6 | [A standard round](#6-a-standard-round) | What happens when a child plays? |
| 7 | [A round with no judge](#7-a-round-with-no-judge) | How do apps like Story Steps differ? |
| 8 | [Data model](#8-data-model) | What is stored? |
| 9 | [Language and voice](#9-choosing-the-language-and-the-voice) | How is a spoken prompt chosen? |
| 10 | [Adaptation](#10-four-ways-difficulty-adapts) | How does difficulty change? |
| 11 | [Apps and components](#11-which-apps-use-which-components) | Which app needs what? |
| 12 | [Build roadmap](#12-build-roadmap) | What must be built before what? |
| 13 | [AI placement](#13-where-ai-may-and-may-not-be-used) | Where could AI be used? |
| 14 | [On-device storage](#14-storage-on-the-device) | Where does data live on each stack? |
| 15 | [App module contract](#15-the-app-module-contract) | What must every app provide? |

## 1. System context

![System context](diagrams/01-system-context.png)

Two groups of people and two places. Children and grown-ups use an app on the family's device,
and everything they produce stays there. Content is prepared separately on the workstation,
reviewed by people, and built into the apps. There is no server between the two.

## 2. Layers

![Layers](diagrams/02-layers.png)

Dependencies point downward only. App modules hold just the game. The shell hosts them. The kit
holds everything shared. Content is plain files at the bottom, read by both stacks.

## 3. Kit components

![Kit components](diagrams/03-kit-components.png)

The kit's five groups and how they depend on each other. Everything that touches the device
(sound, microphone, drawing, motion, storage) sits behind a kit component, so an app never calls
the browser or the phone directly.

## 4. Two stacks, one set of content

![Two stacks](diagrams/04-two-stacks.png)

The web stack (TypeScript) and the mobile stack (Kotlin Multiplatform) each have their own kit and
app modules. Both read the same content and run the same test cases. The dotted arrow is the
working method: an app is proven on the web first, then ported.

## 5. Content pipeline

![Content pipeline](diagrams/05-content-pipeline.png)

Stories, recordings and pictures pass through tools on the workstation. Models may draft and
generate, but nothing enters a language pack until an editor and a native speaker have approved it.

## 6. A standard round

![A standard round](diagrams/06-round-standard.png)

The kit runs the loop and the app fills in the game. The judge lives in the app; recording,
adapting and the round-end screen live in the kit. This is how Lily Line and most apps work.

## 7. A round with no judge

![A round with no judge](diagrams/07-round-observed.png)

Story Steps, as the example of the four apps where nothing is marked right or wrong. The app
records what the child did; a grown-up listens later and ticks what was told.

## 8. Data model

![Data model](diagrams/08-data-model.png)

Everything stored about a child. A profile has no name, birthday or photo. Every app writes
attempts in the same form, which is what lets one grown-ups view cover all of them.

## 9. Choosing the language and the voice

![Language and voice](diagrams/09-language-and-voice.png)

How one spoken prompt is resolved: the child's home language if its pack is complete for this app,
otherwise English; then the family's own recording, the shipped recording, a sentence built from
recorded parts, or the device voice, in that order.

## 10. Four ways difficulty adapts

![Adaptation](diagrams/10-adaptation.png)

Writing out all fifteen apps showed that one rule is not enough. Most apps move a level after each
round; three track individual items across days; one adjusts the length of an instruction within a
round; four are steered by a person.

## 11. Which apps use which components

![Apps and components](diagrams/11-apps-and-components.png)

Each box is a kit component with the apps that need it. The same information is a table in
[architecture.md](architecture.md), section 8.

## 12. Build roadmap

![Build roadmap](diagrams/12-build-roadmap.png)

Square boxes are kit work; rounded boxes are apps that become possible. Step 0 unlocks everything.
The recorder unlocks the story apps, the canvas the drawing apps, and the scheduler the apps that
bring items back across days.

## 13. Where AI may and may not be used

![AI placement](diagrams/13-ai-placement.png)

Build-time use with human review is recommended. Small on-device models are optional extras. The
red boxes are ruled out. Details are in [ai-and-on-device-models.md](ai-and-on-device-models.md).

## 14. Storage on the device

![On-device storage](diagrams/14-on-device-storage.png)

The same three kinds of store on each stack, using each platform's own technology. A grown-up can
view, delete or export through the gate. Nothing syncs and nothing is sent.

## 15. The app module contract

![App module contract](diagrams/15-module-contract.png)

What every app supplies to the platform. Apps with a right answer return a result; apps without
one return an observation. Every app reaches the device only through the kit.

## Diagrams in other documents

- [architecture.md](architecture.md) embeds simpler versions of diagrams 2 and 6.
- Each file in [apps/](apps/README.md) has a state diagram of that app's round.
