# Unit 08 Specification: `/experiences` World (Career & Internship Timeline)

## 1. Purpose & Route Scope

- **Route:** `/experiences` (`src/routes/experiences/+page.svelte`)
- **Branch:** `feat/unit-08-experiences-world`
- **Role in Portfolio:** Showcases real-world industry internships, volunteer engineering roles, and production internal systems (distinct from personal builds in `/projects`).
- **UI Pattern:** Reuses the scenic static interior stage + `InfoWorldDialog.svelte` (Top **NPC Guide** speech banner + Bottom **Detail Board** with `Story | Summary` tabs).

---

## 2. Stage & Character Positioning

- **Background Asset:** `/images/experiences-bg.jpg` (or `.jpeg` — verify exact extension in `static/images/`)
- **Stage Scaling:** Identical to `/about` and `/projects`:
  - Desktop (`>= 1440px`): `100%` full-bleed stage (`min-[1440px]:h-full min-[1440px]:w-full`).
  - Tablet Landscape: `80%` width (`w-[125%] shrink-0 translate-x-[-4%]`).
  - Mobile Landscape: `65%` width (`w-[154%] shrink-0 translate-x-[-6%]`).
- **Idle Player Character:**
  - Mounted at bottom-left entrance door coordinates (`DOOR_PLAYER_X = 228`, `DOOR_PLAYER_Y = 824`, `CHAR_SCALE = 1.2`, `facing = "right"`, `animState = "idle"` — fine-tune `X/Y` visually against the `/experiences` room door).
  - No platformer physics, walking, or `TouchControls`.

---

## 3. Data Architecture (`src/lib/data/experiencesData.ts`)

All UI chrome, narrator lines, page titles, and role entries must be strictly typed and localized in both English (`en`) and N4-level Japanese (`ja`).

### 3.1 Total Pages (`totalPages = 3`)

- **Page 1:** _One More Limited_ — Full-Stack Developer Intern (`May 2026 – Aug 2026`)
- **Page 2:** _One More Restaurant_ — Full-Stack Developer Volunteer (`Jan 2026 – Apr 2026`)
- **Page 3 (`Summary` Tab):** _Experience Timeline_ — Vertical connected career timeline featuring circular company logo nodes, Role Title, Company Name, Date Range, and Key Responsibilities.

### 3.2 Experience Entries Content

#### Entry 1: One More Limited

- **Logo:** `/images/one-more-limited-logo.jpg`
- **Role:**
  - `en`: `Full-Stack Developer Intern`
  - `ja`: `フルスタック開発インターン`
- **Company:**
  - `en`: `One More Limited`
  - `ja`: `One More Limited（ワンモア株式会社）`
- **Period:**
  - `en`: `May 2026 – Aug 2026`
  - `ja`: `2026年5月 – 2026年8月`
- **Core Tech Stack (`<SkillBadge />`):**
  - `TypeScript`, `Vue 3`, `Laravel`, `WebSocket`, `REST API`
- **Summary (1–2 sentences):**
  - `en`: `Engineered real-time delivery tracking, route optimization, and POS system integrations for production beverage and retail operations.`
  - `ja`: `飲料・小売業務向けに、リアルタイム配送追跡、ルート最適化、およびPOSシステム連携機能の開発を担当しました。`
- **Responsibilities / What I Built (5 bullets):**
  1. `en`: `Drafted UI wireframes in Figma and authored Product & Technical Requirement Documents (PRD, TRD).`
     `ja`: `FigmaでUIデザインを作成し、製品要件定義書（PRD）および技術仕様書（TRD）を執筆。`
  2. `en`: `Developed a Driver Delivery Tracking PWA featuring dedicated driver accounts and a customer live-location tracking page.`
     `ja`: `ドライバー専用アカウントと顧客向けリアルタイム位置追跡ページを備えた配送追跡PWAを開発。`
  3. `en`: `Implemented real-time GPS location streaming between drivers and customers using WebSockets.`
     `ja`: `WebSocketを活用し、ドライバーと顧客間のリアルタイムGPS位置情報通信を実装。`
  4. `en`: `Integrated Google Maps UI and OSRM routing engine for delivery route visualization and optimization.`
     `ja`: `Google Maps UIとOSRMを統合し、配送ルートの可視化と経路最適化を実現。`
  5. `en`: `Built new order-sync features inside the existing POS system and connected them seamlessly with the delivery PWA.`
     `ja`: `既存POSシステムに新機能を追加し、配送追跡PWAとのデータ連携を構築。`

#### Entry 2: One More Restaurant

- **Logo:** `/images/one-more-restaurant-logo.jpg`
- **Role:**
  - `en`: `Full-Stack Developer Volunteer`
  - `ja`: `フルスタック開発ボランティア`
