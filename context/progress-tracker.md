# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- Completed — Unit 02: Persistent Topbar HUD, Audio Engine & Orientation Gate
- Completed — Unit 03: World Selection Lobby (`/worlds`)
- Ready for — Unit 04: 2D `START` Temple World & Physics

## Current Goal

- Await confirmation to begin **Unit 04** (`StartWorld.svelte`, `platformerPhysics.ts`, `startWorldMap.ts`).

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
- **Unit 02 — Increment 2B:** Renamed `--color-base` to `--color-canvas` in `src/routes/layout.css`, added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`, built `src/lib/components/Topbar.svelte` with fixed pixel height (`h-14` mobile landscape / `h-18` tablet & desktop) and fixed-width zero-shift buttons, and integrated `<Topbar />`, `flex-1 min-h-0` `<main>`, and `$effect(() => syncBgm(page.url.pathname))` into `src/routes/+layout.svelte`.
- **Unit 02 — Increment 2C & HUD Polish:** Added zero-flash SSR language & sound persistence via cookie-only `voki_lang` and `voki_sfx` (`src/hooks.server.ts`, `src/app.d.ts`, `src/routes/+layout.server.ts`, `initLang(data.lang)`, `initSound(data.soundEnabled)`), capture-phase first-gesture BGM auto-unlock (`pointerdown`, `touchstart`, `keydown`, `click` on `window` and `document`), unified Topbar right-side control heights (`h-8` / `h-10`), spacing, and font sizes (`text-sm` / `text-base`) with `<button>` Exit navigation (`goto(resolve('/worlds'))`), and polished `src/lib/components/OrientationGate.svelte` with a looping portrait-to-landscape phone SVG animation, `my-auto` vertical centering, and zero-shift bilingual iOS/Android steps; verified with `npm run check`, `npm run build`, and SSR `curl` checks.
- **Unit 02 Complete.**
- Unit 03 spec finalized (`context/specs/03-world-selection-lobby.md`) and structured into three incremental slices (`3A`, `3B`, `3C`).
- **Unit 03 — Increment 3A:** Created `feat/unit-03-world-lobby` branch, updated `src/lib/utils/soundEngine.svelte.ts` (keeping cookie-only `voki_sfx` persistence) with `/audios/world-lobby-chill.mp3`, immediate stop/switch on `/worlds`, and 500ms delayed transition back to `/audios/main-world-bgm-chill.mp3`, and hid the Exit button in `src/lib/components/Topbar.svelte` when `page.url.pathname === '/worlds'`; verified with `npm run check`.
- **Unit 03 — Increment 3B:** Created `src/lib/utils/worldMatcher.ts` (`AVAILABLE_WORLDS` and `resolveWorldInput` with exact + Levenshtein fuzzy matching) and added the 12 bilingual (`en` and `ja`) lobby localization keys to `src/lib/stores/i18n.svelte.ts`; verified with `npm run check`.
- **Unit 03 — Increment 3C:** Built `src/routes/worlds/+page.svelte` with responsive desktop/tablet/mobile-landscape layout, uppercase world search form powered by `resolveWorldInput`, inline validation error clearing on input, and tappable 5-world grid (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`); verified with `npm run check` and `npm run build`.
- **Unit 03 Complete.**

## In Progress

- None.

## Next Up

- **Unit 04:** 2D `START` Temple World & Physics (`StartWorld.svelte`, `platformerPhysics.ts`, `startWorldMap.ts`).

## Open Questions

- None.

## Architecture Decisions

- **Cookie-only SSR state (`voki_lang`, `voki_sfx`):** Both language and sound preferences persist exclusively via HTTP cookies parsed in `hooks.server.ts` and hydrated via `+layout.server.ts` (`initLang` / `initSound`) with zero `localStorage` duplication and zero Frame-1 flicker.
- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes with a 500ms entry delay from `/worlds`, and `world-lobby-chill.mp3` for `/worlds`).
- **Fixed-pixel Topbar & flexible stage:** Fixed pixel heights (`h-14` / `56px` mobile landscape, `h-18` / `72px` tablet & desktop) paired with `flex-1 min-h-0` on `<main>` inside `h-dvh flex flex-col overflow-hidden` so HUD controls never clip on short windows and `<main>` automatically claims the exact remaining height.
- **Mobile landscape strategy (`shortSide < 768px`):** Handheld phones (`Math.min(innerWidth, innerHeight) < 768`) require horizontal (landscape) orientation via `OrientationGate.svelte`, keeping the compact `56px` Topbar height when rotated horizontally.
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- Unit 02 committed; `context/specs/03-world-selection-lobby.md` is ready for Antigravity to begin Increment 3A on `feat/unit-03-world-lobby`.
