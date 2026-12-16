# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Completed — Unit 01: Foundation, Layout Shell & Routing
- Completed — Unit 02: Persistent Topbar HUD, Audio Engine & Orientation Gate
- Completed — Unit 03: World Selection Lobby (`/worlds`) & Zero-Shift HUD Polish
- Completed — Unit 04: 2D `START` Temple World Map & Calibrated Hitbox Data
- Completed — Unit 05: Player Sprite, Slope-Aware Physics Engine & Controls
- Completed — Unit 06: `/about` World RPG NPC Guide & Detail Board (`/about`)
- Completed — Unit 07: `/projects` World Showcase & Visual Summary (`/projects`)
- Completed — Unit 08: `/experiences` World Career & Internship Timeline (`/experiences`)
- Completed — Unit 09: `/contact` World Direct Social Links, PDF Resume & Cross-World Polish (`/contact`)
- Completed — Branding & Custom Favicons (`feat/favicon-branding` merged to `main`)
- Completed — Dual Production Deployment (`vannetnang.cv` on Vercel + Cloudflare Workers Mirror) & Documentation

## Current Goal

- Project complete and live in production at `https://vannetnang.cv` (with parallel mirror on Cloudflare Workers).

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
- **Unit 05 — Increment 5C:** Created `src/lib/utils/platformerPhysics.ts` (slope `yEnd` interpolation with downward slope snapping, ladder climbing through `oneway` platforms, low-gravity jump/hop, and `PORTALS` AABB overlap detection), and wired the `requestAnimationFrame` delta-time loop (`dt <= 0.05s`), keyboard + touch inputs, desktop prompt badges & clickable doorways, and `route`/`targetSpawn` portal triggers in `src/lib/components/StartWorld.svelte`; verified with `npm run check` and `npm run build`.
- **Unit 05 — Increment 5D:** Replaced the action button icon with a PlayStation-style geometric Square (`□`) in `src/lib/components/TouchControls.svelte`, added `@custom-variant portrait-gate (@media (max-width: 1439px) and (orientation: portrait));` in `src/routes/layout.css` with a full-screen `<OrientationGate />` overlay, and added tablet (`80%` / `w-[125%]`) and mobile (`~65%` / `w-[154%]`) landscape camera zoom with clamped `translate3d` horizontal & vertical follow; verified with `npm run check` and `npm run build`.
- **Unit 05 — Increment 5E (Viewport Polish, SSR Eye Toggle & Frame-0 Camera Lock):**
  - Fixed top-of-ladder re-grab flicker, upper-floor horizontal screen wrapping, and lower-floor wall bounds in `src/lib/utils/platformerPhysics.ts`.
  - Replaced desktop `[Enter]` portal text with a carved wooden RPG action plaque (`ENTER` / uppercase active portal label) above the explorer's top-right head in `src/lib/components/StartWorld.svelte`.
  - Eliminated refresh camera jumps and progressive image paint flashes in `src/lib/components/StartWorld.svelte` via frame-0 CSS alignment (`items-end` + `translate-x-[-10%]` / `translate-x-[-17.53%]`) and `<link rel="preload" as="image" href="/images/world-bg.jpeg" fetchpriority="high" />` with `decoding="sync"`.
  - Built `src/lib/components/TopbarEyeToggle.svelte` (`inline` and `floating` variants) and `src/lib/utils/topbarCookie.ts` (`voki_eye_toggle`), loaded `topbarOpen` in `src/routes/+layout.server.ts`, initialized `Topbar.svelte` via `untrack(() => initialOpen)`, and moved `portrait-gate` gating to pure CSS wrappers in `src/routes/+layout.svelte` for zero-flash SSR/SEO hydration.
  - Added `viewport-fit=cover` to `src/app.html` with `env(safe-area-inset-left/right)` padding in `Topbar.svelte` and `TopbarEyeToggle.svelte` for notched iOS devices, capped `@custom-variant mobile-landscape` at `max-width: 960px` in `src/routes/layout.css` so iPad on-screen keyboards don't trigger phone-landscape layouts, kept `text-base` (`16px`) across all breakpoints on the `/worlds` search `<input>` to prevent iOS focus auto-zoom, and converted `errorMessage` in `src/routes/worlds/+page.svelte` to `$derived` for live EN / 日本語 translation.
