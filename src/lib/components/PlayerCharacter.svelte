<script lang="ts">
	import {
		DEFAULT_LOADOUT,
		resolveLoadoutParts,
		type CharacterAnimState,
		type CharacterFacing,
		type CharacterLoadout,
		type PixelRect
	} from '#lib/data/character/index.ts';
	import { WORLD_HEIGHT, WORLD_WIDTH } from '#lib/data/startWorldMap.ts';

	const CHAR_WIDTH = 48;
	const CHAR_HEIGHT = 64;

	interface Props {
		x: number;
		y: number;
		facing?: CharacterFacing;
		animState?: CharacterAnimState;
		walkPhase?: number;
		loadout?: CharacterLoadout;
	}

	let {
		x,
		y,
		facing = 'right',
		animState = 'idle',
		walkPhase = 0,
		loadout = DEFAULT_LOADOUT
	}: Props = $props();

	let parts = $derived(resolveLoadoutParts(loadout));

	let leftPct = $derived(`${(x / WORLD_WIDTH) * 100}%`);
	let topPct = $derived(`${(y / WORLD_HEIGHT) * 100}%`);
	let widthPct = $derived(`${(CHAR_WIDTH / WORLD_WIDTH) * 100}%`);
	let heightPct = $derived(`${(CHAR_HEIGHT / WORLD_HEIGHT) * 100}%`);

	let isSidePose = $derived(animState === 'walk' || animState === 'jump');
	let flipLeft = $derived(isSidePose && facing === 'left');

	let walkStep = $derived.by(() => {
		if (animState === 'jump') return 1;
		if (animState !== 'walk') return 0;
		const idx = Math.floor((walkPhase / (Math.PI * 2)) * 4) % 4;
		return ([0, 1, 0, 2] as const)[(idx + 4) % 4];
	});

	let sideBobY = $derived(
		animState === 'walk' && walkStep !== 0 ? -1 : animState === 'jump' ? -1 : 0
	);

	let climbStep = $derived.by(() => {
		if (animState !== 'climb') return 0;
		const idx = Math.floor((walkPhase / (Math.PI * 2)) * 2) % 2;
		return ((idx + 2) % 2) as 0 | 1;
	});
</script>

{#snippet renderPixels(pixels: readonly PixelRect[])}
	{#each pixels as px, idx (idx)}
		<rect x={px.x} y={px.y} width={px.w} height={px.h} fill={px.fill} opacity={px.opacity ?? 1} />
	{/each}
{/snippet}

<div
	class="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full select-none"
	style:left={leftPct}
	style:top={topPct}
	style:width={widthPct}
	style:height={heightPct}
	data-character-state={animState}
	data-character-facing={facing}
>
	<svg
		viewBox="0 0 24 32"
		xmlns="http://www.w3.org/2000/svg"
		shape-rendering="crispEdges"
		class="h-full w-full overflow-visible {flipLeft ? '-scale-x-100' : ''}"
		aria-label="Explorer character"
		role="img"
	>
		<!-- Ground Contact Shadow -->
		<g data-layer="shadow">
			<rect x="6" y="30" width="12" height="2" fill="#1a1820" opacity="0.35" />
			<rect x="5" y="30" width="14" height="1" fill="#1a1820" opacity="0.2" />
		</g>

		{#if animState === 'idle'}
			<!-- POSE 1: FRONT IDLE -->
			<g data-layer="heldItem" data-item={loadout.heldItem} class="anim-idle-bob">
				{@render renderPixels(parts.heldItem.frontGear)}
			</g>
			<g data-layer="trousers" data-item={loadout.trousers}>
				{@render renderPixels(parts.trousers.frontLegs)}
			</g>
			<g data-layer="shoes" data-item={loadout.shoes}>
				{@render renderPixels(parts.shoes.frontBoots)}
			</g>
			<g data-layer="shirt" data-item={loadout.shirt} class="anim-idle-bob">
				{@render renderPixels(parts.shirt.frontTorso)}
				{@render renderPixels(parts.shirt.frontLeftArm)}
			</g>
			<g data-layer="heldItem" data-item={loadout.heldItem} class="anim-idle-bob">
				{@render renderPixels(parts.heldItem.frontHandItem)}
			</g>
			<g data-layer="head" data-item={loadout.head} class="anim-idle-bob">
				{@render renderPixels(parts.head.front)}
			</g>
			<g data-layer="hair" data-item={loadout.hair} class="anim-idle-bob">
				{@render renderPixels(parts.hair.front)}
			</g>
			<g data-layer="shirt" data-item={loadout.shirt} class="anim-idle-bob">
				{@render renderPixels(parts.shirt.frontRightArm)}
			</g>
		{:else if isSidePose}
			<!-- POSE 2: SIDE WALK / JUMP -->
			<g data-layer="shirt" data-item={loadout.shirt}>
				{@render renderPixels(parts.shirt.sideBackArm)}
			</g>
			<g data-layer="heldItem" data-item={loadout.heldItem}>
				{@render renderPixels(parts.heldItem.sideBackGear)}
			</g>
			<g data-layer="trousers" data-item={loadout.trousers}>
				{@render renderPixels(parts.trousers.sideLegs[walkStep])}
			</g>
			<g data-layer="shoes" data-item={loadout.shoes}>
				{@render renderPixels(parts.shoes.sideBoots[walkStep])}
			</g>
			<g data-layer="shirt" data-item={loadout.shirt} transform="translate(0, {sideBobY})">
				{@render renderPixels(parts.shirt.sideTorso)}
			</g>
			<g data-layer="head" data-item={loadout.head} transform="translate(0, {sideBobY})">
				{@render renderPixels(parts.head.side)}
			</g>
			<g data-layer="hair" data-item={loadout.hair} transform="translate(0, {sideBobY})">
				{@render renderPixels(parts.hair.side)}
			</g>
			<g data-layer="shirt" data-item={loadout.shirt}>
				{@render renderPixels(parts.shirt.sideFrontArm)}
			</g>
			<g data-layer="heldItem" data-item={loadout.heldItem}>
				{@render renderPixels(parts.heldItem.sideHandItem)}
			</g>
		{:else}
			<!-- POSE 3: BACK CLIMB -->
			<g data-layer="shirt" data-item={loadout.shirt}>
				{@render renderPixels(parts.shirt.climbArms[climbStep])}
			</g>
			<g data-layer="trousers" data-item={loadout.trousers}>
				{@render renderPixels(parts.trousers.climbLegs[climbStep])}
			</g>
			<g data-layer="shoes" data-item={loadout.shoes}>
				{@render renderPixels(parts.shoes.climbBoots[climbStep])}
			</g>
			<g data-layer="shirt" data-item={loadout.shirt}>
				{@render renderPixels(parts.shirt.climbTorso)}
			</g>
			<g data-layer="heldItem" data-item={loadout.heldItem}>
				{@render renderPixels(parts.heldItem.climbGear)}
			</g>
			<g data-layer="head" data-item={loadout.head}>
				{@render renderPixels(parts.head.climb)}
			</g>
			<g data-layer="hair" data-item={loadout.hair}>
				{@render renderPixels(parts.hair.climb)}
			</g>
		{/if}
	</svg>
</div>

<style>
	.anim-idle-bob {
		animation: front-idle-bob 1.2s steps(1) infinite;
	}

	@keyframes front-idle-bob {
		0%,
		100% {
			transform: translateY(0px);
		}
		50% {
			transform: translateY(1px);
		}
	}
</style>
