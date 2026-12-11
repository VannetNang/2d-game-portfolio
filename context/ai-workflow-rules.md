# AI Workflow Rules

## Approach

Build `vannetnang.cv` incrementally using a strict spec-driven workflow. The files in `context/` (`01-foundation-project.md`, `ui-context.md`, `code-standards.md`, and `progress-tracker.md`) define what to build, how to style it, and what is currently complete. Always implement directly against these specs—never infer, invent, or add unrequested features (e.g., no jumping mechanics, no dark-mode toggles, no backend APIs).

## Scoping Rules

- Work on **one feature unit at a time** (Unit 01 -> Unit 02 -> Unit 03 -> Unit 04 -> Unit 05).
- Prefer small, verifiable increments over large speculative changes.
- Do not combine unrelated system boundaries in a single implementation step.

## When to Split Work

Split an implementation step if it combines:

- Canvas physics/hitbox changes (`StartWorld.svelte`, `platformerPhysics.ts`) with RPG modal UI changes (`InfoWorldDialog.svelte`).
- Multiple unrelated SvelteKit routes (e.g., building `/worlds` and `/projects` in the same step).
- Behavior or copy not yet defined in `context/specs/` or `src/lib/data/portfolioContent.ts`.

If a change cannot be verified end-to-end quickly in the browser, the scope is too broad—split it.

## Handling Missing Requirements

- Do not invent product behavior, dialogue copy, or hitbox coordinates not defined in the context files.
- If a requirement is ambiguous (e.g., exact `1600×900` door coordinates or Japanese N4 phrasing), resolve it in the relevant spec file before implementing.
- If a requirement is missing, add it as an open question in `context/progress-tracker.md` before continuing.

## Protected Files

Do not modify the following unless explicitly instructed:

- `static/images/start-world.png` and `static/images/vannet-portrait.png` (visual assets)
- `static/resume/Nang_Vannet_Resume.pdf`
- `design/*` (Figma reference PNGs)
- `svelte.config.js`, `tsconfig.json`, and `package.json` (unless adding an approved dependency)

## Keeping Docs in Sync

Update the relevant context file whenever implementation changes:

- Route structure or layout boundaries (`01-foundation-project.md`)
- Color tokens, typography, or modal dimensions (`ui-context.md`)
- Svelte 5 / TypeScript conventions (`code-standards.md`)
- Unit completion status (`progress-tracker.md`)

## Before Moving to the Next Unit

1. The current unit works end-to-end within its defined scope on both desktop and mobile viewports.
2. No rule defined in `ui-context.md` or `code-standards.md` was violated (e.g., no hardcoded hex values, no Svelte 4 syntax).
3. `context/progress-tracker.md` reflects the completed work.
4. `npm run build` and `npm run test:unit` pass with zero errors.