- **Unit 05 Complete.**
- **Unit 06 — Increment 6A:** Created `feat/unit-06-about-world` branch, mounted `/images/about-bg.jpeg` (`100%` desktop, `80%` tablet landscape, `65%` mobile landscape) on `/about`, and positioned `PlayerCharacter` in idle stance centered on the bottom-left wooden door.
- **Unit 06 — Increment 6B:** Created `src/lib/data/aboutData.ts` (typed bilingual `en` & N4 `ja` data for all 5 pages + dialog chrome labels), `src/lib/components/SkillProgressCard.svelte` (inline SVG icons + RPG percentage progress bar), and `src/lib/components/InfoWorldDialog.svelte` (reusable NPC narrator dialogue shell with `1 / N` header, typewriter effect + click/`Enter`/`Space` instant complete, zero-shift fixed geometry, `◀ Back`, `Skip` + `Next ▶`, `Restart ↺` + `Done ✓`); verified with `npm run check` and `npm run build`.
- **Unit 06 — Increment 6C (RPG NPC Guide Banner, Detail Board & Responsive Polish):**
  - Updated `src/lib/data/aboutData.ts` with 4 bilingual (`en` & N4 `ja`) story pages (`PROFILE & BACKGROUND`, `EDUCATION & PATHWAY`, `TECH ARSENAL`, `ADVENTURER SUMMARY`), `Google UX / UI Design Certificate (Coursera)` above `AUPP` and `NEXTMAKE` (`Sep 2025 – Ongoing`), and categorized skills (`Frontend`, `Backend`, `Database`, `Deployment` with separate `Cloudflare`, `Vercel`, and `Render` entries).
  - Built `src/lib/components/NpcPortrait.svelte` (talking mouth animation synced with word-by-word typing), `src/lib/components/LanguageFlagBadge.svelte` (Cambodia, UK, Japan inline SVG flags), `src/lib/components/SkillBadge.svelte` (Shields.io-style brand badges), and `src/lib/components/SkillProgressCard.svelte` (borderless proficiency cards).
  - Redesigned `src/lib/components/InfoWorldDialog.svelte` into a two-tier Castle Timber & Stone layout (top **NPC Guide** speech banner with animated skip/continue pill + bottom **Detail Board** with `data-no-advance` click isolation, unified `Story | Summary` tab routing directly to Page 4 without duplicate state, instant typing bypass on `◀ Back` or diamond page indicator clicks, and a locked 3-column footer with `◀ Back`, diamond pips, and `Next ▶` / `Restart ↺` + `Done ✓`).
  - Added sequential mobile-landscape UX (`mobileShowBoard` swaps between NPC Guide speech and full-height Detail Board with a compact header `Story | Summary` toggle, scaled-down typography/badges/controls, and horizontal safe-area insets clearing the notch and HUD eye toggle) plus tablet-landscape spacing and tab offset polish; verified with `npm run check` and `npm run build`.
