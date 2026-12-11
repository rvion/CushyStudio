---
name: CushyStudio
years: 2023-2025
kind: app
blurb: A desktop studio for generative AI on top of ComfyUI, where every tool is a small TypeScript app with a typed form. Now archived: its ComfyUI library lives on as comfy-ts.
tags: TypeScript, Electron, React, MobX, SQLite
topics: codegen, type-safety, dsl, ai-pipeline, compiler
accent: #8f95e8
link-github: https://github.com/rvion/CushyStudio
---

CushyStudio is a desktop app for image, video and 3D generation, built on
ComfyUI as its engine. Its tools are "Cushy apps": TypeScript files that
declare a form and a run function, which the studio loads, renders as a
panel and runs against any ComfyUI host on the network. It was built from
2023 to 2025 in about 6,600 commits, with a few outside contributors, and runs
as an Electron app on Windows, macOS and Linux.

## Interesting technical things

- **Apps are compiled inside the app.** A Cushy app is bundled by esbuild in
  the running studio, with every import that is not a relative path made
  external. At load time a small resolver hands each external module the
  studio's own instance (React, MobX, three.js) from a short allow list and
  throws on anything else, so apps share one runtime and cannot pull in
  arbitrary packages.
- **Typed ComfyUI from the live schema.** The studio reads a host's node
  schema and generates TypeScript typings for every node, input and model
  name, so an app builds its ComfyUI graph with autocomplete and type errors.
  This code generator is what was later extracted into comfy-ts.
- **A prompt language with a real grammar.** Prompts are parsed by a Lezer
  grammar (weights, permutations, wildcards, LoRAs, embeddings, tags, breaks,
  comments) and edited in CodeMirror with completion, linting and
  highlighting. A compiler walks the tree, picks wildcard values from a seed
  and turns LoRA references into loader nodes in the graph.
- **A reactive SQLite layer with a generated ORM.** Drafts, runs, images and
  settings live in SQLite through better-sqlite3 and Kysely. A script reads
  the live schema and generates the typed table definitions, and each table
  keeps its loaded rows in MobX observable maps, so the UI updates when a row
  changes, with ordered migrations run at start.
- **A form kit built for generation UIs.** Apps describe their UI as a tree of
  typed fields (groups, choices, optional parts, lists, prompts, images) from
  a design system written for the app, and reusable "prefabs" (ControlNet,
  IP-Adapter, samplers, upscale passes) drop whole sections into any app.

## Status

The studio is no longer developed. Its ComfyUI typing and workflow code
continues in comfy-ts, and the repository README points there.
