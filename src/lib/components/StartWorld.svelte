<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import TouchControls from '#lib/components/TouchControls.svelte';
	import type { Direction } from '#lib/data/character/types.ts';
	import {
		PLAYER_SPAWN,
		PORTALS,
		WORLD_HEIGHT,
		WORLD_WIDTH,
		type PortalBox
	} from '#lib/data/startWorldMap.ts';
	import {
		createInitialPlayerState,
		detectActivePortal,
		stepPlayerPhysics,
		type PlayerState
	} from '#lib/utils/platformerPhysics.ts';
	import { playExit, playNext } from '#lib/utils/soundEngine.svelte.ts';

	let player = $state<PlayerState>(createInitialPlayerState(PLAYER_SPAWN.x, PLAYER_SPAWN.y));
	let activePortal = $state<PortalBox | null>(null);
	let viewportWidth = $state(0);
	let viewportHeight = $state(0);
	let stageWidth = $state(0);
	let stageHeight = $state(0);

	let maxPanX = $derived(Math.max(0, stageWidth - viewportWidth));
	let maxPanY = $derived(Math.max(0, stageHeight - viewportHeight));

	let cameraX = $derived.by(() => {
		if (maxPanX <= 0 || stageWidth <= 0) return 0;
		const playerStageX = (player.x / WORLD_WIDTH) * stageWidth;
		return Math.max(0, Math.min(maxPanX, playerStageX - viewportWidth / 2));
	});

	let cameraY = $derived.by(() => {
		if (maxPanY <= 0 || stageHeight <= 0) return 0;
		const playerStageY = (player.y / WORLD_HEIGHT) * stageHeight;
		return Math.max(0, Math.min(maxPanY, playerStageY - viewportHeight * 0.65));
	});

	const keyInput: Record<Direction, boolean> = {
		left: false,
		right: false,
		up: false,
		down: false
	};

	const touchInput: Record<Direction, boolean> = {
		left: false,
		right: false,
		up: false,
		down: false
	};

	let jumpQueued = false;

	function pctX(px: number): string {
		return `${(px / WORLD_WIDTH) * 100}%`;
	}

	function pctY(py: number): string {
		return `${(py / WORLD_HEIGHT) * 100}%`;
	}

	function triggerPortal(portal: PortalBox): void {
		if (portal.targetSpawn) {
			playNext();
			player = createInitialPlayerState(portal.targetSpawn.x, portal.targetSpawn.y);
			activePortal = detectActivePortal(player.x, player.y);
			return;
		}

		if (portal.route) {
			if (portal.route === '/worlds') {
				playExit();
			} else {
				playNext();
			}
			void goto(resolve(portal.route));
		}
	}

	function handleDirectionChange(dir: Direction, pressed: boolean): void {
		touchInput[dir] = pressed;
	}

	function handleTouchAction(): void {
		if (activePortal) {
			triggerPortal(activePortal);
			return;
		}
		jumpQueued = true;
	}

	function handleKeyDown(event: KeyboardEvent): void {
		if (event.metaKey || event.ctrlKey || event.altKey) return;

		const target = event.target as HTMLElement | null;
		if (
			target &&
			(target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
		) {
			return;
		}

		switch (event.code) {
			case 'KeyA':
			case 'ArrowLeft':
				event.preventDefault();
				keyInput.left = true;
				break;
			case 'KeyD':
			case 'ArrowRight':
				event.preventDefault();
				keyInput.right = true;
				break;
			case 'KeyW':
			case 'ArrowUp':
				event.preventDefault();
				keyInput.up = true;
				break;
			case 'KeyS':
			case 'ArrowDown':
				event.preventDefault();
				keyInput.down = true;
				break;
			case 'Space':
				event.preventDefault();
				if (!event.repeat) {
					jumpQueued = true;
				}
				break;
			case 'Enter':
				if (activePortal && !event.repeat) {
					event.preventDefault();
					triggerPortal(activePortal);
				}
				break;
		}
	}

	function handleKeyUp(event: KeyboardEvent): void {
		switch (event.code) {
			case 'KeyA':
			case 'ArrowLeft':
				keyInput.left = false;
				break;
			case 'KeyD':
			case 'ArrowRight':
				keyInput.right = false;
				break;
			case 'KeyW':
			case 'ArrowUp':
				keyInput.up = false;
				break;
			case 'KeyS':
			case 'ArrowDown':
				keyInput.down = false;
				break;
		}
	}

	function resetInputs(): void {
		keyInput.left = false;
		keyInput.right = false;
		keyInput.up = false;
		keyInput.down = false;
		touchInput.left = false;
		touchInput.right = false;
		touchInput.up = false;
		touchInput.down = false;
		jumpQueued = false;
	}

	$effect(() => {
		let frameId = 0;
		let lastTime = performance.now();

		const tick = (now: number) => {
			const dt = Math.min((now - lastTime) / 1000, 0.05);
			lastTime = now;

			const input = {
				left: keyInput.left || touchInput.left,
				right: keyInput.right || touchInput.right,
				up: keyInput.up || touchInput.up,
				down: keyInput.down || touchInput.down,
				jumpPressed: jumpQueued
			};
			jumpQueued = false;

			player = stepPlayerPhysics(player, input, dt);
			activePortal = detectActivePortal(player.x, player.y);

			frameId = requestAnimationFrame(tick);
		};

		frameId = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(frameId);
		};
	});
