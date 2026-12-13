import type { ShoesCosmetic, ShoesId } from './types.ts';

export const SHOES_CATALOG: Record<ShoesId, ShoesCosmetic> = {
	'explorer-cuffed-boots': {
		id: 'explorer-cuffed-boots',
		label: 'Cuffed Leather Explorer Boots',
		frontBoots: [
			// Left Boot
			{ x: 7, y: 26, w: 4, h: 5, fill: '#231f28' },
			{ x: 8, y: 26, w: 3, h: 1, fill: '#8f5834' },
			{ x: 8, y: 27, w: 3, h: 3, fill: '#6e4226' },
			// Right Boot
			{ x: 13, y: 26, w: 4, h: 5, fill: '#231f28' },
			{ x: 13, y: 26, w: 3, h: 1, fill: '#a86b43' },
			{ x: 13, y: 27, w: 3, h: 3, fill: '#8f5834' }
		],
		sideBoots: [
			// Frame 0: Neutral
			[
				{ x: 10, y: 26, w: 5, h: 5, fill: '#231f28' },
				{ x: 11, y: 26, w: 3, h: 1, fill: '#a86b43' },
				{ x: 11, y: 27, w: 3, h: 3, fill: '#8f5834' }
			],
			// Frame 1: Right forward
			[
				{ x: 6, y: 26, w: 4, h: 4, fill: '#231f28' },
				{ x: 7, y: 26, w: 2, h: 3, fill: '#6e4226' },
				{ x: 13, y: 26, w: 5, h: 4, fill: '#231f28' },
				{ x: 14, y: 26, w: 3, h: 3, fill: '#8f5834' }
			],
			// Frame 2: Left forward
			[
				{ x: 6, y: 26, w: 4, h: 4, fill: '#231f28' },
				{ x: 7, y: 26, w: 2, h: 3, fill: '#8f5834' },
				{ x: 13, y: 26, w: 5, h: 4, fill: '#231f28' },
				{ x: 14, y: 26, w: 3, h: 3, fill: '#6e4226' }
			]
		],
		climbBoots: [
			// Frame A
			[
				{ x: 9, y: 27, w: 2, h: 2, fill: '#6e4226' },
				{ x: 13, y: 24, w: 2, h: 2, fill: '#8f5834' }
			],
			// Frame B
			[
				{ x: 9, y: 24, w: 2, h: 2, fill: '#6e4226' },
				{ x: 13, y: 27, w: 2, h: 2, fill: '#8f5834' }
			]
		]
	}
};
