# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- In progress — Unit 02: Persistent Topbar HUD & Audio Engine

## Current Goal

- Implement Increment 2C (replace `<header>` placeholder in `src/routes/+layout.svelte` with `<Topbar />` and sync `playBgmWorld()` across routes).

## Completed

- Project scaffolding (SvelteKit, Svelte 5, TypeScript, Tailwind CSS v4).
- Core documentation (`GEMINI.md`, `project-overview.md`, `ui-context.md`, `code-standards.md`, `ai-workflow-rules.md`).
- Route directory structure (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`).
- Unit 01 spec finalized (`context/specs/01-foundation-project.md`).
- **Unit 01 — Increment 1A:** Created `feat/unit-01-foundation` branch, installed `@fontsource/outfit` and `@fontsource/m-plus-rounded-1c`, and configured `src/routes/layout.css` with Growtopia CSS tokens and `100dvh` non-scrolling lock.
- **Unit 01 — Increment 1B:** Created `src/lib/stores/i18n.svelte.ts` with Svelte 5 runes (`'en'` default, `'ja'`, `toggleLang()`, `t(key)` Topbar dictionary) and verified with `npm run check`.
- **Unit 01 — Increment 1C:** Updated `src/routes/+layout.svelte` (`15dvh` header placeholder + `85dvh` `<main>` inside `100dvh` `overflow-hidden` shell) and all 6 route placeholders (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`); verified with `npm run check`, `npm run build`, and `npm run preview`.
- **Unit 01 Complete.**
- Unit 02 spec finalized (`context/specs/02-topbar-hud.md`) and audio assets added to `static/audios/`.
- **Unit 02 — Increment 2A:** Created `feat/unit-02-topbar-hud` branch and implemented `src/lib/utils/soundEngine.svelte.ts` wired to `/audios/button-click.mp3`, `/audios/exit-sound.mp3`, and `/audios/main-world-bgm-chill.mp3`; verified with `npm run check`.
- **Unit 02 — Increment 2B:** Added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts` and built `src/lib/components/Topbar.svelte` with Svelte 5 runes, Tailwind v4 `@theme` tokens, static portrait identity block, zero-shift nav/controls, and mobile menu popover; verified with `npm run check`.
- **Unit 02 — Increment 2B:** Renamed `--color-base` to `--color-canvas` in `src/routes/layout.css` to avoid colliding with Tailwind's `text-base` utility, added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`, and built `src/lib/components/Topbar.svelte` (`h-[10dvh]`) with Svelte 5 runes, `$app/paths` `resolve()`, bumped typography, static portrait identity block, widened zero-shift nav/controls (`min-w-44`, `min-w-28`, `min-w-26`, `min-w-22`), and mobile menu popover; verified with `npm run check`.

## In Progress

- **Unit 02 — Increment 2C:** Replace `<header>` placeholder in `src/routes/+layout.svelte` with `<Topbar />` and sync `playBgmWorld()` across routes.

## Next Up

- **Unit 03:** World Selection Lobby (`/worlds`) with `world-lobby-*.mp3` audio integration.

## Open Questions

- None.

## Architecture Decisions

- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes, and `world-lobby-*.mp3` deferred to `/worlds`).
- **Topbar identity & layout lock:** `10dvh` Topbar above `90dvh` `<main>` inside a locked `100dvh` viewport; left profile block is static (non-clickable, no click sound) with a square portrait placeholder and fixed-width containers across nav/controls so toggling `EN | 日本語` causes zero layout shift.
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- Increment 2A and 2B complete; ready to implement Increment 2C in `src/routes/+layout.svelte`.
