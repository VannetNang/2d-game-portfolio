git checkout -b feat/unit-06-about-world && mkdir -p context/specs && cat << 'EOF' > context/specs/06-about-world.md

# Unit 06 Specification — `/about` Scenic World & Reusable RPG Narrator Dialogue (`InfoWorldDialog.svelte`)

## 1. Overview & Incremental Roadmap

Unit 06 introduces the portfolio's interactive content worlds, starting with `/about` broken into **three testable increments** (`6A`, `6B`, `6C`), followed by `/projects`, `/experiences`, and `/contact` in Increment `6D`.

- **Branch:** `feat/unit-06-about-world`
- **Background Asset:** `static/images/about-bg.jpeg` (`16:9` single-story medieval RPG study room with door, bookshelf, fireplace, desk, and chess table along the bottom floor strip, and open stone masonry above).
- **Character State:** `PlayerCharacter` renders in **idle** mode centered on the bottom-left wooden entrance door.
- **Excluded:** No platformer physics, no keyboard/touch walking or jumping, no `TouchControls` joystick, and no clickable door navigation shortcut (users exit via `Done ✓` on the final page, Topbar navigation, or the Topbar `Exit` button).

### Incremental Delivery Slices

- **Increment 6A — `/about` Scenic Stage & Idle Door Placement:**
  - Checkout `feat/unit-06-about-world`, preload `/images/about-bg.jpeg` in `<svelte:head>`, render the bottom-anchored `16:9` stage (`100%` desktop, `80%` tablet landscape, `65%` mobile landscape matching `StartWorld.svelte`), and position `PlayerCharacter` in idle stance centered on the bottom-left wooden door.
- **Increment 6B — Reusable RPG Narrator Shell (`InfoWorldDialog.svelte`), `SkillProgressCard.svelte` & Bilingual Data (`aboutData.ts`):**
  - Build `InfoWorldDialog.svelte` (NPC Narrator header, `1 / 5` page counter pill, typewriter narration effect with click/`Enter`/`Space` instant complete, zero-shift fixed dimensions, `◀ Back` on left, `Skip` + `Next ▶` on right for pages `1–4`, `Restart ↺` + `Done ✓` on right for page `5`), `SkillProgressCard.svelte`, and typed `en` + kanji-natural N4 `ja` data in `src/lib/data/aboutData.ts`.
- **Increment 6C — `/about` Page Content Rendering & Verification:**
  - Wire all 5 pages (`Welcome`, `Profile & Languages`, `Education & Courses`, `Categorized Tech Skills`, and `Summary`) into `InfoWorldDialog.svelte` on `/about`, verifying zero layout shift across desktop, tablet landscape, and mobile landscape.

---

## 2. Visual & Layout Architecture

### 2.1 Bottom-Anchored `16:9` Stage (`src/routes/about/+page.svelte`)

- Preloads `/images/about-bg.jpeg` in `<svelte:head>` (`<link rel="preload" as="image" href="/images/about-bg.jpeg" fetchpriority="high" />`) and renders `<img decoding="sync" fetchpriority="high" ... />` to prevent progressive paint flashes.
- Uses a bottom-aligned (`items-end`) `16:9` (`aspect-video`) container matching `StartWorld.svelte` responsive proportions:
  - **Desktop (`1440px+`):** `100%` stage width (`w-full aspect-video`).
  - **Tablet Landscape:** `80%` camera framing (`w-[125%] aspect-video` / bottom-left aligned so the left door and idle character remain clearly framed).
  - **Mobile Landscape:** `65%` camera framing (`w-[154%] aspect-video` / bottom-left aligned so the left door and idle character remain clearly framed).
- Places `PlayerCharacter` in `idle` state centered horizontally in front of the bottom-left stone-arched wooden door (`1600 × 900` logical coordinate alignment).

### 2.2 Reusable RPG Narrator Dialogue Modal (`src/lib/components/InfoWorldDialog.svelte`)

Designed once so `/about`, `/projects`, `/experiences`, and `/contact` share identical chrome, pagination, animation, and responsive geometry:

- **NPC Narrator Header:**
  - Left: Illustrated NPC guide badge/avatar + Speaker Name (`NPC Guide` / `案内人NPC`) + World/Section label (`ABOUT` / `自己紹介`).
  - Right: Universal **`1 / 5` page counter pill** (no named top tabs, keeping header width identical across all routes and languages).
- **Typewriter Narration Effect:**
  - Each page's narrator intro line types out character-by-character when entering the page or switching languages.
  - Clicking anywhere on the dialogue card (or pressing `Enter` / `Space`) immediately completes the current typewriter line without advancing the page prematurely.
- **Zero-Shift Fixed Box Geometry:**
  - Uses fixed responsive width and content-area height (`h-[...]` / `min-h-[...]` locked per breakpoint) so switching pages (`1 / 5` through `5 / 5`) or toggling `EN | 日本語` **never** stretches, shrinks, or shifts the popup container.