- **Unit 06 Complete.**
- **Unit 07 — Increment 7A:** Finalized `context/specs/07-projects-world.md`, created `src/lib/data/projectsData.ts` with bilingual (`en` & N4 `ja`) data for all 5 personal projects (_Online Shopping System_, _POS System_, _Course Management System (CMS)_, _Khmer Festival Digital Archive_, _3D Developer Portfolio_), `<SkillBadge />` core tech stacks, `previewImage` fields, and uniform external link actions, and mounted `/images/projects-bg.jpg` with idle `PlayerCharacter` at `(228, 824)` on `src/routes/projects/+page.svelte`.
- **Unit 07 — Increment 7B:** Implemented the 6-page `/projects` dialog inside `InfoWorldDialog.svelte`:
  - Pages 1–5 use a **55% / 45% split** with left-aligned title, summary, `<SkillBadge />` tech stack, _What I Built_ bullets, and `SkillBadge`-matched action buttons (`Live Demo` / `Video Demo` + `Source Code`) paired with a top-locked right-hand preview frame.
  - Page 6 (`Projects Summary`) renders full-height borderless flush thumbnails (`01`–`05` / preview image), 1-line summaries, inline tech stacks (`React · Express.js · MongoDB`), and compact action links—fitted cleanly across 3 rows with zero scrolling on laptop/desktop while preserving natural scroll on `tablet-landscape` and `mobile-landscape`.
  - Updated `src/lib/components/InfoWorldDialog.svelte` with `instantTick` support (skipping typewriter replay when clicking a project card from Summary) and hidden OS scrollbars (`[scrollbar-width:none] [&::-webkit-scrollbar]:hidden`); verified with `npm run check` and `npm run build`.
- **Unit 07 Complete.**
- **Unit 08 — Implementation & Timeline Polish (`/experiences`):**
  - Finalized `context/specs/08-experiences-world.md` and created `src/lib/data/experiencesData.ts` with bilingual (`en` & N4 `ja`) entries for _One More Limited_ (`Developer, Application Development (Intern)`, `May 2026 – Aug 2026`, covering _OMR Smart Order & Delivery_ live GPS tracking PWA, WebSockets, Google Maps & OSRM routing, and POS integration) and _One More Restaurant_ (`Full-Stack Developer Volunteer`, `Jan 2026 – Apr 2026`, covering _OMR Web App_ QR-powered Telegram Mini App with auto account creation, RBAC, Telegram bot, and OTP verification).
  - Mounted `/images/experiences-bg.jpeg` with idle `PlayerCharacter` at `(228, 824)` on `src/routes/experiences/+page.svelte`.
  - Built Pages 1–2 role detail boards with borderless circular company logos (`/images/one-more-limited-logo.jpg`, `/images/one-more-restaurant-logo.jpg`), borderless sky-blue calendar dates, `<SkillBadge />` tech stacks, and responsibility bullets.
  - Built Page 3 (`Summary` tab) as a connected vertical career timeline featuring enlarged circular company logo nodes (`+4px`), vertical connector lines, non-uppercase role titles, stacked calendar dates directly below each title, responsibility bullet lists, and `instantTick` jump navigation; verified with `npm run check` and `npm run build`.
- **Unit 08 Complete.**
- **Unit 09 — Implementation & Cross-World Polish (`/contact` & Final UI Refinements):**
  - Created `feat/unit-09-contact-world`, finalized `context/specs/09-contact-world.md`, created `src/lib/data/contactData.ts`, and implemented `src/routes/contact/+page.svelte` mounted on `/images/contact-bg.jpeg` with `totalPages = 1`, bilingual availability status (borderless/no pill background), 4 borderless direct social icons (`Telegram`, `GitHub`, `Email`, `LinkedIn`), and a full-width PDF resume download button (`static/resume/developer-resume.pdf`).
  - Updated `src/lib/components/InfoWorldDialog.svelte` to conditionally hide `Restart ↺` when `totalPages <= 1`.
  - Added project preview screenshots in `static/thumbnails/`, wired `previewImage` paths in `src/lib/data/projectsData.ts`, and standardized `/projects` detail and summary preview frames to `aspect-video` with `object-cover object-top`.
  - Updated `src/routes/experiences/+page.svelte` and `src/lib/data/experiencesData.ts` so Pages 1–3 display the company name as the primary gold heading, right-aligned period with calendar icon, and role subtitle directly beneath, with concise deliverable-focused summaries.
  - Added the `Home` (`/`) route (`home: 'Home'` / `'ホーム'`) to `src/lib/stores/i18n.svelte.ts` and `src/lib/components/Topbar.svelte`, compacted desktop link widths (`w-30`, `gap-2`) to fit all 5 items cleanly, and updated the `mobile-landscape` popover to `grid-cols-3` (`3 + 2` two-row layout).
  - Updated `src/routes/about/+page.svelte` Summary view to place the `Languages` flag row directly beneath `Deployment` with fixed `whitespace-nowrap` label columns (`w-48 sm:w-52`) so Japanese labels fit on one line without vertical scroll, and updated dark-themed `SkillBadge.svelte` colors (`React`, `Next.js`, `GitHub`, `Vercel`) for crisp contrast against the dark board; merged `feat/unit-09-contact-world` into `main` after verifying with `npm run check` and `npm run build`.
