# vannetnang.cv — 2D Sandbox Developer Portfolio

## Overview

`vannetnang.cv` is an interactive, 2D Growtopia-inspired developer portfolio built with SvelteKit (Svelte 5 Runes), TypeScript, and Tailwind CSS v4 for Nang Vannet, a Software Developer targeting software engineering roles in Japan. It solves the problem of static, forgettable developer resumes by letting recruiters and engineering managers explore a pixel-art temple hub, while still providing instant 1-click navigation, zero-flash bilingual (`EN` / `日本語`) SSR support, and a scannable `Summary` view so busy reviewers can evaluate projects, experience, and contact details in seconds.

## Project Architecture

- `vite.config.ts` & `src/hooks.server.ts` & `src/routes/+layout.server.ts` — Handles environment-aware adapter selection (`@sveltejs/adapter-vercel` when `process.env.VERCEL` is set, defaulting to `@sveltejs/adapter-cloudflare` for Cloudflare Workers) and server-side HTTP cookie parsing (`voki_lang`, `voki_sfx`, `voki_eye_toggle`) so language, audio, and mobile/tablet Topbar visibility hydrate synchronously on Frame 1 with zero flash and full SEO crawlability.
- `src/lib/components` — Owns reusable UI and stage elements across the application, including:
  - **HUD & Gating:** `Topbar.svelte` (fixed-height `56px` mobile landscape / `72px` tablet & desktop with custom `VoKi` emblem, `Home` + 4 world links, `EN | 日本語`, `Sound`, and `Exit`), `TopbarEyeToggle.svelte`, and `OrientationGate.svelte`.
  - **2D Temple Stage:** `StartWorld.svelte` (`1600×900` logical coordinate stage with frame-0 CSS camera alignment and `translate3d` viewport tracking), `PlayerCharacter.svelte` (`36×54` layered SVG developer avatar), and `TouchControls.svelte` (3×3 directional D-pad + geometric Square `□` action button).
  - **RPG Dialogue & Badges:** `InfoWorldDialog.svelte` (two-tier Castle Timber & Stone NPC Guide speech banner + Detail Board), `NpcPortrait.svelte` (word-synced talking animation), `SkillBadge.svelte`, `SkillProgressCard.svelte`, and `LanguageFlagBadge.svelte`.
- `src/lib/data` — Owns strongly typed bilingual (`en` and N4 `ja`) datasets (`startWorldMap.ts`, `aboutData.ts`, `projectsData.ts`, `experiencesData.ts`, `contactData.ts`).
- `src/lib/stores` — Owns global reactive state (`i18n.svelte.ts`) using Svelte 5 runes for bilingual dictionary lookups and cookie-backed language toggling.
- `src/lib/utils` — Owns pure game logic and browser helpers, including `platformerPhysics.ts` (slope `yEnd` interpolation, ladder climbing, low-gravity hop/jump, and portal AABB detection), `worldMatcher.ts` (exact + Levenshtein fuzzy matching), `soundEngine.svelte.ts` (route-aware BGM + UI SFX `.mp3` engine), and `topbarCookie.ts`.
- `src/routes/about` — Owns `/about`, rendering the scenic study room stage populated with profile bio, interests, education & pathway (`Coursera Google UX/UI`, `AUPP`, `NEXTMAKE`), categorized skill proficiency cards (`Frontend`, `Backend`, `Database`, `Deployment`), and a unified 5-row `Summary` board including `Languages`.
- `src/routes/projects` — Owns `/projects`, rendering 5 personal full-stack builds (_Online Shopping System_, _POS System_, _Course Management System (CMS)_, _Khmer Festival Digital Archive_, _3D Developer Portfolio_) with `aspect-video` preview thumbnails, `SkillBadge` tech stacks, external links (`Live Demo` / `Video Demo` + `Source Code`), and a 3-row `Projects Summary` grid.
- `src/routes/experiences` — Owns `/experiences`, rendering company-first role detail boards and a connected vertical career timeline for _One More Limited_ (`Developer, Application Development (Intern)`) and _One More Restaurant_ (`Full-Stack Developer Volunteer`).
- `src/routes/contact` — Owns `/contact`, rendering a single-page contact board with bilingual availability status, 4 direct borderless social icon links (`Telegram`, `GitHub`, `Email`, `LinkedIn`), and a full-width PDF resume download button.
- `src/routes/worlds` — Owns `/worlds` (`WORLD_SELECT`), providing an uppercase world search bar with fuzzy matching and a 5-world quick-jump directory (`HOME`, `ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`).

## Goals

1. Deliver a smooth, responsive 2D exploration experience across desktop (`100%`), tablet landscape (`80%`), and mobile landscape (`65%`) with zero layout jumps or hydration flashes.
2. Allow recruiters to inspect full project, career, and skill details in under 30 seconds using either guided `Story` pages or the 1-click `Summary` view.
3. Provide complete bilingual parity between English (`EN`) and Japanese (`日本語`) across all HUD elements, narrator lines, and detail boards with zero layout shift when switching languages.

