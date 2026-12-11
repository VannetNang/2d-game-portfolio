# 2D Game Portfolio

An interactive, 2D Growtopia-inspired developer portfolio built with **SvelteKit (Svelte 5)**, **TypeScript**, and **Tailwind CSS v4**. Explore the pixel-art temple hub, climb ladders, enter doors, and browse projects and experiences through an RPG-style dialogue system.

## Features

- **2D Temple Hub (`/`):** Walk (`A`/`D` or `←`/`→`), climb ladders (`W`/`S` or `↑`/`↓`), and enter doors (`Enter`/`Space` or touch `👊`).
- **Mobile & Tablet Controls:** Responsive on-screen D-pad and interact button (`lg:hidden`).
- **RPG Dialogue System:** Fixed-height modal with typewriter text, `Skip`, seen-slide memory, and a `Story | Summary` toggle for quick recruiter scanning.
- **Bilingual Support:** Instant switching between **English (`EN`)** and **Japanese (`日本語`)**.
- **Direct Navigation:** Persistent top HUD for 1-click access to `/about`, `/projects`, `/experiences`, `/contact`, and `/worlds`.

## Tech Stack

- **Framework:** SvelteKit (Svelte 5)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Rendering & Audio:** HTML5 Canvas + Web Audio API
- **Testing:** Vitest

## Getting Started

### Prerequisites

- **Node.js:** `v22.17.0` or higher (recommended: `v26 LTS`)

### Installation

```bash
git clone https://github.com/VannetNang/2d-game-portfolio.git
cd 2d-game-portfolio
npm install
```
