import { BOTTOM_CATALOG } from './bottoms.ts';
import { HAIR_CATALOG } from './hair.ts';
import { HEAD_CATALOG } from './heads.ts';
import { HELD_ITEM_CATALOG } from './heldItems.ts';
import { SHOES_CATALOG } from './shoes.ts';
import { TOP_CATALOG } from './tops.ts';
import type { CharacterLoadout } from './types.ts';

export * from './types.ts';
export {
	BOTTOM_CATALOG,
	HAIR_CATALOG,
	HEAD_CATALOG,
	HELD_ITEM_CATALOG,
	SHOES_CATALOG,
	TOP_CATALOG
};

export const DEFAULT_LOADOUT: CharacterLoadout = {
	hair: 'explorer-tousled',
	head: 'explorer-classic',
	shirt: 'explorer-khaki-jacket',
	trousers: 'explorer-slate-trousers',
	shoes: 'explorer-cuffed-boots',
	heldItem: 'brass-lantern-pack'
};

export function resolveLoadoutParts(loadout: CharacterLoadout) {
	return {
		hair: HAIR_CATALOG[loadout.hair],
		head: HEAD_CATALOG[loadout.head],
		shirt: TOP_CATALOG[loadout.shirt],
		trousers: BOTTOM_CATALOG[loadout.trousers],
		shoes: SHOES_CATALOG[loadout.shoes],
		heldItem: HELD_ITEM_CATALOG[loadout.heldItem]
	};
}