## Core User Flow

1. User lands on `/` (`START` temple hub) and sees the fixed-height persistent Topbar above the `flex-1 min-h-0` `16:9` world stage (tablet and mobile devices in portrait orientation `< 1440px` see a pure-CSS landscape rotation prompt).
2. User moves left/right (`A`/`D` or `←`/`→`), jumps (`Space`), climbs ladders (`W`/`S` or `↑`/`↓`), or uses the on-screen touch D-pad + Square (`□`) action button to explore the 3-floor temple and enter any portal (`ABOUT`, `PROJECTS`, `EXPERIENCES`, `CONTACT`, `EXIT` to `/worlds`, or the 1st-floor `Ground Floor` shortcut)—or clicks a 1-click Topbar navigation tab directly.
3. Inside an interior world (`/about`, `/projects`, `/experiences`, `/contact`), `InfoWorldDialog` displays the top **NPC Guide** speech banner (with animated `NpcPortrait` and word-by-word typewriter narration) above the bottom **Detail Board**.
4. User clicks anywhere on the stage or presses `Enter` / `Space` / `Skip` to finish typing immediately, navigates pages via `◀ Back`, `Next ▶`, or diamond page indicators, or clicks the `Story | Summary` tab to jump straight to the scannable overview.
5. User clicks `Done ✓` (or `Exit` in the Topbar) to jump to `/worlds` (`WORLD_SELECT`), where they can search by world name or tap any world card.

## Features

### 2D World & Controls

- **Slope-Aware Temple Hub:** `1600×900` logical coordinate map supporting solid ground, one-way platforms, diagonal grass slopes (`yEnd`), climbable ladders, intra-map floor teleportation, and clickable doorways with carved wooden RPG prompt plaques.
- **Responsive Landscape Camera & Touch HUD:** Pure-CSS `@custom-variant` breakpoints (`mobile-landscape` capped at `960px`, `tablet-landscape`, `portrait-gate`, and `touch-device`), `viewport-fit=cover` iOS safe-area insets, clamped `translate3d` camera follow, and touch D-pad + Square (`□`) interact button.

### RPG Dialogue & Recruiter UX

- **Two-Tier Castle Timber & Stone Dialog:** Separates the top NPC narrator speech box from the interactive bottom Detail Board (`data-no-advance`), with hidden OS scrollbars and sequential card toggling on `mobile-landscape` so content never clips vertically.
- **Story | Summary Toggle & Instant Jump:** Allows instant switching between step-by-step `Story` pages and the final `Summary` page (`instantTick` skips typewriter replay when jumping back from Summary cards).

### Global HUD, Branding & Localization

- **Persistent Fixed-Height Topbar (`56px` mobile landscape / `72px` tablet & desktop):** Features custom split `VoKi` (`static/favicon.svg`) and browser tab `VK` (`static/favicon-web.svg`) geometric branding, fixed-width route links (`Home`, `About`, `Projects`, `Experiences`, `Contact` on desktop; `grid-cols-3` popover on mobile landscape), `EN | 日本語` toggle, `.mp3` Audio `ON / OFF` toggle, `Exit` button, and collapsible mobile/tablet eye toggle.
- **Bilingual SSR Typography:** Automatic pairing of `Outfit` (English) and `M PLUS Rounded 1c` (Japanese) persisted via HTTP cookies (`voki_lang`, `voki_sfx`, `voki_eye_toggle`) for zero-flash hydration.
- **Direct Resume Access:** One-click PDF resume download (`static/resume/developer-resume.pdf`).

## Scope

### In Scope

- SvelteKit routing (`/`, `/worlds`, `/about`, `/projects`, `/experiences`, `/contact`) built from a single repository with dynamic adapter switching: `@sveltejs/adapter-vercel` for primary production hosting (`vannetnang.cv`) and `@sveltejs/adapter-cloudflare` for Cloudflare Workers (`*.workers.dev`).
- Layered SVG / CSS percentage 2D stage with slope-aware platformer physics, ladder climbing, and portal navigation.
- Bilingual `EN` / `日本語` portfolio content, cookie-only SSR preferences, and route-aware `.mp3` BGM & UI sound effects (`static/audios/`).

### Out of Scope

- Backend database, user authentication, or server-side user accounts.
- Real-time multiplayer or networked player avatars.
- Combat, inventory systems, or dark-mode theme switching.

## Success Criteria

1. A visitor on desktop, tablet, or landscape mobile can walk, jump, climb ladders, and enter any portal without stuck states, text-selection bugs, or Frame-1 layout jumps.
2. In `InfoWorldDialog`, clicking/tapping or pressing `Skip` reveals narrator text immediately, `Story | Summary` jumps directly to the overview without duplicate state, and `mobile-landscape` users can toggle cleanly between NPC speech and the Detail Board.
3. Switching between `EN` and `日本語` in the Topbar immediately updates all HUD labels, narrator dialogue, and detail cards with zero layout shift, persists across reloads via SSR cookies, and leaves background music uninterrupted.
