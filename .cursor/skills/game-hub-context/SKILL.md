---
name: game-hub-context
description: >-
  Maintains Game Hub living context in docs/CONTEXT.md and enforces
  update-context-then-approve-before-code. Use when changing features, design,
  games list, deploy, architecture, or when the user mentions project context,
  rules, roadmap, phase, or cyber punch vibe.
---

# Game Hub Context Workflow

## When this applies

Any non-trivial change to product, UI/vibe, games, deploy, or structure.

## Steps

1. **Read** [docs/CONTEXT.md](../../../docs/CONTEXT.md)
2. **Edit CONTEXT first** — add/change only the sections the request affects (Phase, Games, Design, Structure, etc.)
3. **Stop and ask** — summarize CONTEXT diff; wait for explicit user approval (“ok”, “đồng ý”, “implement”, …)
4. **Implement** code to match the approved CONTEXT
5. If implementation drifts, update CONTEXT again in the same PR/change set

## Do not

- Jump straight to coding feature/design work without CONTEXT + approval
- Duplicate long project history into chat; point at CONTEXT instead
- Treat global Angular rules as applying to this repo

## Trivial exception

Typos, lint, dependency bumps, and one-line bugs that do not change scope/design may skip steps 2–3.
