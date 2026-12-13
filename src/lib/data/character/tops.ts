import type { TopCosmetic, TopId } from './types.ts';

export const TOP_CATALOG: Record<TopId, TopCosmetic> = {
	'explorer-khaki-jacket': {
		id: 'explorer-khaki-jacket',
		label: 'Khaki Explorer Jacket & Scarf',
		frontTorso: [
			// Jacket Outline
			{ x: 7, y: 13, w: 10, h: 11, fill: '#231f28' },
			// Off-White Linen Undershirt
			{ x: 10, y: 14, w: 4, h: 7, fill: '#e8dcc8' },
			// Khaki Jacket Panels
			{ x: 8, y: 14, w: 3, h: 7, fill: '#c7a473' },
			{ x: 13, y: 14, w: 3, h: 7, fill: '#c7a473' },
			// Cargo Pockets
			{ x: 8, y: 18, w: 2, h: 2, fill: '#a68253' },
			{ x: 14, y: 18, w: 2, h: 2, fill: '#a68253' },
			// Cross-Body Leather Strap + Brass Buckle
			{ x: 9, y: 15, w: 2, h: 1, fill: '#5c3821' },
			{ x: 11, y: 16, w: 2, h: 2, fill: '#5c3821' },
			{ x: 11, y: 16, w: 1, h: 1, fill: '#f5b942' },
			{ x: 13, y: 18, w: 2, h: 1, fill: '#5c3821' },
			{ x: 14, y: 19, w: 2, h: 1, fill: '#5c3821' },
			// Waist Belt & Buckle
			{ x: 8, y: 20, w: 8, h: 2, fill: '#4a2c18' },
			{ x: 11, y: 20, w: 2, h: 2, fill: '#f5b942' },
			// Crimson Scarf
			{ x: 8, y: 13, w: 8, h: 2, fill: '#c94f4f' },
			{ x: 9, y: 14, w: 6, h: 1, fill: '#e06c6c' },
			{ x: 13, y: 15, w: 2, h: 2, fill: '#9e3838' }
		],
		frontLeftArm: [
			{ x: 5, y: 14, w: 3, h: 7, fill: '#231f28' },
			{ x: 6, y: 14, w: 2, h: 3, fill: '#c7a473' },
			{ x: 6, y: 17, w: 2, h: 3, fill: '#f5cba7' }
		],
		frontRightArm: [
			{ x: 16, y: 14, w: 3, h: 7, fill: '#231f28' },
			{ x: 16, y: 14, w: 2, h: 3, fill: '#c7a473' },
			{ x: 16, y: 17, w: 2, h: 2, fill: '#f5cba7' },
			{ x: 16, y: 18, w: 2, h: 1, fill: '#5c3821' },
			{ x: 16, y: 19, w: 2, h: 1, fill: '#f5cba7' }
		],
		sideTorso: [
			{ x: 9, y: 13, w: 6, h: 11, fill: '#231f28' },
			{ x: 10, y: 14, w: 4, h: 9, fill: '#c7a473' },
			{ x: 13, y: 15, w: 1, h: 5, fill: '#e8dcc8' },
			// Diagonal Leather Strap
			{ x: 10, y: 15, w: 1, h: 1, fill: '#5c3821' },
			{ x: 11, y: 16, w: 1, h: 1, fill: '#5c3821' },
			{ x: 12, y: 17, w: 1, h: 1, fill: '#f5b942' },
			{ x: 13, y: 18, w: 1, h: 1, fill: '#5c3821' },
			// Waist Belt
			{ x: 10, y: 20, w: 4, h: 2, fill: '#4a2c18' },
			{ x: 13, y: 20, w: 1, h: 2, fill: '#f5b942' },
			// Trailing Crimson Scarf
			{ x: 8, y: 13, w: 7, h: 2, fill: '#c94f4f' },
			{ x: 5, y: 14, w: 4, h: 2, fill: '#e06c6c' }
		],
		sideBackArm: [
			{ x: 13, y: 14, w: 4, h: 6, fill: '#231f28' },
			{ x: 14, y: 15, w: 2, h: 2, fill: '#a68253' },
			{ x: 14, y: 17, w: 2, h: 2, fill: '#e0b28b' }
		],
		sideFrontArm: [
			{ x: 10, y: 14, w: 4, h: 6, fill: '#231f28' },
			{ x: 11, y: 15, w: 2, h: 2, fill: '#c7a473' },
			{ x: 11, y: 17, w: 2, h: 2, fill: '#f5cba7' },
			{ x: 12, y: 19, w: 2, h: 1, fill: '#f5cba7' }
		],
		climbTorso: [
			{ x: 7, y: 13, w: 10, h: 11, fill: '#231f28' },
			{ x: 8, y: 14, w: 8, h: 9, fill: '#c7a473' },
			{ x: 8, y: 21, w: 8, h: 2, fill: '#a68253' },
			{ x: 8, y: 13, w: 8, h: 2, fill: '#c94f4f' }
		],
		climbArms: [
			// Frame A: Left reaching up, Right lower
			[
				{ x: 5, y: 9, w: 3, h: 7, fill: '#231f28' },
				{ x: 6, y: 13, w: 2, h: 2, fill: '#c7a473' },
				{ x: 6, y: 10, w: 2, h: 3, fill: '#f5cba7' },
				{ x: 16, y: 14, w: 3, h: 6, fill: '#231f28' },
				{ x: 16, y: 16, w: 2, h: 3, fill: '#c7a473' },
				{ x: 16, y: 14, w: 2, h: 2, fill: '#f5cba7' }
			],
			// Frame B: Right reaching up, Left lower
			[
				{ x: 5, y: 14, w: 3, h: 6, fill: '#231f28' },
				{ x: 6, y: 16, w: 2, h: 3, fill: '#c7a473' },
				{ x: 6, y: 14, w: 2, h: 2, fill: '#f5cba7' },
				{ x: 16, y: 9, w: 3, h: 7, fill: '#231f28' },
				{ x: 16, y: 13, w: 2, h: 2, fill: '#c7a473' },
				{ x: 16, y: 10, w: 2, h: 3, fill: '#f5cba7' }
			]
		]
	}
};