- **Company:**
  - `en`: `One More Restaurant`
  - `ja`: `One More Restaurant（ワンモア・レストラン）`
- **Period:**
  - `en`: `Jan 2026 – Apr 2026`
  - `ja`: `2026年1月 – 2026年4月`
- **Core Tech Stack (`<SkillBadge />`):**
  - `Vue 3`, `Laravel`, `MySQL`, `REST API`
- **Summary (1–2 sentences):**
  - `en`: `Designed and built a responsive restaurant ordering frontend with multi-tier access control, OTP verification, and automated Telegram alerts.`
  - `ja`: `多段階の権限管理（RBAC）、OTP認証、Telegramリアルタイム通知を備えたレスポンシブなレストラン注文システムを構築しました。`
- **Responsibilities / What I Built (4 bullets):**
  1. `en`: `Drafted UI mockups in Figma and implemented a responsive, mobile-friendly frontend.`
     `ja`: `FigmaでUIカンプを作成し、モバイル対応のレスポンシブなフロントエンドを実装。`
  2. `en`: `Built multi-tier authentication with Role-Based Access Control (RBAC) for varied customer and staff permission levels.`
     `ja`: `顧客やスタッフの権限レベルに応じたロールベースアクセス制御（RBAC）付き多段階認証を構築。`
  3. `en`: `Developed a Telegram bot integration to broadcast real-time order and status updates.`
     `ja`: `注文状況や最新情報をリアルタイムで通知するTelegramボットを開発・連携。`
  4. `en`: `Implemented secure One-Time Password (OTP) verification for user onboarding and account security.`
     `ja`: `ユーザー登録およびアカウント保護のためのワンタイムパスワード（OTP）認証機能を実装。`

---

## 4. UI Layout & Vertical Timeline Summary Design

### 4.1 Detail Pages (Pages 1 & 2)

- **Header Row:** Company logo badge (`h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-xl border-2 border-[#E5B567]/60 bg-white shadow-sm` with `object-cover`) positioned on the left side of the **Role Title** (`text-lg sm:text-xl font-bold text-[#F5D08A]`), **Company Name** (`text-sm sm:text-base font-semibold text-slate-200`), and **Date Pill** (`bg-[#1A2029] border border-[#E5B567]/40 text-xs text-[#E5B567]`).
- Core `<SkillBadge />` row below the role summary.
- **Responsibilities** bullet list with gold diamond markers (`◆`) styled cleanly to fit inside `InfoWorldDialog`'s fixed body height without overflow on desktop/laptop.

### 4.2 Summary Tab (Page 3 — Connected Vertical Timeline)

- Inspired by a clean vertical career timeline adapted to the Castle Timber & Stone palette:
  - **Left Track Column (`w-11 sm:w-12`):**
    - Circular company logo node (`h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border-2 border-[#E5B567] bg-white shadow-md`) rendering `/images/one-more-limited-logo.jpg` and `/images/one-more-restaurant-logo.jpg` (`h-full w-full object-cover`) directly on the left side of the Role Title.
    - Continuous vertical timeline connector line (`w-0.5 flex-1 bg-linear-to-b from-[#E5B567] via-[#E5B567]/60 to-[#E5B567]/20`) connecting the top node down through the second node.
  - **Right Content Column (`flex-1 pb-5 last:pb-0`):**
    - **Role Title** (`text-base sm:text-lg font-extrabold tracking-wide text-[#F5D08A] uppercase` — clickable via `inspectExperience(idx + 1)` using `instantTick` to jump directly to that role's detail page without replaying the typewriter animation).
    - **Company Name** (`text-sm font-semibold text-slate-100`).
    - **Date Row** (`inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300` with small calendar icon).
    - **Responsibilities Label** (`text-xs italic font-semibold text-slate-400 mt-1.5`).
    - **Compact Responsibility Bullets** (`text-xs sm:text-sm text-slate-200 space-y-1 mt-1`) summarizing the key deliverables for each role.

---

## 5. Verification Checklist

- [ ] `src/lib/data/experiencesData.ts` created with zero `any` types, `/images/one-more-limited-logo.jpg` & `/images/one-more-restaurant-logo.jpg` paths, and full `en` / `ja` parity.
- [ ] `src/routes/experiences/+page.svelte` renders `/images/experiences-bg.*` with `PlayerCharacter` aligned on the entrance door.
- [ ] Pages 1–2 display the company logo on the left of the role title, `<SkillBadge />` tags, and responsibility bullets without overflow on desktop.
- [ ] Page 3 (`Summary` tab) renders the connected vertical timeline track with circular company logo nodes on the left of the role titles, vertical connector line, company names, date badges, and responsibility bullets, and clicking a role jumps immediately via `instantTick`.
- [ ] `npm run check` and `npm run build` pass with 0 errors and 0 warnings.