- **Footer Controls:**
  - **Bottom-left:** `◀ Back` (`もどる`) button (hidden or disabled on page `1 / 5`).
  - **Bottom-right (Pages `1 / 5` – `4 / 5`, grouped side-by-side):**
    - `Skip` (`スキップ`): Jumps directly to the final Summary page (`5 / 5`) with `playNext()`.
    - `Next ▶` (`次へ`): Advances to the next page (`page + 1`) with `playNext()`.
  - **Bottom-right (Final Page `5 / 5`, grouped side-by-side):**
    - `Restart ↺` (`最初へ`): Resets back to Page `1 / 5` with `playNext()`.
    - `Done ✓` (`完了`): Triggers `playExit()` and navigates back to `/worlds` (`goto(resolve('/worlds'))`).

### 2.3 Shared Skill Progress Card (`src/lib/components/SkillProgressCard.svelte`)

- Compact RPG skill badge used in **both** Page `4 / 5` (categorized Tech Stack) and Page `5 / 5` (Summary Core Stack):
  - **Top row:** Crisp inline SVG technology icon + Skill Title (e.g., `TypeScript`, `SvelteKit`, `Laravel`).
  - **Bottom row:** Full-width RPG progress bar (`h-4` / `16px`) with the percentage label (`90%`, `80%`, etc.) rendered directly **inside** the filled bar.

---

## 3. Bilingual Content Specification (`src/lib/data/aboutData.ts`)

All Japanese copy uses clear, natural N4-level phrasing with standard readable kanji while keeping English natural and professional.

### Page `1 / 5` — Welcome (`ようこそ`)

- **EN:**
  - **Narrator:** "Welcome to the About World! Step inside the developer's study room. Click **Next** to explore who I am, my education, my core tech stack, and an at-a-glance summary."
- **JA (N4):**
  - **Narrator:** 「ABOUTワールドへ ようこそ！ここは 私の 部屋です。『次へ』を 押して、私の こと、学校、使える 技術を 見てください。」

### Page `2 / 5` — Profile & Languages (`わたしについて`)

- **EN:**
  - **Narrator:** "Hello, I'm **Nang Vannet**—a **Full-Stack Web & Systems Developer** based in **Phnom Penh, Cambodia**, turning ideas into usable digital products with thoughtful UX/UI."
  - **Languages (with percentage bars):**
    - **Khmer** — `100%` (Native)
    - **English** — `80%` (Fluent)
    - **Japanese** — `50%` (JLPT N4 Level — Active Learning)
- **JA (N4):**
  - **Narrator:** 「初めまして、**ナン・ヴァンネット（Nang Vannet）**です。カンボジアの プノンペンで Webや システムを 作っています。使いやすい デザイン（UX/UI）で アイデアを 形に します。」
  - **言語（Languages）:**
    - **クメール語** — `100%`（母国語）
    - **英語** — `80%`（上手）
    - **日本語** — `50%`（N4レベル・勉強中）

### Page `3 / 5` — Education & Online Courses (`学校・勉強`)

- **EN:**
  - **Narrator:** "Here is my academic background and certified training path."
  - **Formal Education:**
    1. **American University of Phnom Penh (AUPP)** (`2023 – 2026`)
       - _Bachelor of Science in Software Development_ — Majoring in full-stack modern web and mobile development.
    2. **BELTEI International School** (`2017 – 2022`)
       - _High School Diploma_ — Completed secondary studies.
  - **Online Training Courses:**
    - **React Native Programming** — _Meta_ (`July 2025`)
    - **Google UX/UI Design Certificate** — _Google_ (`April 2025`)
    - **Frontend Programming with React** — _Meta_ (`January 2025`)
- **JA (N4):**
  - **Narrator:** 「私の 学校と オンラインコースの 勉強です。」
  - **がっこう（Education）:**
    1. **American University of Phnom Penh（AUPP）**（`2023 – 2026`）
       - _ソフトウェアかいはつ（Bachelor of Science in Software Development）_ — Webや アプリの 作り方を 勉強しました。
    2. **BELTEI International School**（`2017 – 2022`）
       - _高校 卒業_ — 高校の 勉強を 終わりました。
  - **オンラインコース（Online Courses）:**
    - **React Native Programming** — _Meta_（`2025年 7月`）
    - **Google UX/UI Design Certificate** — _Google_（`2025年 4月`）
    - **React Programming with React** — _Meta_（`2025年 1月`）

### Page `4 / 5` — Tech Skills (`使える 技術`)

Compact category filter pills (`Frontend` | `Backend` | `Database` | `Tools & AI`) inside Page `4 / 5` so each sub-view fits cleanly without overflowing popup height. Every skill uses `SkillProgressCard` (`[Icon] + [Title]` on top, `[Progress Bar with % inside]` below):

- **Frontend (`フロントエンド`)**
  - TypeScript — `90%`
  - SvelteKit — `80%`
  - React — `80%`
  - Next.js — `80%`
  - Vue 3 — `80%`
  - UX/UI Design — `80%`
  - React Native — `50%`
- **Backend (`バックエンド`)**
  - Laravel (PHP) — `80%`
  - Express.js — `80%`
  - FastAPI — `80%`
