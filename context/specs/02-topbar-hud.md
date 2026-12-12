# Unit 02: Persistent Topbar HUD & Audio Engine

## Git Branch Setup (Required First Step)

Before making any code changes, create and switch to the Unit 02 feature branch:

```bash
git checkout -b feat/unit-02-topbar-hud
```

## Goal

Build the audio engine (`soundEngine.svelte.ts`) wired to `static/audios/` and the fixed-height responsive Topbar HUD (`Topbar.svelte`) with a static portrait identity block, layout-locked bilingual navigation, audio toggle, and `Exit` button, integrated into `src/routes/+layout.svelte` (`h-14` / `md:h-18` Topbar + `flex-1` main stage) alongside a mobile landscape orientation gate (`< 768px`).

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

## Increment 2B: Fixed-Height Desktop & Tablet Topbar HUD (`Topbar.svelte`) + Layout BGM Sync — COMPLETED

- **Files:** `src/routes/layout.css`, `src/lib/stores/i18n.svelte.ts`, `src/lib/components/Topbar.svelte`, `src/routes/+layout.svelte`
- **Requirements:**
  1. **Theme & i18n:**
     - Rename `--color-base` to `--color-canvas` (`#0d253f`) in `src/routes/layout.css`.
     - Add `role` key (`'Software Developer'` / `'ソフトウェア開発者'`) to `src/lib/stores/i18n.svelte.ts`.
  2. **Fixed Pixel Topbar + `flex-1` Main Stage:**
     - Lock Topbar height in pixels (`h-14` / `56px` base, `md:h-18` / `72px` tablet & desktop) so HUD elements never clip on short viewports.
     - Set `<main>` in `src/routes/+layout.svelte` to `class="relative min-h-0 w-full flex-1 overflow-hidden"` inside `h-dvh flex flex-col overflow-hidden` so `<main>` automatically claims 100% of the remaining screen height.
  3. **Left (Static Identity Block — Non-Clickable, No Click Sound):**
     - Square portrait placeholder (`aspect-square h-10 w-10 md:h-11 md:w-11 rounded-md border-2 border-accent-gold/70 bg-canvas`) + `pl-3.5` two-line stack (`Nang Vannet` on top in English + `t('role')` below).
  4. **Center & Right (Zero-Shift Fixed-Width Controls):**
     - Desktop (`>= 1440px`): Inline 1-click links (`About`, `Projects`, `Experiences`, `Contact`) using `resolve()` + `t()`, fixed width `w-36 px-4 text-base` so `EN` and `日本語` keep identical dimensions.
     - Tablet (`768px–1439px`): Compact right-aligned hamburger dropdown (`min-[1440px]:hidden`, `sm:w-64`).
     - Right controls: Spacious fixed-width `EN | 日本語` segmented toggle (`w-14 sm:w-16`, `gap-1 p-1`), Sound `ON / OFF` (`w-28 sm:w-32`), and `Exit` (`w-22 sm:w-24`).
  5. **Layout BGM Sync (`src/routes/+layout.svelte`):**
     - Wire `$effect(() => { syncBgm(page.url.pathname); })`.
- **Verify:** `npm run check` and `npm run build` pass with zero errors.

---

## Increment 2C: Mobile Landscape Orientation Gate & Compact Landscape Topbar (`shortSide < 768px`)

- **Files:** `src/lib/components/OrientationGate.svelte`, `src/lib/components/Topbar.svelte`, `src/routes/+layout.svelte`, `src/lib/stores/i18n.svelte.ts`
- **Requirements:**
  1. **Strict Portrait Content Block & OS-Specific Rotation Guide (`OrientationGate.svelte` + `+layout.svelte`):**
     - Detect handheld phones via short-side viewport measurement (`Math.min(innerWidth, innerHeight) < 768`) rather than `innerWidth` alone, so rotated landscape phones (`844 × 390`) stay classified as mobile rather than tablet.
     - In `src/routes/+layout.svelte`, when `isPortraitPhone` (`shortSide < 768 && innerHeight > innerWidth`) is `true`, **block rendering of `<Topbar />` and `<main>` completely** and render `<OrientationGate />` exclusively until the user rotates to landscape (`width > height`).
     - Detect the visitor's mobile OS (`iOS` vs. `Android` / generic mobile via `navigator.userAgent` and `navigator.maxTouchPoints`) and display bilingual (`EN` / `日本語` with a working language toggle) step-by-step instructions explaining how to unlock rotation and turn the phone horizontally:
       - **iOS:** Swipe down from the top-right corner to open Control Center → tap the Portrait Orientation Lock icon to turn it off → rotate your phone sideways.
       - **Android:** Swipe down from the top of your screen to open Quick Settings → enable **Auto-rotate** → rotate your phone sideways.
     - Tablet and desktop screens (`shortSide >= 768`) bypass the gate completely.
  2. **Landscape Mobile Topbar (`h-14` / `56px` locked even when `innerWidth >= 768` in landscape):**
     - Keep `Topbar.svelte` at `h-14` (`56px`) whenever `shortSide < 768` (even when rotated horizontally to `844 × 390`), scaling up to `h-18` (`72px`) only when `shortSide >= 768`.
     - Compact mobile landscape sizing (`h-8 w-8` portrait, `w-11` lang pills, `w-22` sound button, `w-16` exit button, `h-8 w-8` hamburger button) so every control fits cleanly in one horizontal row from `480px` to `932px` landscape width with zero overflow.
  3. **Zero-Overflow 2×2 Mobile Landscape Navigation Popover:**
     - On mobile landscape (`shortSide < 768`), render the hamburger menu popover as a compact **2×2 grid (`grid-cols-2`)** rather than a tall 4-row vertical stack so all 4 navigation links (`About`, `Projects`, `Experiences`, `Contact`) fit cleanly inside `320px` viewport height with zero vertical clipping, zero scrolling, and no cut-off text.
- **Verify:**
  - Portrait phone (`375×812` / `390×844` / `320×568`) completely hides `<Topbar />` and `<main>`, showing only the bilingual rotate-device screen with OS-specific steps (iOS vs. Android).
  - Rotating to landscape (`812×375` / `844×390` / `568×320`) immediately mounts the `56px` Topbar + `flex-1` `<main>` cleanly; opening the hamburger menu displays all 4 navigation links in a 2×2 grid with zero clipping or scrolling even at `568×320`.
  - Tablet (`768px–1439px`) and desktop (`>= 1440px`) render the `72px` (`h-18`) Topbar + `flex-1` `<main>` untouched.
  - `npm run check` and `npm run build` pass with zero errors.
