import type { BottomCosmetic, BottomId } from './types.ts';

export const BOTTOM_CATALOG: Record<BottomId, BottomCosmetic> = {
	'explorer-slate-trousers': {
		id: 'explorer-slate-trousers',
		label: 'Slate Expedition Trousers',
		frontLegs: [
			{ x: 8, y: 23, w: 3, h: 5, fill: '#231f28' },
			{ x: 9, y: 23, w: 2, h: 4, fill: '#3a414d' },
			{ x: 13, y: 23, w: 3, h: 5, fill: '#231f28' },
			{ x: 13, y: 23, w: 2, h: 4, fill: '#4b5463' }
		],
		sideLegs: [
			// Frame 0: Neutral passing stride
			[
				{ x: 10, y: 23, w: 4, h: 4, fill: '#231f28' },
				{ x: 11, y: 23, w: 2, h: 3, fill: '#4b5463' }
			],
			// Frame 1: Right stride forward
			[
				{ x: 7, y: 23, w: 4, h: 4, fill: '#231f28' },
				{ x: 8, y: 23, w: 2, h: 3, fill: '#3a414d' },
				{ x: 12, y: 23, w: 4, h: 4, fill: '#231f28' },
				{ x: 13, y: 23, w: 2, h: 3, fill: '#4b5463' }
			],
			// Frame 2: Left stride forward
			[
				{ x: 7, y: 23, w: 4, h: 4, fill: '#231f28' },
				{ x: 8, y: 23, w: 2, h: 3, fill: '#4b5463' },
				{ x: 12, y: 23, w: 4, h: 4, fill: '#231f28' },
				{ x: 13, y: 23, w: 2, h: 3, fill: '#3a414d' }
			]
		],
		climbLegs: [
			// Frame A
			[
				{ x: 8, y: 23, w: 3, h: 6, fill: '#231f28' },
				{ x: 9, y: 24, w: 2, h: 3, fill: '#3a414d' },
				{ x: 13, y: 21, w: 3, h: 6, fill: '#231f28' },
				{ x: 13, y: 22, w: 2, h: 2, fill: '#4b5463' }
			],
			// Frame B
			[
				{ x: 8, y: 21, w: 3, h: 6, fill: '#231f28' },
				{ x: 9, y: 22, w: 2, h: 2, fill: '#3a414d' },
				{ x: 13, y: 23, w: 3, h: 6, fill: '#231f28' },
				{ x: 13, y: 24, w: 2, h: 3, fill: '#4b5463' }
			]
		]
	}
};
