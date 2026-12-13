import type { HeadCosmetic, HeadId } from './types.ts';

export const HEAD_CATALOG: Record<HeadId, HeadCosmetic> = {
	'explorer-classic': {
		id: 'explorer-classic',
		label: 'Explorer Classic',
		front: [
			// Head Outline
			{ x: 6, y: 2, w: 12, h: 10, fill: '#231f28' },
			{ x: 5, y: 4, w: 14, h: 6, fill: '#231f28' },
			// Warm Skin Face & Jawline
			{ x: 7, y: 5, w: 10, h: 7, fill: '#f5cba7' },
			{ x: 8, y: 11, w: 8, h: 1, fill: '#e6b58e' },
			// Left Eye & Brow
			{ x: 8, y: 6, w: 2, h: 1, fill: '#3d261c' },
			{ x: 8, y: 7, w: 2, h: 3, fill: '#231f28' },
			{ x: 8, y: 7, w: 1, h: 1, fill: '#ffffff' },
			// Right Eye & Brow
			{ x: 14, y: 6, w: 2, h: 1, fill: '#3d261c' },
			{ x: 14, y: 7, w: 2, h: 3, fill: '#231f28' },
			{ x: 14, y: 7, w: 1, h: 1, fill: '#ffffff' }
		],
		side: [
			{ x: 6, y: 2, w: 11, h: 10, fill: '#231f28' },
			{ x: 5, y: 4, w: 13, h: 7, fill: '#231f28' },
			// Face Profile
			{ x: 11, y: 5, w: 6, h: 7, fill: '#f5cba7' },
			{ x: 16, y: 8, w: 2, h: 2, fill: '#f5cba7' },
			// Side Eye & Brow
			{ x: 14, y: 6, w: 2, h: 1, fill: '#3d261c' },
			{ x: 14, y: 7, w: 2, h: 3, fill: '#231f28' },
			{ x: 15, y: 7, w: 1, h: 1, fill: '#ffffff' }
		],
		climb: [
			{ x: 6, y: 2, w: 12, h: 10, fill: '#231f28' },
			{ x: 5, y: 4, w: 14, h: 6, fill: '#231f28' },
			{ x: 9, y: 10, w: 6, h: 2, fill: '#e6b58e' }
		]
	}
};