</script>

<svelte:window onkeydown={handleKeyDown} onkeyup={handleKeyUp} onblur={resetInputs} />

<svelte:head>
	<link rel="preload" as="image" href="/images/world-bg.webp" fetchpriority="high" />
</svelte:head>

<div
	bind:clientWidth={viewportWidth}
	bind:clientHeight={viewportHeight}
	class="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas {stageWidth >
		0 && stageHeight > 0
		? 'mobile-landscape:items-start mobile-landscape:justify-start tablet-landscape:items-start tablet-landscape:justify-start'
		: 'mobile-landscape:items-end mobile-landscape:justify-start tablet-landscape:items-end tablet-landscape:justify-start'}"
>
	<!-- 16:9 World Stage Container (100% on desktop; 80% visible on tablet landscape; ~65% visible on mobile landscape) -->
	<div
		bind:clientWidth={stageWidth}
		bind:clientHeight={stageHeight}
		style:transform={stageWidth > 0 && stageHeight > 0 && (maxPanX > 0 || maxPanY > 0)
			? `translate3d(${-cameraX}px, ${-cameraY}px, 0)`
			: undefined}
		class="relative aspect-video max-h-full w-full max-w-full shrink-0 select-none mobile-landscape:h-auto mobile-landscape:max-h-none mobile-landscape:w-[154%] mobile-landscape:max-w-none tablet-landscape:h-auto tablet-landscape:max-h-none tablet-landscape:w-[125%] tablet-landscape:max-w-none {stageWidth ===
			0 || stageHeight === 0
			? 'mobile-landscape:translate-x-[-17.53%] tablet-landscape:translate-x-[-10%]'
			: ''}"
	>
		<img
			src="/images/world-bg.webp"
			alt="START Temple World"
			width={WORLD_WIDTH}
			height={WORLD_HEIGHT}
			decoding="sync"
			fetchpriority="high"
			draggable="false"
			class="h-full w-full object-fill"
		/>

		<!-- Clickable Doorway Triggers (Desktop) -->
		{#each PORTALS as portal (portal.id)}
			<button
				type="button"
				onclick={() => triggerPortal(portal)}
				aria-label={portal.label ? `Enter ${portal.label}` : `Enter ${portal.id}`}
				style:left={pctX(portal.x)}
				style:top={pctY(portal.y)}
				style:width={pctX(portal.width)}
				style:height={pctY(portal.height)}
				class="absolute z-10 cursor-pointer rounded-t-2xl transition-colors hover:bg-accent-primary/15 focus:outline-none touch-device:pointer-events-none"
			></button>
		{/each}

		<!-- Desktop Wooden Plaque Prompt Above Character's Top-Right Head -->
		{#if activePortal}
			<div
				style:left={pctX(player.x + 18)}
				style:top={pctY(player.y - 68)}
				class="pointer-events-none absolute z-30 -translate-y-full touch-device:hidden"
			>
				<div
					class="flex items-center gap-1.5 rounded-[5px] border-2 border-[#281508] bg-linear-to-b from-[#7C4B25] via-[#663B1B] to-[#4E2B12] px-2 text-[11px] font-extrabold tracking-wide whitespace-nowrap text-[#F4E3AA] shadow-[0_3px_0_#1D0E04,inset_0_1px_0_#A86B3B] ring-1 ring-[#8F592E]/60 ring-inset"
				>
					<span
						class="rounded-[3px] font-mono text-base font-bold text-[#FFE599] uppercase shadow-[inset_0_1px_0_#7D4B24]"
					>
						{activePortal.label ?? 'ENTER'}
					</span>
				</div>
			</div>
		{/if}

		<!-- 2D Developer Character -->
		<PlayerCharacter
			x={player.x}
			y={player.y}
			facing={player.facing}
			animState={player.animState}
			walkPhase={player.walkPhase}
		/>
	</div>

	<TouchControls
		onDirectionChange={handleDirectionChange}
		onAction={handleTouchAction}
		canInteract={activePortal !== null}
		interactLabel={activePortal?.label ?? 'Enter'}
	/>
</div>
