# TASK: Unit 05 — Touch Controls, Modular 2D Developer Character & Platformer Physics

## 0. Git Workflow (Run First)

Ensure Unit 04 (`feat/unit-04-start-world`) is committed and clean, then create and checkout the Unit 05 feature branch:

```bash
git checkout -b feat/unit-05-player-controls
```

---

## 1. Incremental Execution Plan (Strictly Follow Order)

Build Unit 05 in three visual-first increments so each layer can be verified on `/` before moving to the next:

### Increment 5A — Touch Controls UI Only (`TouchControls.svelte`)

- **Responsive Visibility:** Add `@custom-variant touch-device (@media (max-width: 1024px), (pointer: coarse));` to `src/routes/layout.css` so touch controls render **only** on tablets (iPad) and mobile screens, and stay completely hidden on desktop PCs.
- **Left Control (4-Direction D-Pad):** Growtopia-inspired 3×3 directional D-pad (`▲` Up, `◀` Left, `▼` Down, `▶` Right) anchored bottom-left using pointer events (`onpointerdown`, `onpointerup`, `onpointerleave`, `onpointercancel`) with `touch-none select-none` for reliable multi-touch.
- **Right Control (Blue Action / Enter Button):** Circular button anchored bottom-right styled in the project's cyan/blue theme (`--color-accent-primary` / `#00B4D8`) instead of Growtopia's yellow/gold.
  - **Default State:** Displays a punch/action icon in subtle cyan/surface styling.
  - **Lit-Up State (`canInteract === true`):** Lights up with a bright cyan fill, glowing ring, and small floating label (`Enter` or the portal's `label`, e.g., `Ground Floor`) whenever the player overlaps a doorway portal.

### Increment 5B — Modular 2D Developer Character Visual Only (`PlayerCharacter.svelte`)

- **Scale & Spawn:** `36 × 54` logical units on the `1600 × 900` stage, anchored at bottom-center `(x, y)` so `PLAYER_SPAWN` (`{ x: 800, y: 840 }`) places boots flush on the ground floor in front of the white `EXIT` door.
- **Layered SVG Architecture:** Separate `<g data-layer="...">` groups driven by a typed `CharacterLoadout` prop interface so a future wardrobe customizer can swap outfits/accessories without refactoring:
  - **Hair:** Korean center-part (`comma` / two-block center-part) dark hair with subtle highlights.
  - **Head:** Expressive pixel face with eyes and subtle smile.
  - **Top / Shirt:** Tailored dark navy/charcoal formal suit jacket, white dress shirt collar, and cyan necktie.
  - **Bottom / Trousers:** Matching slim formal suit trousers with stride animation frames.
  - **Shoes:** Glossy black formal dress boots.
  - **Held Item:** Sleek silver/space-gray **MacBook** carried under the arm while idle/walking, holstered on the back during the two-hand ladder-climb pose.
- **Animation States:** Support `idle`, `walk`, `climb`, and `jump`, flipping horizontally based on `facing` (`'left' | 'right'`).

### Increment 5C — Slope-Aware Physics, Climbing, Portals & Input Wiring (`platformerPhysics.ts` + `StartWorld.svelte`)

- **Game Loop:** `requestAnimationFrame` delta-time loop (`dt` clamped to `<= 0.05s`) inside `StartWorld.svelte`.
- **Walking & Floor 3 Slope Interpolation:**
  - Keyboard (`A`/`D`, `ArrowLeft`/`ArrowRight`) and D-pad Left/Right move the character smoothly across `PLATFORMS`.
  - Use linear interpolation between `plat.y` and `plat.yEnd` for sloped segments (`lvl3-slope-left` and `lvl3-slope-right`) and apply ground-snapping tolerance when descending slopes so the character walks smoothly up and down without micro-hopping.
- **Ladder Climbing:**
  - Pressing `W`/`S`, `ArrowUp`/`ArrowDown`, or D-pad Up/Down while overlapping any box in `LADDERS` centers the character on the ladder, disables gravity, and climbs smoothly through `oneway` platforms between Ground, 1st, 2nd, 3rd, and Roof floors.
- **Jump / Hop:** Pressing `Space` (or tapping the right action button when **not** overlapping a portal) triggers a crisp low-gravity hop.
- **Portal Overlap & Triggers:**
  - Detect AABB overlap between the player and `PORTALS` (`startWorldMap.ts`).
  - **Desktop (`touch-device:hidden`):** Show a floating keycap prompt above the overlapped portal (`[Enter]` for ground-floor doors whose signs are already in the background art, or `[Enter] Ground Floor` for the 1st-floor castle archway). Pressing `Enter` or clicking the doorway triggers it.
  - **Tablet / Mobile:** Lighting up the right-side blue button (`canInteract = true`); tapping it triggers the overlapped portal.
  - **Portal Behavior:**
    - If `portal.targetSpawn` is defined (`portal-lvl1-ground-floor`): play `playNext()` and teleport the player to `{ x: 800, y: 840 }` at the Ground Floor white door.
    - If `portal.route` is defined: play `playExit()` (for `/worlds`) or `playNext()` (for `/about`, `/projects`, `/experiences`, `/contact`) and navigate via `goto(resolve(portal.route))`.

### Increment 5D — Landscape Orientation Prompt (`< 1440px`), Mobile Camera Follow & PlayStation-Style Square Action Icon

- **PlayStation-Style Square (`□`) Action Button Icon (`TouchControls.svelte`):** Replace the fist/punch SVG icon on the right action button with a crisp PlayStation-inspired geometric **Square (`□`)** stroke icon so players intuitively recognize it as a clean universal action/confirm/jump button.
- **Landscape Orientation Overlay (`< 1440px` in Portrait):** Display a clean, theme-matched full-screen rotate-device overlay whenever `@media (max-width: 1439px) and (orientation: portrait)` matches, instructing mobile and tablet/iPad users to rotate their device horizontally to landscape mode for the intended side-scrolling experience.
- **Mobile Landscape Camera Zoom & Horizontal Follow (`StartWorld.svelte`):**
  - On mobile landscape viewports (`mobile-landscape:`), scale the `16:9` stage to fill `100%` of the available viewport height (`h-full aspect-video`, naturally displaying ~75–80% of the map width so the explorer character, ladders, and doorways appear closer and easier to read).
  - Smoothly pan the stage container horizontally via `transform: translate3d(-cameraX, 0, 0)` centered on `player.x` and clamped between `0` and `stageWidth - viewportWidth` as the player walks left or right.
  - On tablet landscape (`768px–1439px`) and desktop (`>= 1440px`) where `stageWidth <= viewportWidth`, keep `cameraX = 0` so 100% of the temple map remains visible at once.

---

## 2. Files to Create / Update

1. `src/routes/layout.css` (Update — add `@custom-variant touch-device`)
2. `src/lib/components/TouchControls.svelte` (New — Increment 5A)
3. `src/lib/components/PlayerCharacter.svelte` (New — Increment 5B)
4. `src/lib/utils/platformerPhysics.ts` (New — Increment 5C)
5. `src/lib/components/StartWorld.svelte` (Update — Increment 5A → 5B → 5C integration)
6. `progress-tracker.md` (Update after each increment)

---

## 3. Acceptance Criteria

1. **5A:** D-pad (left) and blue action button (right) appear only on tablet (`<= 1024px` or `pointer: coarse`) and mobile screens; desktop view remains clean.
2. **5B:** Layered SVG developer character (Korean center-part hair, formal suit, suit trousers, black boots, MacBook) renders cleanly at `{ x: 800, y: 840 }` in front of the white `EXIT` door.
3. **5C:** Character walks smoothly across flat floors and Floor 3 grass slopes, climbs all ladders between floors, and interacts with doors via `Enter` / mouse click on desktop or the lit-up blue button on tablet/mobile.
4. `npm run check` and `npm run build` pass with zero errors.
