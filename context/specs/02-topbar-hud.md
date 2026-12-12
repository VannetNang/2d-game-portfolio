# Unit 02: Persistent Topbar HUD & Audio Engine

## Git Branch Setup (Required First Step)

Before making any code changes, create and switch to the Unit 02 feature branch:

```bash
git checkout -b feat/unit-02-topbar-hud
```

## Goal

Build the audio engine (`soundEngine.svelte.ts`) wired to `static/audios/` and the responsive `10dvh` Topbar HUD (`Topbar.svelte`) with a static portrait identity block, layout-locked bilingual navigation, audio toggle, and `Exit` button, then integrate them into `src/routes/+layout.svelte` (`10dvh` Topbar + `90dvh` main stage).

---

## Increment 2A: Audio Engine (`soundEngine.svelte.ts`)

- **Files:** `src/lib/utils/soundEngine.svelte.ts`
- **Audio Assets (`static/audios/`):**
  - `/audios/button-click.mp3` — shared UI SFX for navigation tabs, toggles, Next, Back, and Done.
  - `/audios/exit-sound.mp3` — door/warp SFX when clicking `Exit` to leave a world.
  - `/audios/main-world-bgm-chill.mp3` — chill nostalgic loop for in-world routes (`/`, `/about`, `/projects`, `/experiences`, `/contact`).
  - _(Note: `/worlds` lobby BGM using `world-lobby-*.mp3` is deferred to the `/worlds` unit and will be added later.)_
- **Requirements:**
  1. Export reactive `$state` rune `soundEnabled` defaulting to `false` (browser-safe until user clicks `Sound ON`), plus `toggleSound()`.
  2. Export SFX helpers:
     - `playNext()`: plays `/audios/button-click.mp3` (clones audio node from `Record<string, HTMLAudioElement>` cache so rapid clicks overlap cleanly, volume ~`0.45`).
     - `playExit()`: plays `/audios/exit-sound.mp3` (volume ~`0.55`).
  3. Export BGM helpers:
     - `playBgmWorld()`: loops `/audios/main-world-bgm-chill.mp3` (`loop = true`, volume ~`0.25`) if `soundEnabled` is `true` and it isn't already playing.
     - `stopBgm()`: pauses and resets BGM when `soundEnabled` is toggled `OFF` (or when entering `/worlds` until the lobby BGM is wired in a later unit).
     - `syncBgm(pathname: string)`: calls `stopBgm()` if `pathname === '/worlds'` or `!soundEnabled`, otherwise calls `playBgmWorld()` without restarting the track between in-world routes.
  4. When `toggleSound()` turns audio **ON**, immediately unlock/start `playBgmWorld()` (if not on `/worlds`) and play `playNext()` so the user hears instant audio feedback on that first click.
  5. All audio functions must safely no-op during SSR (`typeof window === 'undefined'`), when `soundEnabled` is `false`, or if audio playback is blocked.
- **Verify:** `npm run check` passes with zero TypeScript errors.

---

## Increment 2B: Responsive Topbar HUD (`Topbar.svelte`) & i18n Role Key

- **Files:** `src/routes/layout.css`, `src/lib/stores/i18n.svelte.ts`, `src/lib/components/Topbar.svelte`
- **Requirements:**
  1. **Theme Token Update (`src/routes/layout.css`):**
     - Rename `--color-base` to `--color-canvas` (`#0d253f`) so `text-base` (`1rem`) never collides with background color utilities.
  2. **i18n Update (`src/lib/stores/i18n.svelte.ts`):**
     - Add `role` translation key: `'Software Developer'` (`en`) and `'ソフトウェア開発者'` (`ja`).
  3. **Layout & Styling (`Topbar.svelte`):**
     - Strictly `h-[10dvh] w-full shrink-0` using Tailwind v4 `@theme` tokens (`bg-surface`, `bg-canvas`, `border-border-default/30`, `text-primary`, `text-accent-primary`, `text-accent-gold`).
     - Apply `font-jp` when `lang === 'ja'` while keeping identical line-height so vertical metrics never shift.
  4. **Left (Static Identity Block — Non-Clickable, No Click Sound):**
     - Square portrait placeholder container (`aspect-square h-10 w-10 md:h-11 md:w-11 shrink-0 rounded-md border-2 border-accent-gold/70 bg-canvas flex items-center justify-center overflow-hidden`) ready for an `<img>` slot later.
     - Right padding (`pl-3`) from the portrait to a two-line text stack (`min-w-44`):
       - Top line: `Nang Vannet` (always English, bold, `text-base sm:text-lg text-primary leading-tight`).
       - Bottom line: `t('role')` (`Software Developer` / `ソフトウェア開発者`, `text-xs sm:text-sm text-accent-primary leading-tight`).
  5. **Center (Zero-Shift Navigation Links):**
     - 1-click links (`About`, `Projects`, `Experiences`, `Contact`) using `resolve()` from `$app/paths` + `t()`, calling `playNext()`, and highlighting the active route via `page.url.pathname` (`$app/state`).
     - Every nav link uses fixed minimum widths (`min-w-28 text-center text-sm lg:text-base whitespace-nowrap`) so toggling between `EN` and `日本語` never shifts or stretches sibling items.
  6. **Right (Zero-Shift Controls):**
     - `EN | 日本語` segmented toggle with fixed-width segments (`w-12 text-center text-xs sm:text-sm`) calling `toggleLang()` + `playNext()`.
     - Sound `ON / OFF` button (`min-w-26 justify-center text-xs sm:text-sm whitespace-nowrap`) using `t('soundOn')` / `t('soundOff')`, calling `toggleSound()`.
     - `Exit` button (`min-w-22 justify-center text-xs sm:text-sm whitespace-nowrap`) linking to `resolve('/worlds')` and calling `playExit()`.
  7. **Responsive:**
     - Desktop (`md:`+): Single-row horizontal layout (Left / Center / Right) fitting cleanly inside `10dvh`.
     - Mobile (`< md`): Compact header row keeping the portrait/name block and controls intact, with a clean toggleable menu popover for the 4 nav links so nothing wraps or overflows `10dvh`.
- **Verify:** `npm run check` passes with zero TypeScript errors.

---

## Increment 2C: Layout Integration & BGM Sync

- **Files:** `src/routes/+layout.svelte`
- **Requirements:**
  1. Replace the placeholder `<header>` in `src/routes/+layout.svelte` with `<Topbar />`.
  2. Update `<main>` from `h-[85dvh]` to `h-[90dvh]` (`class="relative h-[90dvh] w-full overflow-hidden"`) and replace any `bg-base` with `bg-canvas` so `10dvh` Topbar + `90dvh` main stage equals `100dvh` with zero scroll.
  3. Wire `$effect(() => { syncBgm(page.url.pathname); })` in `+layout.svelte` so `playBgmWorld()` starts when sound is turned on and pauses cleanly when exiting to `/worlds`.
- **Verify:**
  - Left identity block displays the square portrait placeholder + `Nang Vannet` / `Software Developer` statically (no link/click sound).
  - Toggling `EN | 日本語` updates labels smoothly with zero layout shift, width jump, or stretching.
  - Clicking Sound `ON` immediately plays `playNext()` and starts `playBgmWorld()`.
  - Navigation links switch routes without full-page reloads, play `playNext()`, and keep `playBgmWorld()` running seamlessly.
  - `Exit` navigates to `/worlds`, plays `exit.mp3`, and pauses `playBgmWorld()`.
  - `npm run build` passes.
