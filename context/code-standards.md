# Code Standards

## General

- Keep modules small, focused, and single-purpose.
- Fix root causes rather than layering workarounds.
- Separate pure game/physics logic (`src/lib/utils/`) from Svelte UI components (`src/lib/components/`, `src/lib/worlds/`).
- Never duplicate portfolio copy or hitbox coordinates across components—import them from `src/lib/data/`.

## TypeScript

- Strict mode is required throughout the project (`tsconfig.json`).
- Avoid `any`—use explicit interfaces, union types (e.g., `'en' | 'ja'`, `'story' | 'summary'`), and narrowly scoped types.
- Explicitly type component props using Svelte 5 `$props<Props>()` interfaces.
- Keep pure utility functions (physics, collision detection, i18n helpers) free of DOM/browser globals where possible so they remain unit-testable in Vitest.

## SvelteKit & Svelte 5

- Use Svelte 5 Runes (`$state`, `$derived`, `$effect`, `$props`)—do not use legacy Svelte 4 `export let`, `$:`, or `createEventDispatcher`.
- Use `.svelte.ts` modules in `src/lib/stores/` or `src/lib/utils/` for global reactive state (`lang`, `isWarping`, `soundEnabled`).
- Keep `+page.svelte` route files thin; delegate scene rendering to `src/lib/worlds/` components.
- Use SvelteKit client-side `goto()` (wrapped in `warpTo(path)`) and `$app/paths` `resolve()` for all internal navigation so `+layout.svelte` (Topbar and Audio Engine) stays mounted.
- Clean up `requestAnimationFrame` loops, `setInterval` timers, and `window` event listeners inside `onDestroy` or `$effect` cleanup returns.

## Styling

- Use Tailwind CSS v4 `@theme` tokens defined in `src/routes/layout.css` (`--color-canvas`, `--color-surface`, `--color-accent-primary`, etc.)—no hardcoded hex values in components.
- Follow the border radius scale defined in `ui-context.md` (`rounded-lg`, `rounded-xl`, `rounded-2xl`).
- Enforce `select-none`, `touch-none`, and `[-webkit-touch-callout:none]` on all mobile/tablet touch controls (`TouchControls.svelte`) to prevent hold-to-select and context menus.
- Set `ctx.imageSmoothingEnabled = false` on `<canvas>` contexts to preserve crisp pixel-art rendering.

## API Routes

- This is a client-only portfolio application—do not introduce backend API routes, server-side database queries, or authentication endpoints.
- External links (GitHub, Live Demo, Swagger Docs, Resume PDF) must open safely (`target="_blank" rel="noopener noreferrer"` for external URLs).

## Data and Storage

- Structured content (`EN` / `日本語` dialogue slides, summary cards, world directory metadata) belongs in `src/lib/data/`.
- `1600×900` world collision, ladder, and door hitboxes belong in `src/lib/data/startWorldMap.ts`.
- Static binary assets (`start-world.png`, `vannet-portrait.png`, `Nang_Vannet_Resume.pdf`, `audios/*.mp3`) belong in `static/`.
- Do not introduce external databases or backend storage.

## File Organization

- `src/lib/components/` — Reusable UI components (`Topbar.svelte`, `OrientationGate.svelte`, `TouchControls.svelte`, `WarpOverlay.svelte`, `InfoWorldDialog.svelte`).
- `src/lib/worlds/` — Remaining-viewport (`flex-1 min-h-0`) world scenes (`StartWorld.svelte`, `WorldSelect.svelte`, `InfoWorld.svelte`).
- `src/lib/data/` — Static datasets, bilingual copy, hitbox maps, and world metadata.
- `src/lib/stores/` — Global Svelte 5 `.svelte.ts` rune stores (`gameState.svelte.ts`, `i18n.svelte.ts`).
- `src/lib/utils/` — Pure TypeScript logic and browser-API helpers (`platformerPhysics.ts`, `soundEngine.svelte.ts`).
- `src/lib/vitest-examples/` — Vitest unit and component tests.
- `src/routes/` — SvelteKit file-based routes (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`).
