export type CharacterAnimState = 'idle' | 'walk' | 'climb' | 'jump';
export type Direction = 'up' | 'down' | 'left' | 'right';
export type CharacterFacing = 'left' | 'right';

export interface PixelRect {
	x: number;
	y: number;
	w: number;
	h: number;
	fill: string;
	opacity?: number;
}

export type HairId = 'explorer-tousled';
export type HeadId = 'explorer-classic';
export type TopId = 'explorer-khaki-jacket';
export type BottomId = 'explorer-slate-trousers';
export type ShoesId = 'explorer-cuffed-boots';
export type HeldItemId = 'brass-lantern-pack' | 'none';

export interface CharacterLoadout {
	hair: HairId;
	head: HeadId;
	shirt: TopId;
	trousers: BottomId;
	shoes: ShoesId;
	heldItem: HeldItemId;
}

export interface HairCosmetic {
	id: HairId;
	label: string;
	front: readonly PixelRect[];
	side: readonly PixelRect[];
	climb: readonly PixelRect[];
}

export interface HeadCosmetic {
	id: HeadId;
	label: string;
	front: readonly PixelRect[];
	side: readonly PixelRect[];
	climb: readonly PixelRect[];
}

export interface TopCosmetic {
	id: TopId;
	label: string;
	frontTorso: readonly PixelRect[];
	frontLeftArm: readonly PixelRect[];
	frontRightArm: readonly PixelRect[];
	sideTorso: readonly PixelRect[];
	sideBackArm: readonly PixelRect[];
	sideFrontArm: readonly PixelRect[];
	climbTorso: readonly PixelRect[];
	climbArms: readonly [readonly PixelRect[], readonly PixelRect[]];
}

export interface BottomCosmetic {
	id: BottomId;
	label: string;
	frontLegs: readonly PixelRect[];
	sideLegs: readonly [readonly PixelRect[], readonly PixelRect[], readonly PixelRect[]];
	climbLegs: readonly [readonly PixelRect[], readonly PixelRect[]];
}

export interface ShoesCosmetic {
	id: ShoesId;
	label: string;
	frontBoots: readonly PixelRect[];
	sideBoots: readonly [readonly PixelRect[], readonly PixelRect[], readonly PixelRect[]];
	climbBoots: readonly [readonly PixelRect[], readonly PixelRect[]];
}

export interface HeldItemCosmetic {
	id: HeldItemId;
	label: string;
	frontGear: readonly PixelRect[];
	frontHandItem: readonly PixelRect[];
	sideBackGear: readonly PixelRect[];
	sideHandItem: readonly PixelRect[];
	climbGear: readonly PixelRect[];
}
