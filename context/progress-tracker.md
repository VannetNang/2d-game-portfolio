# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- Ready for — Unit 02: Persistent Topbar HUD & Web Audio SFX

## Current Goal

- Await confirmation to begin Unit 02 (`Topbar.svelte` & `soundEngine.ts`).

## Completed

- Project scaffolding (SvelteKit, Svelte 5, TypeScript, Tailwind CSS v4).
- Core documentation (`GEMINI.md`, `project-overview.md`, `ui-context.md`, `code-standards.md`, `ai-workflow-rules.md`).
- Route directory structure (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`).
- Unit 01 spec finalized (`context/specs/01-foundation-project.md`).
- **Unit 01 — Increment 1A:** Created `feat/unit-01-foundation` branch, installed `@fontsource/outfit` and `@fontsource/m-plus-rounded-1c`, and configured `src/routes/layout.css` with Growtopia CSS tokens and `100dvh` non-scrolling lock.
- **Unit 01 — Increment 1B:** Created `src/lib/stores/i18n.svelte.ts` with Svelte 5 runes (`'en'` default, `'ja'`, `toggleLang()`, `t(key)` Topbar dictionary) and verified with `npm run check`.
- **Unit 01 — Increment 1C:** Updated `src/routes/+layout.svelte` (`15dvh` header placeholder + `85dvh` `<main>` inside `100dvh` `overflow-hidden` shell) and all 6 route placeholders (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`); verified with `npm run check`, `npm run build`, and `npm run preview`.
- **Unit 01 Complete.**

## In Progress

- None.

## Next Up

- **Unit 02:** Persistent Topbar HUD (`Topbar.svelte`) & Web Audio SFX (`soundEngine.ts`).

## Open Questions

- None.

## Architecture Decisions

- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Deferred scope:** `gameState.svelte.ts`, `WarpOverlay.svelte`, and full `Topbar.svelte` UI are deferred to Unit 02+ to keep Unit 01 small and verifiable.

## Session Notes

- Ready to run `git checkout -b feat/unit-01-foundation` and `npm install @fontsource/outfit @fontsource/m-plus-rounded-1c`.
