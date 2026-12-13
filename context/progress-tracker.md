# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- Completed — Unit 02: Persistent Topbar HUD, Audio Engine & Orientation Gate
- Completed — Unit 03: World Selection Lobby (`/worlds`) & Zero-Shift HUD Polish
- Completed — Unit 04: 2D `START` Temple World Map & Calibrated Hitbox Data
- Completed — Unit 05: Player Sprite, Slope-Aware Physics Engine & Controls
- Ready for — Unit 06: RPG Dialogue & Portfolio Content Worlds (`/about`, `/projects`, `/experiences`, `/contact`)

## Current Goal

- Await confirmation to begin **Unit 06** (or optional mobile camera panning / landscape follow-up).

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
- **Unit 02 — Increment 2B:** Renamed `--color-base` to `--color-canvas` in `src/routes/layout.css`, added `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`, built `src/lib/components/Topbar.svelte` with fixed pixel height (`h-14` mobile landscape / `h-18` tablet & desktop) and fixed-width zero-shift buttons, and integrated `<Topbar/>`, `flex-1 min-h-0` `<main>`, and `$effect(() => syncBgm(page.url.pathname))` into `src/routes/+layout.svelte`.
- **Unit 02 — Increment 2C & HUD Polish:** Added zero-flash SSR language & sound persistence via cookie-only `voki_lang` and `voki_sfx` (`src/hooks.server.ts`, `src/app.d.ts`, `src/routes/+layout.server.ts`, `initLang(data.lang)`, `initSound(data.soundEnabled)`), capture-phase first-gesture BGM auto-unlock (`pointerdown`, `touchstart`, `keydown`, `click` on `window` and `document`), unified Topbar right-side control heights (`h-8` / `h-10`), spacing, and font sizes (`text-xs` mobile landscape / `text-base` desktop) with `<button>` Exit navigation (`goto(resolve('/worlds'))`), and polished `src/lib/components/OrientationGate.svelte` with a looping portrait-to-landscape phone SVG animation, `my-auto` vertical centering, and zero-shift bilingual iOS/Android steps; verified with `npm run check`, `npm run build`, and SSR `curl` checks.
- **Unit 02 Complete.**
- Unit 03 spec finalized (`context/specs/03-world-selection-lobby.md`) and structured into incremental slices (`3A`, `3B`, `3C`, plus post-review polish).
- **Unit 03 — Increment 3A:** Created `feat/unit-03-world-lobby` branch, updated `src/lib/utils/soundEngine.svelte.ts` (keeping cookie-only `voki_sfx` persistence) with `/audios/world-lobby-chill.mp3`, immediate stop/switch on `/worlds`, and 500ms delayed transition back to `/audios/main-world-bgm-chill.mp3`, and hid the Exit button in `src/lib/components/Topbar.svelte` when `page.url.pathname === '/worlds'`; verified with `npm run check`.
- **Unit 03 — Increment 3B:** Created `src/lib/utils/worldMatcher.ts` (`AVAILABLE_WORLDS` and `resolveWorldInput` with exact + `>= 75%` Levenshtein fuzzy matching for `query.length >= 3`) and added the 12 bilingual (`en` and `ja`) lobby localization keys to `src/lib/stores/i18n.svelte.ts`; verified with `npm run check`.
- **Unit 03 — Increment 3C & Lobby/Topbar Polish:** Built `src/routes/worlds/+page.svelte` with full-stage desktop/tablet/mobile-landscape layout, uppercase world search form with inline clear (`✕`) button, pre-reserved zero-shift validation error slot, tappable 5-world grid (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`), and pure CSS `@custom-variant mobile-landscape` scaling (`src/routes/layout.css`) eliminating SSR hydration resize flashes across both `/worlds` and `Topbar.svelte`; added fixed desktop right-container width (`min-[1440px]:w-114` with `justify-end`) in `Topbar.svelte` so center navigation tabs stay locked when `Exit` hides in `/worlds`; verified with `npm run check` and `npm run build`.
- **Unit 03 Complete.**
- **Unit 04:** Created `feat/unit-04-start-world` branch, calibrated the `1600 × 900` logical coordinate map (`PLAYER_SPAWN`, `PLATFORMS` with `yEnd` diagonal grass slope support on Floor 3, `LADDERS`, and `PORTALS` supporting both route navigation and 1st-floor `Ground Floor` `targetSpawn` teleportation) in `src/lib/data/startWorldMap.ts`, built `src/lib/components/StartWorld.svelte` (`16:9` `aspect-video` stage with `static/images/world-bg.jpeg`), verified hitbox alignment visually, removed the debug overlay UI for production readiness, and mounted `<StartWorld/>` in `src/routes/+page.svelte`; verified with `npm run check` and `npm run build`.
- **Unit 04 Complete.**
- **Unit 05 — Increment 5A:** Created `feat/unit-05-player-controls` branch, added `@custom-variant touch-device` to `src/routes/layout.css`, and built `src/lib/components/TouchControls.svelte` (3×3 directional D-pad + blue action/interact button).
- **Unit 05 — Increment 5B:** Created `src/lib/components/PlayerCharacter.svelte` (`36 × 54` layered SVG developer avatar with typed `CharacterLoadout` groups: `hair`, `head`, `shirt`, `trousers`, `shoes`, and `heldItem` MacBook carried/holstered) anchored at `PLAYER_SPAWN` (`{ x: 800, y: 840 }`).
- **Unit 05 — Increment 5C:** Created `src/lib/utils/platformerPhysics.ts` (slope `yEnd` interpolation with downward slope snapping, ladder climbing through `oneway` platforms, low-gravity jump/hop, and `PORTALS` AABB overlap detection), and wired the `requestAnimationFrame` delta-time loop (`dt <= 0.05s`), keyboard + touch inputs, desktop `[Enter]` prompt badges & clickable doorways, and `route`/`targetSpawn` portal triggers in `src/lib/components/StartWorld.svelte`; verified with `npm run check` and `npm run build`.
- **Unit 05 — Increment 5D:** Replaced the action button icon with a PlayStation-style geometric Square (`□`) in `src/lib/components/TouchControls.svelte`, added `@custom-variant portrait-gate (@media (max-width: 1439px) and (orientation: portrait));` in `src/routes/layout.css` with a full-screen `<OrientationGate />` overlay in `src/lib/components/StartWorld.svelte`, and added mobile landscape `h-full aspect-video` camera zoom & clamped `translate3d` horizontal follow (`cameraX = 0` on tablet/desktop); verified with `npm run check` and `npm run build`.
- **Unit 05 Complete.**

## In Progress

- Increment 5D — Landscape Orientation Prompt (`< 1440px`), Mobile Camera Follow & PlayStation-Style Square Action Icon 

## Next Up

- **Unit 06:** Portfolio Content Worlds (`/about`, `/projects`, `/experiences`, `/contact`) & RPG Dialogue Modal (`InfoWorldDialog.svelte`).

## Open Questions

- None.

## Architecture Decisions

- **Cookie-only SSR state (`voki_lang`, `voki_sfx`):** Both language and sound preferences persist exclusively via HTTP cookies parsed in `hooks.server.ts` and hydrated via `+layout.server.ts` (`initLang` / `initSound`) with zero `localStorage` duplication and zero Frame-1 flicker.
- **Pure CSS mobile landscape scaling (`@custom-variant mobile-landscape`):** Defined `@custom-variant mobile-landscape (@media (max-width: 767px), (max-height: 767px));` in `src/routes/layout.css` instead of JS `innerWidth`/`innerHeight` state so mobile landscape styles render synchronously on Frame 1 with zero hydration flash.
- **Fixed-width right Topbar container (`min-[1440px]:w-114 justify-end`):** Keeps center navigation tabs pinned in the exact same position across all routes while allowing `EN | 日本語` and `Sound` controls to slide flush right when `Exit` is hidden in `/worlds`.
- **Normalized `1600 × 900` world coordinate grid & slope/portal schema:** `StartWorld.svelte` renders `static/images/world-bg.jpeg` inside an `aspect-video` container and maps coordinates via percentage CSS. `PlatformBox` supports optional `yEnd` for smooth linear slope walking (Floor 3 grass hills), and `PortalBox` supports optional `label` (omitted when signs are baked into background art, shown dynamically on overlap for the 1st-floor `Ground Floor` return portal) alongside `route` or intra-map `targetSpawn`.
- **Skills in `/about`:** Kept skills (Frontend, Backend, Database & Deployment, AI Usage) inside `/about` rather than adding a 6th door or extra Topbar link.
- **`/contact` scope:** Dedicated to direct social buttons (Telegram, GitHub, Email, LinkedIn) and a PDF resume download button.
- **Data format:** Using TypeScript (`en.ts` / `ja.ts`) instead of JSON for compile-time type safety on bilingual content.
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes with a 500ms entry delay from `/worlds`, and `world-lobby-chill.mp3` for `/worlds`).
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- Unit 04 calibrated, debug overlay removed, and verified; ready to commit `feat/unit-04-start-world` and start Unit 05.
