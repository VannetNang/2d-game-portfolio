# Unit 07 Spec: `/projects` World (Personal Projects Showcase)

## Overview

- **Route:** `/projects`
- **Branch:** `feat/unit-07-projects-world`
- **Stage Background:** `/images/projects-bg.jpg` (`100%` desktop, `80%` tablet landscape, `65%` mobile landscape)
- **Player Spawn:** Idle `PlayerCharacter` at bottom-left entrance door (`x: 228, y: 824`)
- **Dialog Shell:** Reuses `InfoWorldDialog.svelte` (`totalPages = 6`, `showModeToggle = true`)
  - **Pages 1–5 (Story Mode):** Individual personal projects with 1-sentence overview, `<SkillBadge />` core tech stack, "What I Built" bullets, and 2 uniform action buttons.
  - **Page 6 (`Summary` Tab & Final Diamond Dot):** Compact 2-column directory of all 5 projects (`Title` + `<SkillBadge />` row + 2 uniform action buttons).

---

## Button Layout & Demo Login Strategy

- **Uniform 2-Button Layout Across All 5 Projects:**
  - **Online Shopping System, POS System, Khmer Festival Archive, 3D Portfolio:** `Live Demo` (emerald) + `Source Code` (dark slate).
  - **Course Management System:** `Video Demo` (YouTube red) + `Source Code` (dark slate), showcasing the backend API, Swagger docs, and payment flow via walkthrough video.
- **Demo Login UX (Handled Inside Deployed Apps):**
  - **Online Shopping System:** Links directly to the Storefront (`liveUrl`), which includes a navigation button to the separate Admin Panel domain; the Admin Panel pre-fills demo admin credentials so visitors can click **Submit** immediately.
  - **POS & Inventory System:** Displays two clickable credential helpers (Admin & Staff) above the single-domain login form so visitors can test both roles easily.

---

## Featured Personal Projects

### 1. Online Shopping System

- **Description:** An e-commerce platform with separate storefront and admin management domains.
- **Tech Stack (`<SkillBadge />`):** `React`, `Express.js`, `MongoDB`
- **What I Built:**
  - Built an admin dashboard to track store products and orders
  - Connected Stripe to process online payments
  - Separating customer and admin login accounts
  - Built RESTful APIs
- **Links (Fill in later — 2 Buttons):**
  - Live Demo URL (`liveUrl`): `https://online-shopping-eta-nine.vercel.app/`
  - Source Code URL (`repoUrl`): `https://github.com/VannetNang/online-shopping.git`

---

### 2. POS System

- **Description:** A single-domain retail checkout and inventory system built for fast counter operations.
- **Tech Stack (`<SkillBadge />`):** `Laravel`, `React`, `TypeScript`, `MySQL`
- **What I Built:**
  - Hosted both admin and staff portals on a single domain
  - Setup a static admin account and normal staff login accounts
  - Integrated Bakong KHQR payment method
  - Built sales tracking, stock updates, and receipt records
- **Links (Fill in later — 2 Buttons):**
  - Live Demo URL (`liveUrl`): `https://online-shopping-eta-nine.vercel.app/`
  - Source Code URL (`repoUrl`): `https://github.com/VannetNang/pos-system.git`

---

### 3. Course Management System (CMS)

- **Description:** A platform for managing online courses, video lessons, and student enrollments.
- **Tech Stack (`<SkillBadge />`):** `Express.js`, `TypeScript`, `PostgreSQL`
- **What I Built:**
  - Built a RESTful Express with TypeScript
  - Used JWT auth and Zod validation
  - Implemented Redis caching
  - Integrated Bakong KHQR payment method
  - Used R2 and Cloudinary storage
- **Links (Fill in later — 2 Buttons):**
  - YouTube Video Demo URL (`youtubeUrl`): `https://youtu.be/6AT3ktaC1zk?si=_CgBXt1z21jYOkpM`
  - Source Code URL (`repoUrl`): `https://github.com/VannetNang/course-management-system.git`

---

### 4. Khmer Festival Digital Archive

- **Description:** An interactive cultural web archive showcasing traditional Cambodian festivals and heritage.
- **Tech Stack (`<SkillBadge />`):** `Next.js`, `TypeScript`, `Supabase`
- **What I Built:**
  - Built search and category filters for Khmer and English festival posts
  - Added user post submissions and reviewer approval with Supabase RLS
  - Organized festival stories, dates, and photo galleries
- **Links (Fill in later — 2 Buttons):**
  - Live Demo URL (`liveUrl`): `https://khmer-festival-beta.vercel.app/`
  - Source Code URL (`repoUrl`): `https://github.com/VannetNang/khmer-festival.git`

---

### 5. 3D Developer Portfolio

- **Description:** An interactive 3D web room where visitors explore my work through camera navigation.
- **Tech Stack (`<SkillBadge />`):** `React`, `TypeScript`
- **What I Built:**
  - Built an interactive 3D room scene with Three.js to showcase my work
  - Added smooth camera controls and clickable 3D objects
  - Optimized 3D models and lighting for smooth browser performance
- **Links (Fill in later — 2 Buttons):**
  - Live Demo URL (`liveUrl`): `https://online-shopping-eta-nine.vercel.app/`
  - Source Code URL (`repoUrl`): `https://github.com/VannetNang/3d-portfolio.git`

---

## Architecture Notes

- Only personal projects are featured here; internal internship/company systems belong in `/experiences`.
- **Tech Stack** displays core programming languages, frameworks, and databases via `SkillBadge.svelte`; integrations (Stripe, Bakong KHQR, Redis, Cloudinary, Cloudflare R2, Swagger, Three.js) belong under **What I Built**.
- Keep all copy concise, direct, and translated into both `en` and N4 `ja` inside `src/lib/data/projectsData.ts`.
