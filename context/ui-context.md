# UI Context

## Theme

Growtopia-inspired 2D retro sandbox UI. Deep navy translucent panels (`#0D253F` / `#16385C`) layered over a bright daytime pixel-art world, paired with crisp cyan borders (`#4CC9F0`), gold accents (`#FFD166`), and tactile arcade-style action buttons.

## Colors

Define all color tokens using Tailwind CSS v4 `@theme` in `src/routes/layout.css`. Components must reference these tokens rather than hardcoded hex values.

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

## Border Radius

| Context                                    | Class         |
| ------------------------------------------ | ------------- |
| Inline / small UI (buttons, pills, badges) | `rounded-lg`  |
| Cards / panels (nested summary cards)      | `rounded-xl`  |
| Modals / overlays (RPG dialog, D-pad)      | `rounded-2xl` |

## Component Library

Custom Svelte 5 + Tailwind CSS v4 components. No external UI library—reusable components live in `src/lib/components/` and use Svelte 5 runes (`$state`, `$derived`, `$props`).

## Layout Patterns

- **App Shell:** Persistent fixed-height Topbar (`h-14` / `56px` mobile landscape, `h-18` / `72px` tablet & desktop) above a `flex-1 min-h-0` full-bleed world viewport (`<main>`) inside a locked `h-dvh overflow-hidden` shell.
- **Topbar:** Left static portrait + `Nang Vannet` / `Software Developer` identity block, center fixed-width 1-click route links (`About`, `Projects`, `Experiences`, `Contact` inline at `>= 1440px`, hamburger popover `< 1440px`), right `EN | 日本語` segmented toggle, Sound ON/OFF toggle, and `Exit` button.
- **Mobile Orientation Gate (`shortSide < 768px`):** Full-screen rotate-to-landscape prompt when a handheld phone is held vertically (`innerHeight > innerWidth`).
- **RPG Dialogue Modal:** Centered, fixed-height (`h-[300px] sm:h-[320px]`) container with top-left Growtopia-style portrait, top-right `Story | Summary` segmented toggle + slide counter, and bottom action bar (`← Back`, `Skip`, `Next →` / `Done ✓`).
- **Touch Controls (`lg:hidden`):** Bottom-left 4-way D-pad (`▲`, `▼`, `◀`, `▶`) and bottom-right interact button (`👊`), safeguarded with `select-none`, `touch-none`, and `[-webkit-touch-callout:none]`.
- **Route Transitions:** 300ms full-screen `WarpOverlay` flash/fade when entering doors or clicking `Exit`.

## Icons

Lightweight inline SVGs and retro game glyphs (`▲`, `▼`, `◀`, `▶`, `👊`, `🔊`, `✕`, `☰`) matching the pixel-art aesthetic. Standardize sizes to `h-4 w-4` for inline/header icons and `h-5 w-5` for primary action buttons.