- **Unit 09 Complete.**
- **Branding & Custom Favicons (`feat/favicon-branding`):**
  - Created `feat/favicon-branding` off `main`, implemented `static/favicon.svg` (`VoKi` ligature badge in `Topbar.svelte`) and `static/favicon-web.svg` (`VK` monogram linked in `src/app.html`), and merged `feat/favicon-branding` into `main`.
- **Branding Complete.**
- **Dual Production Deployment & Documentation (`vannetnang.cv` + Cloudflare Workers):**
  - Installed `@sveltejs/adapter-vercel` alongside `@sveltejs/adapter-cloudflare` and configured `vite.config.ts` to switch automatically via `process.env.VERCEL ? vercelAdapter() : cloudflareAdapter()`, enabling zero-conflict parallel deployments from `main`.
  - Connected `vannetnang.cv` directly to Vercel (`Production` environment) and configured apex `A` (`76.76.21.21`) and `CNAME` DNS records in Ola.cv (replacing registrar redirects while preserving the live Cloudflare Workers deployment at `https://2d-game-portfolio.nangvannet59.workers.dev`).
  - Updated `README.md`, project overview/architecture documentation, and GitHub repository metadata (`https://vannetnang.cv` + live demo links).
- **Deployment & Launch Complete.**

## In Progress

- None.

## Next Up

- Optional post-launch SEO verification (`vannetnang.cv` property verification & indexing request in Google Search Console).

## Open Questions

- None.

## Architecture Decisions

