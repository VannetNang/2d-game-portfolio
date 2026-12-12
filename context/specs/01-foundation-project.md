# Unit 01: Foundation, Layout Shell & Routing

## Git Branch Setup (Required First Step)

Before making any code changes, create and switch to the Unit 01 feature branch:

```bash
git checkout -b feat/unit-01-foundation
```

## Goal

Set up self-hosted bilingual fonts, Tailwind v4 `@theme` color tokens, strict `100dvh` non-scrolling layout, the `i18n` Svelte 5 store, and verify the layout shell and all SvelteKit routes.

---

## Increment 1A: Fonts & CSS Tokens (`src/routes/layout.css`)

- **Command (Download Fonts):**

```bash
npm install @fontsource/outfit @fontsource/m-plus-rounded-1c
```

- **Files:** `src/routes/layout.css`
- **Requirements:**
  1. Import the downloaded fonts (`@fontsource/outfit/400.css`, `600.css`, `700.css` and `@fontsource/m-plus-rounded-1c/400.css`, `700.css`) below `@import 'tailwindcss';`.
  2. Define all Growtopia design tokens inside `@theme` (using `--color-canvas` instead of `--color-base` so `text-base` font sizing never collides with background utilities):
     - `--color-canvas: #0D253F`
     - `--color-surface: #16385C`
     - `--color-primary: #F8F9FA`
     - `--color-muted: #CBD5E1`
     - `--color-accent-primary: #4CC9F0`
     - `--color-accent-gold: #FFD166`
     - `--color-action-secondary: #0096C7`
     - `--color-border-default: #4CC9F0`
     - `--color-state-error: #D90429`
     - `--color-state-success: #38B000`
     - `--font-sans: 'Outfit', sans-serif`
     - `--font-jp: 'M PLUS Rounded 1c', sans-serif`
  3. Lock `html, body` to `height: 100dvh; overflow: hidden;` with `background-color: var(--color-canvas);` so the app never exceeds 100% viewport height and users cannot scroll vertically.
- **Verify:** `npm run dev` loads with `#0D253F` background, loaded fonts, no vertical scrollbar, and zero console errors.

---

## Increment 1B: i18n Store (Svelte 5 Runes)

- **Files:** `src/lib/stores/i18n.svelte.ts`
- **Requirements:**
  1. `lang` (`'en' | 'ja'`, locked to `'en'` as default).
  2. `toggleLang()` helper.
  3. `t(key)` helper + Topbar dictionary (`About`, `Projects`, `Experiences`, `Contact`, `Exit`, `Sound ON/OFF`).
- **Verify:** `npm run check` passes with zero TypeScript errors.

---

## Increment 1C: Layout Shell & Routes

- **Files:**
  - `src/routes/+layout.svelte`
  - Existing routes (`+page.svelte`, `worlds/+page.svelte`, `about/+page.svelte`, `projects/+page.svelte`, `experiences/+page.svelte`, `contact/+page.svelte`)
- **Requirements:**
  1. `+layout.svelte`: Wraps the app in a `bg-canvas flex h-dvh w-full flex-col overflow-hidden text-primary` container with:
     - A fixed-height `<header>` slot (`h-14 md:h-18 w-full shrink-0`, replaced by `Topbar.svelte` in Unit 02).
     - `<main class="relative min-h-0 w-full flex-1 overflow-hidden">` for route content.
  2. Existing route files: Populate with simple centered placeholder labels confirming each active path.
- **Verify:**
  - Total height stays locked at `100dvh` (fixed Topbar + `flex-1` `<main>`) with no vertical scroll.
  - Visiting `/`, `/worlds`, `/about`, `/projects`, `/experiences`, and `/contact` renders each placeholder cleanly.
  - `npm run build` passes.
