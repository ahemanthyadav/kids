# Documentation

Everything written about the project, and the order to read it in. Dated 2026-11-19.

## Start here

| If you want to know... | Read |
|---|---|
| What this project is and why | [master-plan.md](master-plan.md), section 1 |
| What the research says | [master-plan.md](master-plan.md), section 2 |
| The rules every app follows | [master-plan.md](master-plan.md), section 3 |
| What each app does | [master-plan.md](master-plan.md), section 4 |
| How the apps are built from shared parts | [architecture.md](architecture.md) |
| The same, as pictures | [diagrams.md](diagrams.md) |
| How one particular app is designed | [apps/](apps/README.md) |
| Which languages and tools are used | [tech-stack.md](tech-stack.md) |
| Whether and where AI could help | [ai-and-on-device-models.md](ai-and-on-device-models.md) |
| How to run the code | [../README.md](../README.md) |
| Rules for changing the repo | [../AGENTS.md](../AGENTS.md) |

## The documents

| Document | Contents | Status of what it describes |
|---|---|---|
| [master-plan.md](master-plan.md) | Research, design rules, the fifteen apps, languages (English and 22 Indian languages), open-source projects to build on, build order, open questions, sources | The single reference. One app built |
| [architecture.md](architecture.md) | Layers, shell, kit components, the app module contract, data model, content layout, component-by-app table, kit build order | Design. Only a small web kit and Lily Line exist |
| [diagrams.md](diagrams.md) | Fifteen architecture diagrams with explanations; sources and pictures in [diagrams/](diagrams/) | Design |
| [apps/](apps/README.md) | One detailed architecture file per app: module parts, round flow, content files, judging, levels, data, grown-ups view, web and mobile notes, test cases, risks | Lily Line built; fourteen are designs |
| [tech-stack.md](tech-stack.md) | The two stacks (TypeScript for web, Kotlin Multiplatform for mobile), what they share, repo layout, costs, what is not used | Web in use; mobile planned |
| [ai-and-on-device-models.md](ai-and-on-device-models.md) | Rules for AI use, what exists on devices today, build-time and on-device uses per app, experiments, risks | Exploration; nothing adopted |
| [archive/](archive/) | The four earlier documents merged into the master plan | Superseded; kept for history |

## How the documents relate

```mermaid
flowchart LR
  plan["master-plan.md<br/>why and what"]
  arch["architecture.md<br/>how it fits together"]
  diag["diagrams.md<br/>the pictures"]
  apps["apps/<br/>one file per app"]
  tech["tech-stack.md<br/>built with what"]
  ai["ai-and-on-device-models.md<br/>optional AI"]
  plan --> arch --> apps
  arch --> diag
  plan --> tech --> arch
  plan --> ai
  ai -.-> apps
```

## Decisions made

| Decision | Where |
|---|---|
| One skill per app; no rewards, adverts, accounts, tracking or network use | master-plan.md, section 3.1 |
| Fifteen apps in four families | master-plan.md, section 1 |
| English and the 22 scheduled Indian languages, in stages | master-plan.md, section 5 |
| Web and mobile are separate stacks sharing content | tech-stack.md |
| Prototype on the web, test with the kids, then port to mobile | tech-stack.md, section 6 |
| Build on open-source work selectively; no AGPL or GPL code | master-plan.md, section 6 |

## Decisions waiting for the owner

| Question | Where it is discussed |
|---|---|
| One shell hosting all the apps, or fifteen separate installs? (Recommended: one shell) | architecture.md, section 3 |
| Is Kotlin Multiplatform the intended mobile stack? | tech-stack.md, section 1 |
| Which language do the children speak at home? | master-plan.md, section 10 |
| How old are the children who will test the apps? | master-plan.md, section 10 |
| Who makes the pictures? | master-plan.md, section 10 |
| Install the Android toolchain on the workstation? | tech-stack.md, section 3 |
| Adopt any of the AI experiments? | ai-and-on-device-models.md, section 8 |

## What is real today

- **Built:** Lily Line on the web, with a small shared kit, seven unit tests, and a script that
  renders and checks the diagrams.
- **Not built:** the shell, shared content files, every other app, the whole mobile stack, and the
  content tools.
- **Untested:** Lily Line on a real phone or with a child; spoken prompts; offline use.
- **Unverified:** about half the research citations (marked "recall" where they appear), several
  model and tool licences, and Indian-script rendering on mobile.

## Keeping the documents honest

- Research claims are marked **checked** or **recall** wherever they appear.
- A new app needs an entry in the master plan and a file in `apps/` before any code.
- After editing a diagram, run `npm run diagrams`.
- The archive is not updated.
