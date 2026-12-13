import type { HairCosmetic, HairId } from './types.ts';

export const HAIR_CATALOG: Record<HairId, HairCosmetic> = {
	'explorer-tousled': {
		id: 'explorer-tousled',
		label: 'Tousled Espresso Hair',
		front: [
			{ x: 7, y: 2, w: 10, h: 3, fill: '#3d261c' },
			{ x: 6, y: 3, w: 12, h: 2, fill: '#3d261c' },
			{ x: 6, y: 5, w: 1, h: 3, fill: '#3d261c' },
			{ x: 17, y: 5, w: 1, h: 3, fill: '#3d261c' },
			// Textured Front Bangs
			{ x: 8, y: 5, w: 2, h: 1, fill: '#3d261c' },
			{ x: 11, y: 5, w: 3, h: 2, fill: '#3d261c' },
			{ x: 15, y: 5, w: 1, h: 1, fill: '#3d261c' },
			// Hair Top Highlights
			{ x: 8, y: 3, w: 3, h: 1, fill: '#5c3a2b' },
			{ x: 13, y: 3, w: 3, h: 1, fill: '#5c3a2b' }
		],
		side: [
			{ x: 6, y: 2, w: 10, h: 3, fill: '#3d261c' },
			{ x: 6, y: 5, w: 5, h: 6, fill: '#3d261c' },
			{ x: 10, y: 5, w: 2, h: 3, fill: '#3d261c' },
			{ x: 8, y: 3, w: 6, h: 1, fill: '#5c3a2b' }
		],
		climb: [
			{ x: 7, y: 2, w: 10, h: 8, fill: '#3d261c' },
			{ x: 6, y: 4, w: 12, h: 5, fill: '#3d261c' },
			{ x: 8, y: 3, w: 8, h: 1, fill: '#5c3a2b' },
			{ x: 9, y: 8, w: 1, h: 2, fill: '#2b1a13' },
			{ x: 12, y: 8, w: 1, h: 2, fill: '#2b1a13' },
			{ x: 14, y: 8, w: 1, h: 2, fill: '#2b1a13' }
		]
	}
};
