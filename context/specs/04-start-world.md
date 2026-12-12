# TASK: Unit 04 — `START` Temple World Map & Hitbox Debug Stage

## 0. Git Workflow (Run First)

Ensure your working tree is clean, then create and checkout the Unit 04 feature branch:

```bash
git checkout -b feat/unit-04-start-world
```

---

## 1. Scope & Constraints (Strictly Enforce)

- **What IS in Unit 04:**
  1. Render `static/images/world-bg.jpeg` inside a responsive `16:9` (`aspect-video`) world stage on the root `/` route (`StartWorld.svelte`).
  2. Define all walkable platform hitboxes, climbable ladder hitboxes, and door portal trigger zones (for entering worlds or exiting to `/worlds`) in `src/lib/data/startWorldMap.ts` using a `1600 × 900` logical coordinate grid.
  3. Render a visible, color-coded hitbox debug overlay (`SHOW_HITBOX_DEBUG = true`) directly over `world-bg.jpeg` so the developer can inspect and manually nudge coordinates against the artwork before deleting the debug overlay.
- **What is NOT in Unit 04 (Do NOT Create or Write Yet):**
  - **NO character / player sprite, player state, or physics engine (`platformerPhysics.ts`) yet.**
  - **NO `requestAnimationFrame` game loop, keyboard movement listeners, or touch joysticks yet.**
- **Existing Project Rules:**
  - Use Svelte 5 Runes and TypeScript strict mode.
  - Must fit inside the existing `<main>` viewport (`h-full w-full overflow-hidden`, zero page scrolling).
  - Do not use `innerWidth` / `innerHeight` JS viewport checks.

---

## 2. Files to Create / Update

1. **`src/lib/data/startWorldMap.ts`** (New — Map dimensions, hitbox coordinates, spawn point, and `SHOW_HITBOX_DEBUG` flag)
2. **`src/lib/components/StartWorld.svelte`** (New — `16:9` background stage + removable hitbox debug overlay)
3. **`src/routes/+page.svelte`** (Update — Mount `<StartWorld/>`)

---

## 3. Measured Hitbox Map (`1600 × 900` Logical Grid)

All coordinates use a `1600 × 900` logical coordinate space mapped to percentage CSS (`(px / 1600) * 100%` and `(py / 900) * 100%`) inside an `aspect-video max-h-full max-w-full w-full` container so hitboxes scale 1:1 with `world-bg.jpeg` across desktop, tablet, and mobile landscape.

- **Spawn Point (`PLAYER_SPAWN`):** `{ x: 800, y: 842 }` (bottom-center feet position in front of the glowing center `EXIT` portal).
- **Debug Flag (`SHOW_HITBOX_DEBUG`):** `export const SHOW_HITBOX_DEBUG = true;` in `startWorldMap.ts`. Keep the entire debug overlay isolated inside `{#if SHOW_HITBOX_DEBUG}` in `StartWorld.svelte` so it can be deleted cleanly once alignment is verified.

### A. Walkable Platforms (`PLATFORMS`)

`type: 'solid'` blocks from above; `type: 'oneway'` allows jumping up through from below and climbing ladders through.

| ID                 | Type     |  `x`   |  `y`  | `width` | `height` | Visual Landmark in `world-bg.jpeg`        |
| :----------------- | :------- | :----: | :---: | :-----: | :------: | :---------------------------------------- |
| `floor-ground`     | `solid`  |  `0`   | `842` | `1600`  |   `58`   | Bottom stone hall & cavern floor          |
| `lvl1-main`        | `oneway` |  `0`   | `638` | `1600`  |   `18`   | Cavern grass roof & main courtyard        |
| `lvl2-main`        | `oneway` |  `0`   | `456` | `1600`  |   `16`   | Middle library & lower suspension bridges |
| `lvl3-main`        | `oneway` |  `0`   | `274` | `1600`  |   `16`   | Upper library & high suspension bridges   |
| `lvl4-roof`        | `oneway` | `495`  | `122` |  `610`  |   `14`   | Main castle battlement roof deck          |
| `lvl4-tower-left`  | `oneway` | `495`  | `76`  |  `82`   |   `12`   | Left watchtower top                       |
| `lvl4-tower-right` | `oneway` | `1023` | `76`  |  `82`   |   `12`   | Right watchtower top                      |

### B. Climbable Ladders (`LADDERS`)

