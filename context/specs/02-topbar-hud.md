# Unit 02: Persistent Topbar HUD & Audio Engine

## Git Branch Setup (Required First Step)

Before making any code changes, create and switch to the Unit 02 feature branch:

```bash
git checkout -b feat/unit-02-topbar-hud
```

## Goal

Build the audio engine (`soundEngine.svelte.ts`) wired to `static/audios/` and the responsive Topbar HUD (`Topbar.svelte`) with a static portrait identity block, layout-locked bilingual navigation, audio toggle, and `Exit` button, integrated into `src/routes/+layout.svelte` across desktop (`>= 1440px`), tablet (`768px–1439px`), and landscape mobile (`< 768px`).

---

## Increment 2A: Audio Engine (`soundEngine.svelte.ts`) — COMPLETED

- **Files:** `src/lib/utils/soundEngine.svelte.ts`
- **Audio Assets (`static/audios/`):**
  - `/audios/button-click.mp3` — shared UI SFX for navigation tabs, toggles, Next, Back, and Done.
  - `/audios/exit-sound.mp3` — door/warp SFX when clicking `Exit` to leave a world.
  - `/audios/main-world-bgm-chill.mp3` — chill nostalgic loop for in-world routes (`/`, `/about`, `/projects`, `/experiences`, `/contact`).
  - _(Note: `/worlds` lobby BGM using `world-lobby-*.mp3` is deferred to the `/worlds` unit and will be added later.)_
- **Requirements:**
  1. Export reactive `$state` rune `soundEnabled` defaulting to `false`, `getSoundEnabled()`, and `toggleSound()`.
  2. Export SFX helpers `playNext()` (volume ~`0.45`) and `playExit()` (volume ~`0.55`) using a plain `Record<string, HTMLAudioElement>` cache and node cloning so rapid clicks overlap cleanly.
  3. Export `playBgmWorld()`, `stopBgm()`, and `syncBgm(pathname: string)` so `/audios/main-world-bgm-chill.mp3` loops cleanly across in-world routes without restarting and pauses on `/worlds` or mute.
  4. Turning audio **ON** immediately plays `playNext()` and starts `playBgmWorld()`.
  5. All audio functions safely no-op during SSR (`typeof window === 'undefined'`).
- **Verify:** `npm run check` passes with zero errors.

---

## Increment 2B: Desktop & Tablet Topbar HUD (`Topbar.svelte`) + Layout BGM Sync — COMPLETED

- **Files:** `src/routes/layout.css`, `src/lib/stores/i18n.svelte.ts`, `src/lib/components/Topbar.svelte`, `src/routes/+layout.svelte`
- **Requirements:**
  1. **Theme & i18n:**
     - Rename `--color-base` to `--color-canvas` (`#0d253f`) in `src/routes/layout.css`.
     - Add `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`.
  2. **Left (Static Identity Block — Non-Clickable, No Click Sound):**
     - Square portrait placeholder (`aspect-square h-10 w-10 md:h-11 md:w-11 rounded-md border-2 border-accent-gold/70 bg-canvas`) + `pl-3.5` two-line stack (`Nang Vannet` on top in English + `t('role')` below).
  3. **Center & Right (Zero-Shift Fixed-Width Controls):**
     - Desktop (`>= 1440px`): Inline 1-click links (`About`, `Projects`, `Experiences`, `Contact`) using `resolve()` + `t()`, fixed width `w-36 px-4 text-base` so `EN` and `日本語` keep identical dimensions.
     - Tablet (`768px–1439px`): Compact right-aligned hamburger dropdown (`min-[1440px]:hidden`, `sm:w-64`).
     - Right controls: Spacious fixed-width `EN | 日本語` segmented toggle (`w-14 sm:w-16`, `gap-1 p-1`), Sound `ON / OFF` (`w-28 sm:w-32`), and `Exit` (`w-22 sm:w-24`).
  4. **Layout Integration (`src/routes/+layout.svelte`):**
     - Replace placeholder `<header>` with `<Topbar />` (`h-[10dvh]`), set `<main>` to `h-[90dvh]` inside `bg-canvas` `100dvh` `overflow-hidden` shell, and wire `$effect(() => { syncBgm(page.url.pathname); })`.
- **Verify:** `npm run check` and `npm run build` pass with zero errors.

---

## Increment 2C: Mobile Landscape Gate & Fixed-Pixel Compact Topbar (`< 768px`)

- **Files:** `src/lib/components/OrientationGate.svelte` (or device check utility), `src/lib/components/Topbar.svelte`, `src/routes/+layout.svelte`, `src/lib/stores/i18n.svelte.ts`
- **Requirements:**
  1. **Mobile Landscape Orientation Check (`< 768px`):**
     - Detect handheld mobile viewports (`max-width: 767px` / pointer coarse or screen width `< 768px`) in portrait orientation (`height > width`).
     - When a mobile user is in portrait orientation, display a clean Growtopia-styled full-screen overlay prompting them to rotate their phone horizontally to landscape mode (`Rotate your device to landscape` / `画面を横向きにしてください`), automatically dismissing as soon as the device rotates to landscape (`width > height`).
     - Desktop and tablet screens (`>= 768px`) bypass this overlay completely.
  2. **Fixed-Pixel Topbar Height on Mobile Landscape (`< 768px`):**
     - Because landscape mobile viewports are short (`~360px–430px` tall), `10dvh` (`~36px`) is too short for the Topbar.
     - On mobile (`< 768px`), lock `Topbar.svelte` to a fixed pixel height (`h-14` / `56px`) and switch to `md:h-[10dvh]` on tablet/desktop (`>= 768px`).
     - Update `<main>` in `src/routes/+layout.svelte` to `flex-1` (`class="relative min-h-0 flex-1 w-full overflow-hidden"`) so `<main>` automatically takes the exact remaining height (`100dvh - 56px` on mobile, `90dvh` on `>= 768px`) with zero overflow or scroll.
  3. **Compact Mobile Landscape Topbar Spacing (`320px–767px`):**
     - Scale down Topbar horizontal padding, portrait badge (`h-8 w-8`), and control button widths (`w-12` lang pills, `w-22` sound button, `w-16` exit button, `h-8 w-8` hamburger button) below `md:` (`768px`) so all elements fit cleanly in one horizontal row from `480px` to `767px` landscape without overflow.
- **Verify:**
  - Rotating a simulated phone (`375×812` / `390×844` / `320×568`) to portrait shows the bilingual rotate-device overlay; rotating to landscape (`812×375` / `844×390` / `568×320`) immediately reveals the `56px` Topbar + remaining-height `<main>` with zero clipping or horizontal scroll.
  - Tablet (`768px–1439px`) and desktop (`>= 1440px`) retain `10dvh` Topbar + `90dvh` `<main>` untouched.
  - `npm run check` and `npm run build` pass with zero errors.
