# vannetnang.cv — 2D Sandbox Developer Portfolio

## Overview

`vannetnang.cv` is an interactive, 2D Growtopia-inspired developer portfolio built with SvelteKit (Svelte 5), TypeScript, and Tailwind CSS v4 for Nang Vannet, a Software Developer targeting software engineering roles in Japan. It solves the problem of static, forgettable developer resumes by letting recruiters and engineering managers explore a pixel-art temple hub, while still providing instant 1-click navigation, bilingual (`EN` / `日本語`) support, and a scannable summary mode so busy reviewers can evaluate projects, experience, and contact details without friction.

## Project Architecture

- `src/lib/components` — Owns reusable UI elements across the application, including the persistent fixed-height Topbar HUD (`56px` mobile landscape / `72px` tablet & desktop), mobile landscape orientation gate, mobile/tablet touch D-pad controls, the 300ms door-warp transition overlay, and the fixed-height RPG dialogue modal.
- `src/lib/worlds` — Owns the remaining-viewport (`flex-1 min-h-0`) interactive world scenes, including the 2D `START` temple canvas, the `WORLD_SELECT` lobby/search screen, and the `INFO_WORLD` blue-sky stage.
- `src/lib/data` — Owns static configuration and content datasets, including the `1600×900` world collision/door hitboxes, bilingual (`EN` / `日本語`) portfolio copy, and world directory metadata.
- `src/lib/stores` — Owns global reactive state (Svelte 5 runes) for language selection (`i18n.svelte.ts`), active warp transitions, and route navigation helpers.
- `src/lib/utils` — Owns pure logic and browser-API helpers, including no-jump platformer/ladder physics and the custom `.mp3` audio engine (`soundEngine.svelte.ts` backed by `static/audios/`).
- `src/lib/vitest-examples` — Owns unit and component test suites for verifying physics calculations, state stores, and UI behavior.
- `src/routes/about` — Owns the `/about` route, rendering the `INFO_WORLD` stage populated with background info, education, and technical skills (Frontend, Backend, Database & Deployment, and AI Usage).
- `src/routes/contact` — Owns the `/contact` route, rendering the `INFO_WORLD` stage populated with direct social link buttons (Telegram, GitHub, Email, LinkedIn) and a resume download button.
- `src/routes/experiences` — Owns the `/experiences` route, rendering the `INFO_WORLD` stage populated with work history (Vital Premium Water, One More Restaurant).
- `src/routes/projects` — Owns the `/projects` route, rendering the `INFO_WORLD` stage populated with featured engineering projects (Khmer Living Festivals Archive, Course Management REST API, Online Shopping System).
- `src/routes/worlds` — Owns the `/worlds` route (`WORLD_SELECT`), providing a searchable lobby directory to jump to any portfolio world.

## Goals

1. Deliver a smooth 60fps 2D exploration experience on desktop, tablet, and landscape mobile without requiring jumping mechanics or complex controls.
2. Allow recruiters to read full project and experience details in under 30 seconds using either the guided `Story` mode or the 1-click `Summary` view.
3. Provide complete bilingual parity between English (`EN`) and Japanese (`日本語`) across all HUD elements and dialogue slides with zero layout shift when switching languages.

## Core User Flow

1. User lands on `/` (`START` world) and sees the fixed-height persistent Topbar above the `flex-1` 2D temple canvas (mobile users in portrait `< 768px` short-side are prompted to rotate horizontally to landscape).
2. User walks left/right (`A`/`D` or mobile D-pad) and climbs ladders (`W`/`S`) to explore, or approaches one of the 5 ground-floor doors (`ABOUT`, `PROJECTS`, `EXIT`, `EXPERIENCES`, `CONTACT`).
3. User enters a door (or clicks a 1-click Topbar link), triggering a 300ms warp transition to the corresponding route (e.g., `/experiences`).
4. In `INFO_WORLD`, the fixed-height RPG modal opens in `Story` mode by default, displaying Vannet's portrait and a ~3.5s typewriter greeting.
5. User clicks `Skip` to reveal text immediately (or waits for typing to finish), then uses `← Back` and `Next →` to step through slides, or switches to the `Summary` tab to view all cards at once.
6. User clicks `Done ✓` on the final slide (or in `Summary` mode) to warp to `/worlds` (`WORLD_SELECT`), where they can search and jump to another section.

## Features

### 2D World & Controls

- **No-Jump Temple Hub:** Flat ground-floor navigation with ladder-only vertical climbing (`W`/`S`) and 5 side-by-side ground-floor doors.
- **Landscape Mobile Enforcement & Touch Controls:** Phones (`shortSide < 768px`) prompt for landscape orientation; mobile and tablet D-pad (`▲`, `▼`, `◀`, `▶`) and interact button (`👊`) are hidden on desktop (`lg:hidden`) and safeguarded against text selection and long-press menus.
- **Dev Hitbox Overlay:** Toggleable hitbox visualizer for aligning invisible `SOLID`, `ONEWAY_PLATFORM`, `LADDER`, and `DOOR` rectangles over the `1600×900` background.

### RPG Dialogue & Recruiter UX

- **Fixed-Height Modal:** Prevents vertical layout jumping regardless of text length or card content.
- **Typewriter & Seen-Slide Memory:** ~3.5s typing effect with `Next →` / `Done ✓` disabled while typing; clicking `Skip` or finishing a slide marks it as seen so `← Back` / `Next →` never replays the animation.
- **Story | Summary Toggle:** Segmented pill toggle switching between guided `Story` slides (`1 / N`) and an all-in-one `Summary` board (`1 / 1`, `Done ✓` button only).

### Global HUD & Localization

- **Persistent Fixed-Height Topbar (`56px` mobile landscape / `72px` tablet & desktop):** Houses a static square portrait + `Nang Vannet` / `Software Developer` identity block, zero-shift fixed-width 1-click route links (`>= 1440px`, hamburger dropdown `< 1440px`), `EN | 日本語` toggle, `.mp3` Audio `ON / OFF` toggle, and `Exit` button.
- **Bilingual Typography:** Automatic font pairing with `Outfit` for English and `M PLUS Rounded 1c` for Japanese, locked with fixed element widths so toggling languages causes zero layout shifting.
- **Direct Resume Access:** One-click PDF resume download (`/resume/Nang_Vannet_Resume.pdf`).

## Scope

### In Scope

- Client-side SvelteKit routing (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`) with persistent layout and 300ms warp transitions.
- 2D `<canvas>` character movement, ladder climbing, and door interaction.
- Bilingual `EN` / `日本語` portfolio content and custom `.mp3` UI SFX & world background music (`static/audios/`).

### Out of Scope

- Backend database, user authentication, or server-side persistence.
- Real-time multiplayer or networked player avatars.
- Jumping physics, combat, inventory systems, or dark-mode theme switching.

## Success Criteria

1. A visitor on desktop, tablet, or landscape mobile can walk, climb ladders, and enter any of the 5 ground-floor doors without encountering text-selection bugs or stuck states.
2. In `INFO_WORLD`, `Next →` and `Done ✓` remain disabled while typing, `Skip` reveals the full text immediately without re-typing on revisit, and `Summary` displays `1 / 1` with only the `Done ✓` button.
3. Switching between `EN` and `日本語` in the Topbar immediately updates all HUD labels, dialogue text, and summary cards with zero layout shift, without reloading the page, and without interrupting background music.
