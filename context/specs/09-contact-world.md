# Unit 09 Specification: `/contact` World (Direct Social Links & PDF Resume)

## 1. Purpose & Route Scope

- **Route:** `/contact` (`src/routes/contact/+page.svelte`)
- **Branch:** `feat/unit-09-contact-world`
- **Role in Portfolio:** Final world in the portfolio—provides direct, one-click social links (`Telegram`, `GitHub`, `Email`, `LinkedIn`) and a direct PDF resume download (`/resume/developer-resume.pdf`).
- **UI Pattern:** Reuses the scenic static interior stage + `InfoWorldDialog.svelte` (`totalPages = 1`, `showModeToggle = false` so no `Story | Summary` toggle or `Next` button appears—only `Restart ↺` and `Done ✓`).

---

## 2. Stage & Character Positioning

- **Background Asset:** `/images/contact-bg.jpeg` (preloaded in `<svelte:head>` with `fetchpriority="high"` and `decoding="sync"`).
- **Stage Scaling:** Matches `/about`, `/projects`, and `/experiences`:
  - Desktop (`>= 1440px`): `100%` full-bleed stage (`min-[1440px]:h-full min-[1440px]:w-full`).
  - Tablet Landscape: `80%` width (`w-[125%] shrink-0 translate-x-[-4%]`).
  - Mobile Landscape: `65%` width (`w-[154%] shrink-0 translate-x-[-6%]`).
- **Idle Player Character:**
  - Mounted at bottom-left entrance door coordinates (`DOOR_PLAYER_X = 228`, `DOOR_PLAYER_Y = 824`, `CHAR_SCALE = 1.2`, `facing = "right"`, `animState = "idle"`).

---

## 3. Data & Layout (`src/lib/data/contactData.ts` & `src/routes/contact/+page.svelte`)

- **Single-Page Guild Dispatch Board (`totalPages = 1`):**
  1. **Header & Availability Note:** Bilingual availability status (`Open for Software Engineering Opportunities in Cambodia & Japan`) and short call-to-action.
  2. **2×2 Direct Social Link Grid:**
     - **Telegram** (`https://t.me/VannetNang`) — Left brand paper-plane icon + label & handle.
     - **GitHub** (`https://github.com/VannetNang`) — Left brand Octocat/mark icon + label & handle.
     - **Email** (`mailto:vannetnang59@gmail.com`) — Left envelope icon + label & email address.
     - **LinkedIn** (`https://www.linkedin.com/in/vannetnang/`) — Left LinkedIn mark icon + label & profile handle.
  3. **Full-Width Resume Download Button:**
     - Links directly to `/resume/developer-resume.pdf` (`download="Nang_Vannet_Software_Developer_Resume.pdf"`) with a left PDF/download icon and clear bilingual CTA (`Download Resume (PDF)` / `履歴書をダウンロード (PDF)`).