| ID                         |  `x`   |  `y`  | `width` | `height` | Connects                                                       |
| :------------------------- | :----: | :---: | :-----: | :------: | :------------------------------------------------------------- |
| `ladder-cavern-left`       | `186`  | `634` |  `36`   |  `208`   | Left crystal cavern (`y=842`) → Level 1 left grass (`y=638`)   |
| `ladder-cavern-right`      | `1378` | `634` |  `36`   |  `208`   | Right crystal cavern (`y=842`) → Level 1 right grass (`y=638`) |
| `ladder-lvl1-castle-right` | `1006` | `452` |  `36`   |  `186`   | Level 1 courtyard (`y=638`) → Level 2 library (`y=456`)        |
| `ladder-lvl1-cliff-right`  | `1386` | `452` |  `36`   |  `186`   | Level 1 right cliff (`y=638`) → Level 2 right cliff (`y=456`)  |
| `ladder-lvl2-cliff-left`   | `178`  | `270` |  `36`   |  `186`   | Level 2 left cliff (`y=456`) → Level 3 left cliff (`y=274`)    |
| `ladder-lvl2-castle-left`  | `526`  | `270` |  `36`   |  `186`   | Level 2 library (`y=456`) → Level 3 upper library (`y=274`)    |
| `ladder-lvl2-cliff-right`  | `1386` | `270` |  `36`   |  `186`   | Level 2 right cliff (`y=456`) → Level 3 right cliff (`y=274`)  |
| `ladder-lvl3-roof-left`    | `602`  | `118` |  `36`   |  `156`   | Level 3 upper library (`y=274`) → Castle roof (`y=122`)        |
| `ladder-lvl3-roof-right`   | `992`  | `118` |  `36`   |  `156`   | Level 3 upper library (`y=274`) → Castle roof (`y=122`)        |

### C. World Door Portals (`PORTALS`)

| ID                   | Label         | Route          |  `x`   |  `y`  | `width` | `height` | Visual Door                                |
| :------------------- | :------------ | :------------- | :----: | :---: | :-----: | :------: | :----------------------------------------- |
| `portal-about`       | `ABOUT`       | `/about`       | `344`  | `726` |  `76`   |  `116`   | Wooden arched door #1 (`ABOUT` sign)       |
| `portal-projects`    | `PROJECTS`    | `/projects`    | `544`  | `726` |  `76`   |  `116`   | Wooden arched door #2 (`PROJECTS` sign)    |
| `portal-exit`        | `EXIT`        | `/worlds`      | `754`  | `710` |  `92`   |  `132`   | Center glowing white portal (`EXIT` sign)  |
| `portal-experiences` | `EXPERIENCES` | `/experiences` | `980`  | `726` |  `76`   |  `116`   | Wooden arched door #3 (`EXPERIENCES` sign) |
| `portal-contact`     | `CONTACT`     | `/contact`     | `1180` | `726` |  `76`   |  `116`   | Wooden arched door #4 (`CONTACT` sign)     |

---

## 4. Implementation Code

### File 1: `src/lib/data/startWorldMap.ts`

```ts
export type WorldDestinationRoute = '/worlds' | '/about' | '/projects' | '/experiences' | '/contact';

export interface RectBox {
	id: string;
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface PlatformBox extends RectBox {
	type: 'solid' | 'oneway';
}

export type LadderBox = RectBox;

export interface PortalBox extends RectBox {
	label: string;
	route: WorldDestinationRoute;
}

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

/** Delete debug overlay block in StartWorld.svelte once hitbox alignment is verified */
export const SHOW_HITBOX_DEBUG = true;

export const PLAYER_SPAWN = {
	x: 800,
	y: 842
};

export const PLATFORMS: ReadonlyArray<PlatformBox> = [
	// Level 0: Ground Portal Hall Floor
	{ id: 'floor-ground', type: 'solid', x: 0, y: 842, width: 1600, height: 58 },

	// Level 1: Cavern Roof & Main Courtyard
	{ id: 'lvl1-main', type: 'oneway', x: 0, y: 638, width: 1600, height: 18 },

	// Level 2: Middle Library & Suspension Bridges
	{ id: 'lvl2-main', type: 'oneway', x: 0, y: 456, width: 1600, height: 16 },

	// Level 3: Upper Library & High Bridges
	{ id: 'lvl3-main', type: 'oneway', x: 0, y: 274, width: 1600, height: 16 },

	// Level 4: Castle Roof & Watchtowers
	{ id: 'lvl4-roof', type: 'oneway', x: 495, y: 122, width: 610, height: 14 },
	{ id: 'lvl4-tower-left', type: 'oneway', x: 495, y: 76, width: 82, height: 12 },
	{ id: 'lvl4-tower-right', type: 'oneway', x: 1023, y: 76, width: 82, height: 12 }
];

export const LADDERS: ReadonlyArray<LadderBox> = [
	// Ground -> Level 1
	{ id: 'ladder-cavern-left', x: 186, y: 634, width: 36, height: 208 },
	{ id: 'ladder-cavern-right', x: 1378, y: 634, width: 36, height: 208 },

	// Level 1 -> Level 2
	{ id: 'ladder-lvl1-castle-right', x: 1006, y: 452, width: 36, height: 186 },
	{ id: 'ladder-lvl1-cliff-right', x: 1386, y: 452, width: 36, height: 186 },

	// Level 2 -> Level 3
	{ id: 'ladder-lvl2-cliff-left', x: 178, y: 270, width: 36, height: 186 },
	{ id: 'ladder-lvl2-castle-left', x: 526, y: 270, width: 36, height: 186 },
	{ id: 'ladder-lvl2-cliff-right', x: 1386, y: 270, width: 36, height: 186 },

	// Level 3 -> Level 4 Roof
	{ id: 'ladder-lvl3-roof-left', x: 602, y: 118, width: 36, height: 156 },
	{ id: 'ladder-lvl3-roof-right', x: 992, y: 118, width: 36, height: 156 }
];

export const PORTALS: ReadonlyArray<PortalBox> = [
	{ id: 'portal-about', label: 'ABOUT', route: '/about', x: 344, y: 726, width: 76, height: 116 },
	{
		id: 'portal-projects',
		label: 'PROJECTS',
		route: '/projects',
		x: 544,
		y: 726,
		width: 76,
		height: 116
	},
	{ id: 'portal-exit', label: 'EXIT', route: '/worlds', x: 754, y: 710, width: 92, height: 132 },
	{
		id: 'portal-experiences',
		label: 'EXPERIENCES',
		route: '/experiences',
		x: 980,
		y: 726,
		width: 76,
		height: 116
	},
	{ id: 'portal-contact', label: 'CONTACT', route: '/contact', x: 1180, y: 726, width: 76, height: 116 }
];
```