- **Environment-aware dual-adapter builds (`vite.config.ts`):** Uses `process.env.VERCEL ? vercelAdapter() : cloudflareAdapter()` so Vercel builds (`VERCEL=1`) serve `https://vannetnang.cv` natively without a `public/` static fallback error, while Cloudflare Workers builds (`VERCEL` unset) continue deploying the parallel `*.workers.dev` grading mirror from the exact same `main` branch.
- **Split geometric VoKi brand marks (`favicon.svg` vs `favicon-web.svg`):** Uses a full-bleed bold `"VK"` monogram (`static/favicon-web.svg`) in `src/app.html` for crisp `16×16` browser tab legibility, paired with the gold-bordered connected `"VoKi"` ligature emblem (`static/favicon.svg`) at `44×44` (`32×32` on `mobile-landscape`) in `Topbar.svelte`.
- **Cookie-only SSR state (`voki_lang`, `voki_sfx`, `voki_eye_toggle`):** Language, sound, and mobile/tablet Topbar visibility preferences persist exclusively via HTTP cookies parsed in `hooks.server.ts` / `+layout.server.ts` and hydrated via `initLang`, `initSound`, and `untrack(() => initialOpen)` with zero `localStorage` duplication, full SEO crawlability, and zero Frame-1 flicker.
- **Pure CSS responsive & orientation gating (`mobile-landscape`, `tablet-landscape`, `portrait-gate`):** Defined `@custom-variant portrait-gate (@media (max-width: 1439px) and (orientation: portrait));` and capped `mobile-landscape` at `max-width: 960px` in `src/routes/layout.css` so portrait locks, tablet/mobile scaling, and iPad virtual keyboard focus render synchronously on Frame 1 with zero hydration flash or layout jumps.
- **Edge-to-edge iOS safe-area handling (`viewport-fit=cover`):** Enabled `viewport-fit=cover` in `src/app.html` paired with `env(safe-area-inset-left/right)` padding in `Topbar.svelte` and `TopbarEyeToggle.svelte`, and enforced `text-base` (`16px`) on text inputs to prevent iOS Safari focus pinch-zoom.
- **Fixed-width right Topbar container (`min-[1440px]:w-114 justify-end`):** Keeps center navigation tabs (`Home`, `About`, `Projects`, `Experiences`, `Contact` at `w-30 gap-2`) pinned in the exact same position across all routes while allowing `EN | 日本語` and `Sound` controls to slide flush right when `Exit` is hidden in `/worlds`, with a `grid-cols-3` popover on `mobile-landscape`.
- **Normalized `1600 × 900` world coordinate grid & frame-0 camera alignment:** `StartWorld.svelte` preloads `/images/world-bg.jpeg` in `<svelte:head>`, aligns initial frame-0 viewport offsets via CSS (`items-end` + `translate-x-[-10%]` / `translate-x-[-17.53%]`) before handing off to `translate3d` camera tracking, and maps `PLATFORMS` (with optional `yEnd` slopes), `LADDERS`, and `PORTALS` (`route` or intra-map `targetSpawn`) via percentage CSS.
- **Static scenic interior worlds (`/about`, `/projects`, `/experiences`, `/contact`):** Content worlds reuse the `16:9` bottom-anchored stage (`items-end`, `100%` desktop, `80%` tablet landscape, `65%` mobile landscape) with an idle `PlayerCharacter` centered on the bottom-left entrance door—no platformer physics, walking, or touch joystick—and render `InfoWorldDialog.svelte` (top **NPC Guide** speech banner with `NpcPortrait` + word-by-word typing, bottom **Detail Board** protected by `data-no-advance`, unified `Story | Summary` tab jumping straight to the final page, `instantTick` immediate jump support, diamond page indicators, hidden OS scrollbars, conditional `Restart ↺` hiding when `totalPages <= 1`, and sequential single-card toggling on `mobile-landscape` to prevent vertical clipping).
- **Personal projects vs. experiences separation:** `/projects` showcases personal builds exclusively with `aspect-video` `object-cover object-top` preview thumbnails and uniform 2-button links (`Live Demo` / `Video Demo` + `Source Code`); internal internship and work systems live in `/experiences` using a company-first header hierarchy and connected vertical career timeline.
- **Skills & Languages in `/about`:** Kept categorized skills (`Frontend`, `Backend`, `Database`, `Deployment`) and `Languages` inside `/about` using shared `SkillProgressCard.svelte`, high-contrast `SkillBadge.svelte`, and `LanguageFlagBadge.svelte` components aligned in a uniform 5-row summary grid.
- **`/contact` scope:** Dedicated to direct borderless social icon links (`Telegram`, `GitHub`, `Email`, `LinkedIn`) and a full-width PDF resume download button (`resume/developer-resume.pdf`).
- **Data format:** Using TypeScript (`aboutData.ts`, `projectsData.ts`, `experiencesData.ts`, `contactData.ts`) instead of JSON for compile-time type safety on bilingual content (`en` and N4 `ja`).
- **Audio architecture:** Using `.mp3` assets in `static/audios/` (`button-click.mp3` shared across UI interactions, `exit-sound.mp3` for leaving a world, `main-world-bgm-chill.mp3` for in-world routes with a 500ms entry delay from `/worlds`, and `world-lobby-chill.mp3` for `/worlds`).
- **Theme token naming:** `--color-canvas` (`bg-canvas`) is used for the `#0D253F` background so Tailwind's `text-base` font-size utility can be used without CSS property collisions.

## Session Notes

- All 9 units (`Unit 01`–`Unit 09`), custom `VoKi` / `VK` branding, dual Vercel + Cloudflare Workers adapter setup, `vannetnang.cv` DNS configuration, and repository documentation are complete and deployed to production.
