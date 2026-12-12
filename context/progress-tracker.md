# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- In progress — Unit 02: Persistent Topbar HUD & Audio Engine

## Current Goal

- Verify the fixed-pixel Topbar (`h-14` / `md:h-18` + `flex-1` `<main>`) in browser, then implement Increment 2C (mobile landscape orientation gate + compact landscape Topbar for `shortSide < 768px`).

## Completed

- Project scaffolding (SvelteKit, Svelte 5, TypeScript, Tailwind CSS v4).
- Core documentation (`GEMINI.md`, `project-overview.md`, `ui-context.md`, `code-standards.md`, `ai-workflow-rules.md`).
- Route directory structure (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`).
- Unit 01 spec finalized (`context/specs/01-foundation-project.md`).
- **Unit 01 — Increment 1A:** Created `feat/unit-01-foundation` branch, installed `@fontsource/outfit` and `@fontsource/m-plus-rounded-1c`, and configured `src/routes/layout.css` with Growtopia CSS tokens (`--color-canvas`, etc.) and `100dvh` non-scrolling lock.
- **Unit 01 — Increment 1B:** Created `src/lib/stores/i18n.svelte.ts` with Svelte 5 runes (`'en'` default, `'ja'`, `toggleLang()`, `t(key)` Topbar dictionary) and verified with `npm run check`.
- **Unit 01 — Increment 1C:** Updated `src/routes/+layout.svelte` (`h-dvh flex flex-col overflow-hidden` shell) and all 6 route placeholders (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`); verified with `npm run check`, `npm run build`, and `npm run preview`.
- **Unit 01 Complete.**
- Unit 02 spec finalized (`context/specs/02-topbar-hud.md`) and audio assets added to `static/audios/`.
- **Unit 02 — Increment 2A:** Created `feat/unit-02-topbar-hud` branch and implemented `src/lib/utils/soundEngine.svelte.ts` wired to `/audios/button-click.mp3`, `/audios/exit-sound.mp3`, and `/audios/main-world-bgm-chill.mp3` using a plain `Record` SFX cache; verified with `npm run check`.
- **Unit 02 — Increment 2B:** Renamed `--color-base` to `--color-canvas` in `src/routes/layout.css`, added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`, built `src/lib/components/Topbar.svelte` with fixed pixel height (`h-14 md:h-18`) for desktop (`>= 1440px` inline nav) and tablet (`768px–1439px` hamburger popover) with fixed-width zero-shift buttons (`w-36`, `w-16`, `w-32`, `w-24`), and integrated `<Topbar />`, `flex-1 min-h-0` `<main>`, and `$effect(() => syncBgm(page.url.pathname))` into `src/routes/+layout.svelte`.

## In Progress

- **Unit 02 — Increment 2C:** Mobile landscape orientation check/gate (`shortSide < 768px`) + compact landscape Topbar styling (`56px` locked even when rotated horizontally to `844 × 390`).

## Next Up

- **Unit 03:** World Selection Lobby (`/worlds`) with `world-lobby-*.mp3` audio integration.

## Open Questions

- None.

## Architecture Decisions

- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes, and `world-lobby-*.mp3` deferred to `/worlds`).
- **Fixed-pixel Topbar & flexible stage:** Replaced initial `dvh` header experiments with fixed pixel heights (`h-14` / `56px` mobile landscape, `h-18` / `72px` tablet & desktop) paired with `flex-1 min-h-0` on `<main>` inside `h-dvh flex flex-col overflow-hidden` so HUD controls never clip on short windows and `<main>` automatically claims the exact remaining height.
- **Mobile landscape strategy (`shortSide < 768px`):** Handheld phones (`Math.min(innerWidth, innerHeight) < 768`) require horizontal (landscape) orientation like Growtopia, keeping the compact `56px` Topbar height even when rotated horizontally (`844 × 390`).
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- Ready to commit the fixed-pixel Topbar (`h-14 md:h-18`) + `flex-1` layout, verify in browser, and proceed to Increment 2C.
