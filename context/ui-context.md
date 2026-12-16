# UI Context

## Theme

Growtopia-inspired 2D retro sandbox UI combining two complementary palettes:

- **HUD & World Lobby:** Deep navy translucent panels (`#0D253F` / `#16385C`) layered over a bright daytime pixel-art world, paired with crisp cyan borders (`#4CC9F0`), gold accents (`#FFD166`), and tactile arcade-style action buttons.
- **Interior World Dialogue Boards:** Two-tier Castle Timber & Stone RPG panels (`#3B2415` / `#7C5232` / `#8C5A32` timber frames and `#1A2029` slate stone boards) with warm parchment gold headings (`#F5D08A` / `#E5B567`) and diamond page indicators.

## Colors

Define core HUD and world tokens using Tailwind CSS v4 `@theme` in `src/routes/layout.css`.

| Role                                | CSS Variable               | Value     |
| ----------------------------------- | -------------------------- | --------- |
| Page background                     | `--color-canvas`           | `#0D253F` |
| Surface (nested cards)              | `--color-surface`          | `#16385C` |
| Primary text                        | `--color-primary`          | `#F8F9FA` |
| Muted text                          | `--color-muted`            | `#CBD5E1` |
| Primary accent (borders/info)       | `--color-accent-primary`   | `#4CC9F0` |
| Gold accent (active/speaker)        | `--color-accent-gold`      | `#FFD166` |
| Secondary action (`Skip`, `GitHub`) | `--color-action-secondary` | `#0096C7` |
| Border                              | `--color-border-default`   | `#4CC9F0` |
| Error / Danger (`Exit`)             | `--color-state-error`      | `#D90429` |
| Success / Primary (`Next`, `Done`)  | `--color-state-success`    | `#38B000` |

## Typography

| Role                          | Font                | Variable      |
| ----------------------------- | ------------------- | ------------- |
| English UI & Headers          | `Outfit`            | `--font-sans` |
| Japanese UI & Body (`日本語`)  | `M PLUS Rounded 1c` | `--font-jp`   |

## Responsive Custom Variants (`src/routes/layout.css`)

Pure-CSS `@custom-variant` rules ensure zero Frame-1 hydration flashes across breakpoints:

- **`portrait-gate`:** `@media (max-width: 1439px) and (orientation: portrait)` — Locks handheld/tablet portrait screens to `<OrientationGate />`.
- **`mobile-landscape`:** `@media (max-width: 960px) and (orientation: landscape)` — Capped at `960px` so iPad virtual keyboards do not trigger phone-landscape layouts.
- **`tablet-landscape`:** `@media (min-width: 961px) and (max-width: 1439px) and (orientation: landscape)`
- **`touch-device`:** `@media (hover: none) and (pointer: coarse)` — Enables on-screen touch controls on phones and tablets.

## Border Radius

| Context                                    | Class         |
| ------------------------------------------ | ------------- |
| Inline / small UI (buttons, pills, badges) | `rounded-lg`  |
| Cards / panels (nested summary cards)      | `rounded-xl`  |
| Modals / overlays (RPG dialog, D-pad)      | `rounded-2xl` |

## Component Library

Custom Svelte 5 + Tailwind CSS v4 components using Svelte 5 runes (`$state`, `$derived`, `$props`). Reusable components live in `src/lib/components/`:

- `Topbar.svelte` & `TopbarEyeToggle.svelte`
- `OrientationGate.svelte`
- `StartWorld.svelte`, `PlayerCharacter.svelte`, `TouchControls.svelte`
- `InfoWorldDialog.svelte`, `NpcPortrait.svelte`
- `SkillBadge.svelte`, `SkillProgressCard.svelte`, `LanguageFlagBadge.svelte`

## Layout Patterns

- **App Shell (`src/routes/+layout.svelte`):** Persistent fixed-height Topbar (`h-14` / `56px` mobile landscape, `h-18` / `72px` tablet & desktop) above a `flex-1 min-h-0` full-bleed world viewport (`<main>`) inside a locked `h-dvh overflow-hidden` shell with `viewport-fit=cover` safe-area insets.
- **Topbar (`Topbar.svelte`):**
  - **Left:** Custom gold-bordered `VoKi` SVG emblem (`/favicon.svg`) + static `Nang Vannet` / `Software Developer` identity block.
  - **Center:** Fixed-width 1-click route links (`Home`, `About`, `Projects`, `Experiences`, `Contact` inline at `w-30 gap-2` on `>= 1440px`; `grid-cols-3` popover below `1440px`).
  - **Right (`min-[1440px]:w-114 justify-end`):** `EN | 日本語` segmented toggle, Sound `ON / OFF` toggle, `Exit` button (hidden on `/worlds`), and `TopbarEyeToggle` on mobile/tablet landscape.
- **Mobile & Tablet Orientation Gate (`portrait-gate`):** Pure-CSS full-screen rotate-to-landscape prompt (`<OrientationGate />`) when a device `< 1440px` is held in portrait orientation.
- **Two-Tier RPG Dialogue (`InfoWorldDialog.svelte`):**
  - **Top Banner (`NPC Guide`):** Animated `NpcPortrait` synced with word-by-word typewriter narration and click/`Enter`/`Space` instant completion.
  - **Bottom Detail Board (`data-no-advance`):** Scrollbar-hidden interactive content board with unified `Story | Summary` tab routing straight to the final summary page, `instantTick` jump support, diamond page pips, conditional `Restart ↺` hiding when `totalPages <= 1`, and sequential single-card toggling (`mobileShowBoard`) on `mobile-landscape` to prevent vertical clipping.
- **Touch Controls (`touch-device`):** Bottom-left 3×3 directional D-pad (`▲`, `▼`, `◀`, `▶`) and bottom-right PlayStation-style geometric Square (`□`) action button, safeguarded with `select-none`, `touch-none`, and `[-webkit-touch-callout:none]`.

## Icons & Branding

- **Favicons:** Split geometric brand marks—full-bleed bold `VK` SVG (`static/favicon-web.svg`) for crisp `16×16` browser tab legibility, and gold-bordered connected `VoKi` SVG (`static/favicon.svg`) for the Topbar identity badge.
- **UI & Badge Icons:** Lightweight inline SVGs (`NpcPortrait`, `SkillBadge`, `SkillProgressCard`, `LanguageFlagBadge`, social links) and retro directional glyphs (`▲`, `▼`, `◀`, `▶`, `□`, `🔊`, `✕`, `☰`).