- **Database (`データベース`)**
  - PostgreSQL — `80%`
  - MySQL — `80%`
  - MongoDB — `80%`
  - Neon — `80%`
  - Supabase — `60%`
- **Tools & AI (`ツール・AI`)**
  - GitHub — `90%`
  - Vercel — `90%`
  - AI Agent — `90%`
  - Render — `80%`
  - Cloudflare — `70%`

_(Note: WebSocket, Redis, and Payment Integration are intentionally omitted from the skill bars because they are showcased directly in `/projects`.)_

### Page `5 / 5` — Summary (`まとめ`)

- **EN:**
  - **Narrator:** "Here is a quick summary of my profile, languages, and core tech stack."
  - **Identity & Education:** **Nang Vannet** — **Full-Stack Web & Systems Developer**, graduated with a **B.S. in Software Development** from the **American University of Phnom Penh (AUPP)**.
  - **Languages:** Khmer (`100%`), English (`80%`), Japanese (`50%` N4)
  - **Core Tech Stack (rendered with `SkillProgressCard` Icon + Title + Progress Bar with `%` inside):**
    - TypeScript (`90%`), SvelteKit (`80%`), React (`80%`), Next.js (`80%`), Vue 3 (`80%`), Laravel (`80%`), Express.js (`80%`), FastAPI (`80%`), PostgreSQL (`80%`), MySQL (`80%`), MongoDB (`80%`), GitHub (`90%`), Vercel (`90%`), AI Agent (`90%`)
- **JA (N4):**
  - **Narrator:** 「私の 自己紹介、言語、得意な 技術の まとめです。」
  - **プロフィール:** **ナン・ヴァンネット（Nang Vannet）** — **フルスタックWeb開発者**（**AUPPだいがく** ソフトウェア開発 卒業）。
  - **言語:** クメール語 (`100%`)・英語 (`80%`)・日本語 (`50%` N4)
  - **得意な 技術（`SkillProgressCard` アイコン＋タイトル＋パーセントバー表示）:**
    - TypeScript (`90%`), SvelteKit (`80%`), React (`80%`), Next.js (`80%`), Vue 3 (`80%`), Laravel (`80%`), Express.js (`80%`), FastAPI (`80%`), PostgreSQL (`80%`), MySQL (`80%`), MongoDB (`80%`), GitHub (`90%`), Vercel (`90%`), AI Agent (`90%`)

---

## 4. Files to Create / Modify Across Increments 6A–6C

1. **Increment 6A:** `src/routes/about/+page.svelte` — Preloaded `/images/about-bg.jpeg` bottom-anchored `16:9` scene (`100%` desktop, `80%` tablet, `65%` mobile landscape) with idle `PlayerCharacter` centered on the bottom-left wooden door.
2. **Increment 6B:**
   - `src/lib/data/aboutData.ts` — Typed bilingual data (`en` and N4 `ja`) for all 5 pages, language bars, education entries, categorized skills, and summary core skills.
   - `src/lib/components/SkillProgressCard.svelte` — Reusable `[SVG Icon] + [Title]` + `[Progress Bar with % inside]` card component.
   - `src/lib/components/InfoWorldDialog.svelte` — Reusable RPG narrator dialogue shell (`1 / N` header, `NPC Guide` / `案内人NPC` badge, typewriter effect with click/`Enter`/`Space` instant complete, zero-shift fixed dimensions, `◀ Back` on left, `Skip` + `Next ▶` on right for pages `1..N-1`, and `Restart ↺` + `Done ✓` on right for final page `N`).
3. **Increment 6C:** `src/routes/about/+page.svelte` — Mount `<InfoWorldDialog />` in the upper stage backdrop and render all 5 bilingual pages (`Welcome`, `Profile & Languages`, `Education & Courses`, `Categorized Tech Skills`, and `Summary`).

---

## 5. Verification Checklist

- [ ] `npm run check` passes with zero TypeScript or Svelte warnings/errors.
- [ ] `npm run build` succeeds cleanly.
- [ ] `/about` loads `/images/about-bg.jpeg` with zero progressive paint flash and displays `PlayerCharacter` in idle stance centered on the bottom-left wooden door across desktop (`100%`), tablet landscape (`80%`), and mobile landscape (`65%`).
- [ ] `InfoWorldDialog` floats cleanly in the upper backdrop without overlapping the ground-floor door, fireplace, desk, or chess table across desktop (`1440px+`), tablet landscape, and mobile landscape.
- [ ] Typewriter effect animates smoothly and completes immediately on click / `Enter` / `Space`; `Skip` jumps directly to Page `5 / 5`; `Restart ↺` resets to `1 / 5`; `Done ✓` exits to `/worlds`; toggling `EN | 日本語` preserves the active page (`1 / 5`–`5 / 5`) with zero popup height jump or layout break.
- [ ] Both Page `4 / 5` and Page `5 / 5` render `SkillProgressCard` with SVG icon, skill title, and percentage inside the progress bar.
      EOF
