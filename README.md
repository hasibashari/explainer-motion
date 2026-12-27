<div align="center">

<img src="icon.svg" width="112" alt="Bang Motion icon">

# Bang Motion

**An agent skill for building continuous-action, cartoon stage, and satellite-map explainer videos.**<br>
Built as a single `index.html` that plays like video, not like slides — focused on three explainer styles: **Continuous action**, **Cartoon stage**, and **Satellite map**.

[![Version](https://img.shields.io/badge/version-1.53.1-2f6fd6?style=flat-square)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/license-MIT-3fa34d?style=flat-square)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-1c2a4a?style=flat-square)](#install)
[![Works with](https://img.shields.io/badge/works%20with-Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Gemini%20CLI%20%C2%B7%20Cursor-7a5af5?style=flat-square)](#install)

[What you can make](#what-you-can-make) · [Style overview](#style-overview) · [Workflow](#recommended-workflow) · [Example prompts](#example-prompts) · [Install](#install) · [Repository layout](#repository-layout) · [FAQ](#faq)

</div>

---

## Why

Ask an AI agent for "an explainer video" and you usually get **slides**: one section per idea, a title, a picture, a fade between them. Bang Motion encodes what a working motion designer insists on — living stages, smooth camera moves, acting characters, and continuous motion — as **rules an agent can check in its own code**, plus starters that make the right architecture the easy path.

## What you can make

| Style                 | Output                                                                                                                     | Typical length |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------- |
| **Continuous action** | Flowing vector world, one subject that never leaves, changing viewpoints, numbers living inside the world                  | 30–90 s        |
| **Cartoon stage**     | One living stage per scene, springy full-body characters that act, camera that follows and dives into objects, no captions | 30–90 s        |
| **Satellite map**     | One satellite map the camera flies over, globe ↔ flat map, glowing regions, routes with moving cargo, pinned cards         | 30–90 s        |

Every deliverable is a single `index.html`: double-click to play, autoplay + loop, `?debug=1` for a scrub bar.

## Style overview

| Style                 | Look                                                                                                                                  | Best for                                      | Starter                                                                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Continuous action** | flowing vector world, one subject that never leaves, changing viewpoints                                                              | speed, routes, processes                      | `assets/starter-explainer.html`                                                                                                                                   |
| **Cartoon stage**     | one stage per scene, springy full-body characters with five-finger hands, overlapping action, object-carried transitions, no captions | education with characters, processes, stories | `assets/starter-explainer-panggung-lentur.html` (default with characters), `starter-explainer-panggung-raster.html`, `starter-explainer-panggung.html` (SVG/GSAP) |
| **Satellite map**     | one satellite map the camera flies over, flat map ↔ globe, glowing regions, routes with moving cargo, pinned cards                    | geography, trade, routes, exploration history | `assets/starter-explainer-peta.html`                                                                                                                              |

## Recommended workflow

```mermaid
flowchart LR
  A[Brief<br>topic, style, length,<br>ratio, voice-over] --> B[Plan & VO script]
  B --> C[Assets<br>cutouts, character parts,<br>or map data]
  C --> D[Build<br>index.html]
  D --> E[Review<br>?debug=1]
  E --> D
  E --> F[Deliver<br>HTML · VO sync]
```

1. **Brief the agent.** Name the topic, pick one of the three styles (continuous action, cartoon stage, or satellite map), duration, ratio (16:9 or 9:16), and whether you have a voice-over.
2. **Approve the plan / script.** For explainers with voice-over, the agent provides the VO script alongside the build so you can record or generate audio and re-time later.
3. **Build from the matching starter.** You get one `index.html`.
4. **Review and iterate.** Open it in a browser, scrub with `?debug=1`, and describe what feels off. Feedback lands on the same file.

> **Tip:** start each new video in a **new chat**. The skill is read when it is first invoked, and a long chat keeps earlier decisions in context.

## Example prompts

```text
Make a 60-second continuous action explainer showing how a high-speed train crosses a mountain route, 16:9. I will send a voice-over later.
```

```text
Build a cartoon stage explainer on how vaccines work, 16:9, with two characters acting out the story.
```

```text
Make a satellite map explainer tracing the historical spice trade route across the Indian Ocean, 60 seconds, 16:9.
```

## Install

Clone or copy this folder into your agent's skills directory:

| Agent                        | Where it goes                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------ |
| Claude Code                  | `~/.claude/skills/explainer-motion`                                                                    |
| Codex CLI                    | your Codex skills folder, or reference `SKILL.md` in `AGENTS.md`                                       |
| Gemini CLI · Cursor · others | copy into the project and reference `SKILL.md` from `GEMINI.md`, `.cursor/rules`, or the system prompt |
| Plain chat (no agent)        | paste `SKILL.md` + the relevant file in `references/` as instructions; attach a starter from `assets/` |

## Requirements

| To…                                        | You need                                                                          |
| ------------------------------------------ | --------------------------------------------------------------------------------- |
| **Watch** the result                       | a browser + internet (GSAP and fonts load from a CDN). Nothing else.              |
| **Cartoon characters from an image model** | an image generator with reference images and transparent background (optional)    |
| **Satellite map data**                     | NASA satellite imagery + Natural Earth borders (see `references/peta-satelit.md`) |

A deliverable never needs `npm install` to be watched.

## Repository layout

```
SKILL.md                                       rules & workflow (read by the agent)
references/
  explainer.md                                 explainer styles, camera recipes, VO re-timing
  kartun-panggung.md                           cartoon stage explainers
  kartun-lentur.md                             cartoon characters: acting, hands, camera, transitions
  peta-satelit.md                              satellite-map explainers (globe ↔ flat map, glowing regions, routes)
assets/
  starter-explainer.html                       continuous action starter (vector)
  starter-explainer-panggung.html              cartoon stage starter (SVG/GSAP)
  starter-explainer-panggung-lentur.html       cartoon stage with springy characters (default with characters)
  starter-explainer-panggung-raster.html       cartoon stage with jointed characters + shot list (inline vector default)
  starter-explainer-peta.html                  satellite map starter (WebGL)
```

## FAQ

<details>
<summary><b>Is the output a video file?</b></summary>

The deliverable is an `index.html` that plays like a video: autoplay, loop, no player chrome. Use `?debug=1` in the URL to open the scrub bar.

</details>

<details>
<summary><b>Can I use my own cartoon characters?</b></summary>

Yes. By default characters are drawn in code (`starter-explainer-panggung-lentur.html` or `starter-explainer-panggung-raster.html` with inline vector parts), so a new one takes a few lines. You can also switch `USE_RASTER = true` in `starter-explainer-panggung-raster.html` to load your own generated PNG character parts.

</details>

<details>
<summary><b>What about voice-over sync?</b></summary>

Explainers can be built first with reading timing, then re-timed once you provide a voice-over recording. The VO script is included with the deliverable.

</details>

## License

[MIT](LICENSE) © 2026 [Bang Tutorial](https://youtube.com/bangtutorial)