### File 2: `src/lib/components/StartWorld.svelte`

```svelte
<script lang="ts">
	import {
		LADDERS,
		PLATFORMS,
		PLAYER_SPAWN,
		PORTALS,
		SHOW_HITBOX_DEBUG,
		WORLD_HEIGHT,
		WORLD_WIDTH
	} from '#lib/data/startWorldMap.ts';

	function pctX(px: number): string {
		return `${(px / WORLD_WIDTH) * 100}%`;
	}

	function pctY(py: number): string {
		return `${(py / WORLD_HEIGHT) * 100}%`;
	}
</script>

<div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas">
	<!-- 16:9 World Stage Container (Scales 1:1 with world-bg.jpeg) -->
	<div class="relative aspect-video max-h-full w-full max-w-full select-none">
		<img
			src="/images/world-bg.jpeg"
			alt="START Temple World"
			draggable="false"
			class="h-full w-full object-fill"
		/>

		<!-- HITBOX DEBUG OVERLAY (Delete this entire {#if SHOW_HITBOX_DEBUG} block once verified) -->
		{#if SHOW_HITBOX_DEBUG}
			<div class="pointer-events-none absolute inset-0 z-10">
				<!-- Walkable Platforms (Green) -->
				{#each PLATFORMS as plat (plat.id)}
					<div
						style:left={pctX(plat.x)}
						style:top={pctY(plat.y)}
						style:width={pctX(plat.width)}
						style:height={pctY(plat.height)}
						class="absolute border border-state-success bg-state-success/35"
					>
						<span class="bg-canvas/80 px-1 font-mono text-[9px] text-primary">
							{plat.id} (y:{plat.y})
						</span>
					</div>
				{/each}

				<!-- Climbable Ladders (Cyan) -->
				{#each LADDERS as ladder (ladder.id)}
					<div
						style:left={pctX(ladder.x)}
						style:top={pctY(ladder.y)}
						style:width={pctX(ladder.width)}
						style:height={pctY(ladder.height)}
						class="absolute border border-accent-primary bg-accent-primary/35"
					>
						<span class="bg-canvas/80 px-0.5 font-mono text-[8px] text-accent-primary">
							{ladder.id}
						</span>
					</div>
				{/each}

				<!-- World Door Portals (Gold) -->
				{#each PORTALS as portal (portal.id)}
					<div
						style:left={pctX(portal.x)}
						style:top={pctY(portal.y)}
						style:width={pctX(portal.width)}
						style:height={pctY(portal.height)}
						class="absolute flex items-start justify-center border-2 border-accent-gold bg-accent-gold/30"
					>
						<span class="bg-canvas/90 px-1 font-mono text-[9px] font-bold text-accent-gold">
							{portal.label}
						</span>
					</div>
				{/each}

				<!-- Spawn Point Marker (Red) -->
				<div
					style:left={pctX(PLAYER_SPAWN.x)}
					style:top={pctY(PLAYER_SPAWN.y)}
					class="absolute -translate-x-1/2 -translate-y-full"
				>
					<span
						class="rounded bg-state-error px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary"
					>
						SPAWN ({PLAYER_SPAWN.x},{PLAYER_SPAWN.y})
					</span>
					<div class="mx-auto h-2 w-2 rounded-full bg-state-error"></div>
				</div>
			</div>
		{/if}
	</div>
</div>
```

### File 3: `src/routes/+page.svelte`

```svelte
<script lang="ts">
	import StartWorld from '#lib/components/StartWorld.svelte';
</script>

<StartWorld />
```

---

## 5. Acceptance Criteria
1. Branch `feat/unit-04-start-world` is active.
2. Visiting `/` renders `world-bg.jpeg` inside the `16:9` stage with zero scrollbars on desktop, tablet, and mobile landscape.
3. Green walkable platforms, cyan climbable ladders, gold door portals, and the red `SPAWN` marker visibly overlay `world-bg.jpeg` for manual coordinate verification.
4. No character sprite, physics loop, or joystick controls exist yet.
5. `npm run check` and `npm run build` pass with zero errors or warnings.
