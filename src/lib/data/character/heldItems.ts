import type { HeldItemCosmetic, HeldItemId } from './types.ts';

export const HELD_ITEM_CATALOG: Record<HeldItemId, HeldItemCosmetic> = {
	'brass-lantern-pack': {
		id: 'brass-lantern-pack',
		label: 'Brass Lantern & Satchel Pack',
		frontGear: [
			{ x: 6, y: 14, w: 12, h: 8, fill: '#231f28' },
			{ x: 16, y: 19, w: 3, h: 5, fill: '#231f28' },
			{ x: 16, y: 20, w: 2, h: 3, fill: '#7a4928' },
			{ x: 16, y: 21, w: 1, h: 1, fill: '#f5b942' }
		],
		frontHandItem: [
			{ x: 4, y: 20, w: 4, h: 5, fill: '#231f28' },
			{ x: 5, y: 20, w: 2, h: 1, fill: '#b07449' },
			{ x: 5, y: 21, w: 2, h: 3, fill: '#ff9d2e' },
			{ x: 5, y: 22, w: 2, h: 1, fill: '#fff099' }
		],
		sideBackGear: [
			// Leather Backpack
			{ x: 5, y: 14, w: 5, h: 8, fill: '#231f28' },
			{ x: 6, y: 15, w: 3, h: 6, fill: '#7a4928' },
			{ x: 6, y: 17, w: 3, h: 1, fill: '#f5b942' },
			// Rolled Parchment Map on Top
			{ x: 5, y: 12, w: 5, h: 3, fill: '#231f28' },
			{ x: 6, y: 13, w: 3, h: 1, fill: '#e8dcc8' }
		],
		sideHandItem: [
			{ x: 13, y: 19, w: 4, h: 5, fill: '#231f28' },
			{ x: 14, y: 20, w: 2, h: 3, fill: '#ff9d2e' },
			{ x: 14, y: 21, w: 2, h: 1, fill: '#fff099' }
		],
		climbGear: [
			// Leather Explorer Backpack
			{ x: 7, y: 15, w: 10, h: 8, fill: '#231f28' },
			{ x: 8, y: 16, w: 8, h: 6, fill: '#7a4928' },
			{ x: 9, y: 16, w: 1, h: 6, fill: '#5c3821' },
			{ x: 14, y: 16, w: 1, h: 6, fill: '#5c3821' },
			{ x: 9, y: 18, w: 1, h: 1, fill: '#f5b942' },
			{ x: 14, y: 18, w: 1, h: 1, fill: '#f5b942' },
			// Rolled Parchment Map Strapped Across Top
			{ x: 7, y: 13, w: 10, h: 3, fill: '#231f28' },
			{ x: 8, y: 14, w: 8, h: 1, fill: '#e8dcc8' },
			{ x: 11, y: 14, w: 2, h: 1, fill: '#c94f4f' }
		]
	},
	none: {
		id: 'none',
		label: 'None',
		frontGear: [],
		frontHandItem: [],
		sideBackGear: [],
		sideHandItem: [],
		climbGear: []
	}
};
