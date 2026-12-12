# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- In progress — Unit 02: Persistent Topbar HUD & Audio Engine

## Current Goal

- Implement Increment 2C (Mobile `< 768px` landscape orientation gate + fixed-pixel compact Topbar height so horizontal mobile screens render cleanly without breaking `10dvh`).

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
- **Unit 02 — Increment 2A:** Created `feat/unit-02-topbar-hud` branch and implemented `src/lib/utils/soundEngine.svelte.ts` wired to `/audios/button-click.mp3`, `/audios/exit-sound.mp3`, and `/audios/main-world-bgm-chill.mp3` using a plain `Record` SFX cache; verified with `npm run check`.
- **Unit 02 — Increment 2B:** Renamed `--color-base` to `--color-canvas` in `src/routes/layout.css`, added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`, built `src/lib/components/Topbar.svelte` (`h-[10dvh]`) for desktop (`>= 1440px` inline nav) and tablet (`768px–1439px` hamburger popover) with fixed-width zero-shift buttons (`w-36`, `w-16`, `w-32`, `w-24`), and integrated `<Topbar />`, `h-[90dvh]` `<main>`, and `$effect(() => syncBgm(page.url.pathname))` into `src/routes/+layout.svelte`; verified with `npm run check` and `npm run build`.

## In Progress

- **Unit 02 — Increment 2C:** Mobile (`< 768px` down to `320px`) landscape orientation check/gate + fixed-pixel compact Topbar height (`h-14` / `56px` + `flex-1` `<main>`) in `Topbar.svelte` and `+layout.svelte`.

## Next Up

- **Unit 03:** World Selection Lobby (`/worlds`) with `world-lobby-*.mp3` audio integration.

## Open Questions

- None.

## Architecture Decisions

- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes, and `world-lobby-*.mp3` deferred to `/worlds`).
- **Topbar identity & layout lock:** `10dvh` Topbar above `90dvh` `<main>` on desktop/tablet (`>= 768px`, switching to hamburger popover `< 1440px`); left profile block is static (non-clickable, no click sound) with a square portrait placeholder and fixed-width containers across nav/controls so toggling `EN | 日本語` causes zero layout shift.
- **Mobile landscape strategy (`< 768px`):** Handheld phones (`320px–767px`) require horizontal (landscape) orientation like Growtopia, paired with a fixed-pixel Topbar height (`h-14` / `56px`) and `flex-1` `<main>` so short landscape screens never crush `10dvh`.
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- Increments 2A and 2B committed on `feat/unit-02-topbar-hud`; ready to design and implement Increment 2C (mobile `< 768px` landscape gate + fixed-px compact Topbar).
