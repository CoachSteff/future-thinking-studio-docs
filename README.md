<p align="center">
  <a href="https://coachsteff.live">
    <img src="https://raw.githubusercontent.com/CoachSteff/future-thinking-studio-docs/main/public/logo.svg" alt="Future Thinking Studio" width="96">
  </a>
</p>

<h1 align="center">Future Thinking Studio documentation</h1>

<p align="center">
  The user guide for Future Thinking Studio. By Steff Vanhaverbeke, <a href="https://coachsteff.live">CoachSteff.live</a>.
</p>

<p align="center">
  <a href="https://github.com/CoachSteff/future-thinking-studio-docs/releases"><img alt="Release" src="https://img.shields.io/github/v/release/CoachSteff/future-thinking-studio-docs?color=00BFFF&label=release"></a>
  <a href="LICENSE.md"><img alt="Licence: CC BY-SA 4.0" src="https://img.shields.io/badge/licence-CC%20BY--SA%204.0-659E2E"></a>
  <a href="TRADEMARKS.md"><img alt="Brand: all rights reserved" src="https://img.shields.io/badge/brand-all%20rights%20reserved-393939"></a>
  <a href="CONTRIBUTING.md"><img alt="Educational example" src="https://img.shields.io/badge/purpose-educational%20example-7E00FF"></a>
  <a href="CONTRIBUTING.md"><img alt="Contributions: not accepted" src="https://img.shields.io/badge/contributions-not%20accepted-A61C38"></a>
  <br>
  <a href="CHANGELOG.md"><img alt="Keep a Changelog" src="https://img.shields.io/badge/changelog-keep%20a%20changelog-393939"></a>
  <a href="https://semver.org"><img alt="Semantic Versioning" src="https://img.shields.io/badge/semver-2.0.0-393939"></a>
  <a href="https://vitepress.dev"><img alt="VitePress" src="https://img.shields.io/badge/VitePress-1.6-393939?logo=vitepress&logoColor=white"></a>
  <a href="https://futurethinkingstudio.coachsteff.live/docs/"><img alt="Read the guide online" src="https://img.shields.io/badge/read-online-00BFFF"></a>
</p>

> **An example for educational purposes.** This is the real user guide of Future Thinking Studio, published so others
> can learn from it. Copy it freely and make it your own under its licence; please do not contribute to it. No issues
> or pull requests, see [CONTRIBUTING.md](CONTRIBUTING.md).

The user guide and installation guide for [Future Thinking Studio](https://github.com/CoachSteff/future-thinking-studio),
a web app for learning systems thinking and scenario thinking. You collect the driving forces around your question, build a causal loop diagram, with stocks and
flows where something piles up, simulate it, find the feedback loops and system archetypes that drive it, and test strategies across a
scenario matrix. A presentation mode lets a trainer build the diagram up for a group.

This guide describes **studio version 0.21.0**.

## Who this guide is for

- **Participants** in a workshop who want to look something up while they work.
- **Trainers and facilitators** who prepare a session and want to know what each step does.
- **Self-learners** who explore systems thinking on their own.
- **People who run the studio themselves**, locally or on their own web server, and developers who build an
  edition on top of it.

You need no background in system dynamics. The guide uses the standard vocabulary of systems thinking, the same
words the studio uses, and explains each one where it first appears and again in the [glossary](en/guide/glossary.md).

## Two ways to use the studio

| | Community edition | Hosted edition |
|---|---|---|
| Where | On your own computer or server | [futurethinkingstudio.coachsteff.live](https://futurethinkingstudio.coachsteff.live) |
| Install | Yes, see the [installation guide](en/installation.md) | Nothing to install |
| Account | None | Optional coachsteff.live account |
| Your models | Kept in your browser | Kept with your account (without an account: only while the tab is open) |
| Extras | | System archetypes folder for everyone; for Leverage and Leap members an assistant on every step that answers questions and makes changes when asked, and styling of exported images |

Everything in this guide works in both editions unless a page says it is for the hosted edition.

## Contents

**Installation**

- [Installation guide](en/installation.md): run the community edition, build it, host it, and build your own edition

**User guide**, in the order a workshop uses the studio:

1. [Getting started and the screen layout](en/guide/01-getting-started.md)
2. [Projects](en/guide/02-projects.md), followed by [Driving forces](en/guide/driving-forces.md): the forces from
   outside the system, on a STEEP radar
3. [Models: framing, variables, causal links and comments](en/guide/03-models.md)
4. [Simulate](en/guide/04-simulate.md), with
   [Reading a simulation](en/guide/reading-a-simulation.md): the five basic modes and the ten archetypes as the
   studio draws them, equilibrium, the disturbance test, delays and the limit marker
5. [Feedback loops and system archetypes](en/guide/05-feedback-loops.md)
6. [Scenarios](en/guide/06-scenarios.md)
7. [Wind tunnel](en/guide/07-wind-tunnel.md)
8. [Presentation](en/guide/08-presentation.md)
9. [The Share menu](en/guide/09-share.md)
10. [Settings](en/guide/10-settings.md)
11. [The assistant (hosted edition, members)](en/guide/11-assistant.md)

**The method**

- [Scenario thinking](en/guide/scenario-thinking.md): the method behind the studio, from driving forces to
  signposts, with its sources

**Reference**

- [Glossary](en/guide/glossary.md): the systems thinking terms of the studio, in English, Dutch and French
- [FAQ and troubleshooting](en/guide/faq.md)

## Languages

The studio speaks Dutch, English and French. This guide is written in English first. The English pages live in
`en/`; translations go in `nl/` and `fr/` with the same file names, and every language shares the screenshots in
`images/`. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add a translation or retake the screenshots.

## Licence

The text and screenshots of this guide are licensed under
[Creative Commons Attribution-ShareAlike 4.0 International](LICENSE.md) (CC BY-SA 4.0), like the studio's own
documentation. Credit "Steff Vanhaverbeke, Future Thinking Studio" and share adaptations under the same licence.
The glossary draws on the studio's terminology lexicon (`docs/lexicon.json`), also CC BY-SA 4.0.

The studio's source code is licensed separately, under AGPL-3.0-or-later; see its repository.
