# 2D Game Portfolio (`vannetnang.cv`)

An interactive, 2D Growtopia-inspired developer portfolio built with **SvelteKit (Svelte 5)**, **TypeScript**, and **Tailwind CSS v4**. Explore the pixel-art temple hub, climb ladders, enter portals, and browse projects, experiences, and contact links through an RPG-style NPC dialogue system.

## Live Demo

- **Primary Portfolio (Vercel):** [https://vannetnang.cv](https://vannetnang.cv)
- **Cloudflare Workers Mirror:** [https://2d-game-portfolio.nangvannet59.workers.dev](https://2d-game-portfolio.nangvannet59.workers.dev)

## Features

- **2D Temple Hub (`/`):** Slope-aware platformer physics with keyboard (`A`/`D` or `←`/`→` move, `W`/`S` or `↑`/`↓` climb, `Space` jump, `Enter` enter portal) and clickable doorways.
- **Touch & Orientation Support:** Responsive 3×3 directional D-pad + geometric Square (`□`) action button (`touch-device`), landscape camera tracking, iOS `viewport-fit=cover` safe-area support, and a CSS orientation gate for portrait devices.
- **World Selection Lobby (`/worlds`):** Case-insensitive world search with Levenshtein fuzzy matching and quick-jump world cards.
- **RPG NPC Dialogue & Detail Boards (`/about`, `/projects`, `/experiences`, `/contact`):** Two-tier Castle Timber & Stone interface featuring an animated talking NPC guide, typewriter narration, diamond page indicators, a `Story | Summary` toggle for instant recruiter scanning, and direct PDF resume download.
- **Bilingual SSR Support (`EN` / `日本語`):** Zero-flash server-rendered switching between **English** and **Japanese** persisted via HTTP cookies (`voki_lang`, `voki_sfx`, `voki_eye_toggle`).
- **Persistent Topbar HUD & Audio Engine:** Fixed-height HUD with `VoKi` custom branding, direct navigation (`Home`, `About`, `Projects`, `Experiences`, `Contact`), `Exit` to `/worlds`, collapsible mobile/tablet eye toggle, and route-aware BGM + UI sound effects.

## Tech Stack

- **Framework:** SvelteKit (Svelte 5 Runes)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@fontsource/outfit`, `@fontsource/m-plus-rounded-1c`)
- **Graphics & Audio:** Layered SVG / CSS Percentage Stage + HTML5 Audio Engine
- **Deployment:** Vercel (`@sveltejs/adapter-vercel`) & Cloudflare Workers (`@sveltejs/adapter-cloudflare`)

## Getting Started

### Prerequisites

- **Node.js:** `v22.17.0` or higher (recommended: `v26 LTS`)

### Installation

```bash
git clone https://github.com/VannetNang/2d-game-portfolio.git
cd 2d-game-portfolio
npm install
npm run dev
```
