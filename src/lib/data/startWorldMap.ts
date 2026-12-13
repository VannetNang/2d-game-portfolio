export type WorldDestinationRoute =
	'/worlds' | '/about' | '/projects' | '/experiences' | '/contact';

export interface RectBox {
	id: string;
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface PlatformBox extends RectBox {
	type: 'solid' | 'oneway';
	/** Optional right-edge top Y for slopes/ramps (defaults to `y` when flat) */
	yEnd?: number;
}

export type LadderBox = RectBox;

export interface PortalBox extends RectBox {
	/** Optional prompt label shown when character overlaps the portal (omit when sign is already in art) */
	label?: string;
	/** Navigate to another route/world */
	route?: WorldDestinationRoute;
	/** Or teleport within the same map (e.g., 1st-floor dungeon arch -> Ground Floor white door) */
	targetSpawn?: { x: number; y: number };
}

export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 900;

/** Delete debug overlay block in StartWorld.svelte once hitbox alignment is verified */
export const SHOW_HITBOX_DEBUG = true;

export const PLAYER_SPAWN = {
	x: 800,
	y: 840
};

export const PLATFORMS: ReadonlyArray<PlatformBox> = [
	// Ground Floor (bounded inside left & right cavern crystal walls: 55 .. 1545)
	{ id: 'floor-ground', type: 'solid', x: 55, y: 840, width: 1490, height: 56 },

	// 1st Floor (bounded inside left & right cavern walls: 55 .. 1545)
	{ id: 'lvl1-main', type: 'oneway', x: 55, y: 645, width: 1490, height: 18 },

	// 2nd Floor (spans full 0 .. 1600 for left <-> right screen wrap at sakura trees)
	{ id: 'lvl2-main', type: 'oneway', x: 0, y: 491, width: 1600, height: 14 },

	// 3rd Floor (spans full 0 .. 1600 for left <-> right screen wrap at sakura ledges)
	{ id: 'lvl3-cliff-left', type: 'oneway', x: 0, y: 318, width: 66, height: 16 },
	{ id: 'lvl3-slope-left', type: 'oneway', x: 66, y: 318, yEnd: 338, width: 38, height: 16 },
	{ id: 'lvl3-main', type: 'oneway', x: 105, y: 337, width: 1388, height: 16 },
	{ id: 'lvl3-slope-right', type: 'oneway', x: 1494, y: 338, yEnd: 318, width: 38, height: 16 },
	{ id: 'lvl3-cliff-right', type: 'oneway', x: 1532, y: 317, width: 68, height: 16 },

	// Roof Floor
	{ id: 'lvl4-roof', type: 'oneway', x: 480, y: 169, width: 640, height: 14 }
];

export const LADDERS: ReadonlyArray<LadderBox> = [
	// Ground Floor
	{ id: 'ladder-cavern-left', x: 170, y: 630, width: 30, height: 210 },
	{ id: 'ladder-cavern-right', x: 1400, y: 630, width: 30, height: 210 },

	// 1st Floor
	{ id: 'ladder-lvl1-castle-right', x: 1010, y: 475, width: 30, height: 170 },

	// 2nd Floor
	{ id: 'ladder-lvl2-cliff-left', x: 167, y: 319, width: 31, height: 172 },
	{ id: 'ladder-lvl2-castle-left', x: 559, y: 319, width: 31, height: 172 },
	{ id: 'ladder-lvl2-cliff-right', x: 1405, y: 319, width: 31, height: 172 },

	// 3rd Floor
	{ id: 'ladder-lvl3-roof-left', x: 608, y: 151, width: 30, height: 184 },
	{ id: 'ladder-lvl3-roof-right', x: 962, y: 151, width: 30, height: 184 }
];

export const PORTALS: ReadonlyArray<PortalBox> = [
	// Ground Floor World Doors (Signs already drawn in world-bg.jpeg, so label is omitted)
	{ id: 'portal-about', route: '/about', x: 332, y: 740, width: 82, height: 100 },
	{ id: 'portal-projects', route: '/projects', x: 542, y: 740, width: 82, height: 100 },
	{ id: 'portal-exit', route: '/worlds', x: 754, y: 734, width: 92, height: 106 },
	{ id: 'portal-experiences', route: '/experiences', x: 977, y: 740, width: 82, height: 100 },
	{ id: 'portal-contact', route: '/contact', x: 1186, y: 740, width: 82, height: 100 },

	// 1st Floor Castle Archway -> Shows "Ground Floor" badge on overlap & teleports to white door
	{
		id: 'portal-lvl1-ground-floor',
		label: 'Ground Floor',
		targetSpawn: { x: 800, y: 840 },
		x: 758,
		y: 530,
		width: 84,
		height: 115
	}
];
