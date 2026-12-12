# Unit 03: World Selection Lobby (`/worlds`), Fuzzy World Search & Lobby BGM

## 0. Git Branch Setup (Run First)

Before starting any code changes, create and switch to a dedicated feature branch for Unit 03:

```bash
git checkout -b feat/unit-03-world-lobby
```

---

## 1. Objective & Architecture Overview

Implement the Growtopia-inspired World Selection Lobby at `/worlds` across **3 small, verifiable increments** so each commit stays focused, easy to debug, and cleanly scoped:

- **Increment 3A (Audio Transitions & Topbar Rule):** Add `/audios/world-lobby-chill.mp3` support to `soundEngine.svelte.ts` with a **500ms delay** when warping out of `/worlds` into a world, and hide the **Exit** button in `Topbar.svelte` while on `/worlds`.
- **Increment 3B (Fuzzy World Matcher & i18n Dictionary):** Build the pure `worldMatcher.ts` Levenshtein similarity resolver (`>= 85%` / typo-tolerant matching) and add bilingual `en` / `ja` lobby keys to `i18n.svelte.ts`.
- **Increment 3C (`/worlds` Lobby UI & Verification):** Build `src/routes/worlds/+page.svelte` with the uppercase world search form, inline validation errors, and clickable/tappable 5-world grid (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`), then run `npm run check` and `npm run build`.

---

## 2. Incremental Execution Plan

### Increment 3A — Lobby Audio Engine & Topbar Exit Button Visibility

**Target Files:**

- `src/lib/utils/soundEngine.svelte.ts`
- `src/lib/components/Topbar.svelte`

#### A1. Audio Engine Updates (`src/lib/utils/soundEngine.svelte.ts`)

- **Track Configuration:**
  - **In-World BGM:** `/audios/main-world-bgm-chill.mp3` (`volume: 0.25`, `loop: true`)
  - **Lobby BGM:** `/audios/world-lobby-chill.mp3` (`volume: 0.25`, `loop: true`)
  - **UI Click SFX:** `/audios/button-click.mp3` (`volume: 0.45`)
  - **Exit SFX:** `/audios/exit-sound.mp3` (`volume: 0.55`)
- **Required Playback & Transition Rules:**
  1. **Single Active BGM Track & Timer Cleanup:**
     - Maintain separate `HTMLAudioElement` instances (`worldBgmAudio` and `lobbyBgmAudio`), `activePathname: string | null`, and `bgmDelayTimer: ReturnType<typeof setTimeout> | null`.
     - Always clear `bgmDelayTimer` whenever switching routes, stopping BGM, or toggling sound off.
  2. **Entering `/worlds` (`syncBgm('/worlds')`):**
     - Immediately stop `worldBgmAudio` and clear `bgmDelayTimer`.
     - If `soundEnabledState` is `true`, immediately start looping `lobbyBgmAudio` (attaching capture-phase first-interaction unlock listeners if blocked by browser autoplay policy on direct reload).
  3. **Leaving `/worlds` into Any World (`/`, `/about`, `/projects`, `/experiences`, `/contact`):**
     - Immediately stop `lobbyBgmAudio`.
     - Capture `const wasInLobby = activePathname === '/worlds';` before updating `activePathname = pathname`.
     - If `wasInLobby` is `true` and `soundEnabledState` is `true`, schedule `playBgmWorld()` after a **500ms delay** (`bgmDelayTimer = setTimeout(() => { bgmDelayTimer = null; playBgmWorld(); }, 500)`).
     - If navigating between worlds directly (e.g., `/about` → `/projects`) or loading a world directly, start/keep `worldBgmAudio` playing immediately without restarting or delaying.
  4. **`toggleSound()`:**
     - When toggled **OFF**: stop both `worldBgmAudio` and `lobbyBgmAudio`, clear `bgmDelayTimer`, and remove unlock listeners.
     - When toggled **ON**: play `playNext()`, then immediately start `lobbyBgmAudio` if on `/worlds`, or `worldBgmAudio` if on any other route.

#### A2. Topbar Visibility Rule (`src/lib/components/Topbar.svelte`)

- Derive `let isLobby = $derived(page.url.pathname === '/worlds');`.
- Wrap the **Exit** `<button>` in `{#if !isLobby} ... {/if}` so it is hidden on `/worlds`.
- Keep the left identity block (`NV | Nang Vannet`), navigation links (`About`, `Projects`, `Experiences`, `Contact`), `EN | 日本語` segmented toggle, and `Sound ON / OFF` button visible and aligned.

**Suggested Commit Message for Increment 3A:**

```bash
git commit -m "feat(audio): add lobby bgm transition and hide exit button in lobby"
```

---

### Increment 3B — Fuzzy World Matching Utility & Localization Keys

**Target Files:**

- `src/lib/utils/worldMatcher.ts` _(new file)_
- `src/lib/stores/i18n.svelte.ts`

#### B1. Fuzzy World Matching Utility (`src/lib/utils/worldMatcher.ts`)

Create a pure, well-typed utility for resolving user input against the 5 available worlds:

```ts
export type WorldId = 'HOME' | 'ABOUT' | 'PROJECTS' | 'EXPERIENCES' | 'CONTACT';
export type WorldRoute = '/' | '/about' | '/projects' | '/experiences' | '/contact';
export type WorldDescKey =
	| 'worldDescHome'
	| 'worldDescAbout'
	| 'worldDescProjects'
	| 'worldDescExperiences'
	| 'worldDescContact';

export interface WorldEntry {
	id: WorldId;
	label: WorldId;
	route: WorldRoute;
	descKey: WorldDescKey;
}

export const AVAILABLE_WORLDS: ReadonlyArray<WorldEntry> = [
	{ id: 'HOME', label: 'HOME', route: '/', descKey: 'worldDescHome' },
	{ id: 'ABOUT', label: 'ABOUT', route: '/about', descKey: 'worldDescAbout' },
	{ id: 'PROJECTS', label: 'PROJECTS', route: '/projects', descKey: 'worldDescProjects' },
	{ id: 'EXPERIENCES', label: 'EXPERIENCES', route: '/experiences', descKey: 'worldDescExperiences' },
	{ id: 'CONTACT', label: 'CONTACT', route: '/contact', descKey: 'worldDescContact' }
];
```

- **Matching Rules (`resolveWorldInput(rawInput: string): WorldEntry | null`):**
  1. Normalize `const query = rawInput.trim().toUpperCase();`. If `query.length === 0`, return `null`.
  2. **Exact Match:** If `query === world.label`, return `world` immediately.
  3. **Typo-Tolerant Fuzzy Match (`>= 85%` similarity / up to 1–2 character typos on longer world names):**
     - Compute Levenshtein edit distance `dist` between `query` and each `world.label`.
     - Compute similarity:
       $$\text{similarity} = 1 - \frac{\text{dist}}{\max(\text{query.length}, \text{world.label.length})}$$
     - Accept the highest-scoring world if `similarity >= 0.85` **or** (`world.label.length >= 8 && dist <= 2` while `similarity >= 0.80`) so minor 1–2 letter typos like `EXPERIENCE`, `EPERIENCE`, or `PROJET` resolve cleanly to `EXPERIENCES` / `PROJECTS`, while unrelated words like `HELLO` or `RANDOM` return `null`.

#### B2. Localization Keys (`src/lib/stores/i18n.svelte.ts`)

Add bilingual keys (`en` and `ja`) while keeping world labels themselves always displayed in **UPPERCASE** English (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`):

- `lobbyTitle`: `'World Selection'` / `'ワールド選択'`
- `lobbySubtitle`: `'Enter a world name below or tap any world to warp in.'` / `'ワールド名を入力するか、下のワールドをタップして移動します。'`
- `lobbyInputLabel`: `'Enter World Name'` / `'ワールド名を入力'`
- `lobbyInputPlaceholder`: `'e.g. HOME, ABOUT, PROJECTS...'` / `'例: HOME, ABOUT, PROJECTS...'`
- `lobbyEnterButton`: `'Enter World'` / `'ワールドへ入る'`
- `lobbyAvailableHeading`: `'Available Worlds'` / `'移動できるワールド'`
- `lobbyErrorInvalid`: `'World not found. Please type or tap one of the available worlds below.'` / `'ワールドが見つかりません。下のワールド名を入力するか、直接タップしてください。'`
- `worldDescHome`: `'Main spawn plaza & overview'` / `'メイン広場・スタート地点'`
- `worldDescAbout`: `'Developer profile, skills & background'` / `'プロフィール・スキル・経歴概要'`
- `worldDescProjects`: `'Featured web & mobile builds'` / `'制作したWeb・アプリ実績'`
- `worldDescExperiences`: `'Internships & engineering timeline'` / `'インターン・開発経験'`
- `worldDescContact`: `'Social links & direct message'` / `'SNS・お問い合わせ'`

**Suggested Commit Message for Increment 3B:**

```bash
git commit -m "feat(lobby): add fuzzy world matcher and lobby i18n strings"
```

---

### Increment 3C — `/worlds` Selection Lobby UI & Verification

**Target File:**

- `src/routes/worlds/+page.svelte`

#### C1. Layout & Visual Design

- **Viewport Fit:** Render inside `<main>` using `flex h-full w-full flex-col items-center overflow-y-auto px-4 py-4 sm:py-6` with a centered lobby card (`my-auto w-full max-w-2xl rounded-2xl border-2 border-border-default/60 bg-surface p-5 sm:p-7 shadow-lg`).
- **Header:** Display `t('lobbyTitle')` (`text-accent-gold font-bold`) and `t('lobbySubtitle')` (`text-muted`).
- **World Name Search Form (`<form onsubmit={...}>`):**
  - Uppercase-styled text input (`uppercase tracking-wider font-bold bg-canvas border-2`) paired with an action button (`t('lobbyEnterButton')`).
  - Users can type in lowercase or uppercase; typing clears any existing validation error immediately (`oninput`).
  - **On Match:** Play `playNext()`, clear `errorMessage`, and navigate via `goto(resolve(matchedWorld.route))`.
  - **On Mismatch / Empty:** Set `errorMessage = t('lobbyErrorInvalid')`, highlight the input with `border-state-error`, and render the error alert directly below the input (`role="alert"`) telling the user to type or tap one of the listed worlds below.
- **Available Worlds Grid (`t('lobbyAvailableHeading')`):**
  - Render all 5 worlds (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`) in **UPPERCASE** (`font-bold tracking-wider text-accent-gold`) with their localized 1-line description (`t(world.descKey)`).
  - Responsive grid: `grid-cols-2 sm:grid-cols-3` so all 5 worlds fit comfortably on mobile landscape (`568px–932px` wide, `360px–430px` tall) and desktop without horizontal overflow.
  - Clicking/tapping any world card plays `playNext()` and navigates immediately to `world.route`.

#### C2. End-to-End Verification

1. Switch to `feat/unit-03-world-lobby`.
2. From `/` (or `/about`), click **Exit** in the Topbar → plays `exit-sound.mp3`, navigates to `/worlds`, hides the **Exit** button, stops `main-world-bgm-chill.mp3`, and starts `world-lobby-chill.mp3` (when Sound is ON).
3. On `/worlds`, enter `about`, `PROJECTS`, or a minor typo like `eperience` / `experience` → plays click SFX, warps to the matching world, stops `world-lobby-chill.mp3`, and starts `main-world-bgm-chill.mp3` after **0.5s**.
4. Enter random invalid text (e.g., `castle` or `xyz`) or submit blank → stays on `/worlds` and shows the inline validation error below the input.
5. Tap any of the 5 world cards directly → warps to that world with click SFX and the 0.5s BGM transition.
6. Run `npm run check` and `npm run build` with zero errors.

**Suggested Commit Message for Increment 3C:**

```bash
git commit -m "feat(lobby): implement world selection lobby ui with search and validation"
```
