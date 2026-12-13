<script lang="ts">
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';

	const DOOR_PLAYER_X = 228;
	const DOOR_PLAYER_Y = 824;

	/** Scale up character a bit without affecting HOME Character */
	const CHAR_SCALE = 1.2;
	const leftPct = `${(DOOR_PLAYER_X / 1600) * 100}%`;
	const topPct = `${(DOOR_PLAYER_Y / 900) * 100}%`;
</script>

<svelte:head>
	<title>About | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/about-bg.jpeg" fetchpriority="high" />
</svelte:head>

<section
	class="relative flex h-full w-full items-end justify-start overflow-hidden bg-canvas select-none"
	aria-label="About World Stage"
>
	<!--
		- Desktop (1440px+): full-bleed h-full w-full (100% room, zero sidebars)
		- Tablet (<1440px): aspect-video w-[125%] (80% zoom, zero aspect distortion)
		- Mobile Landscape: aspect-video w-[154%] (65% zoom, zero aspect distortion)
	-->
	<div
		class="relative aspect-video w-[125%] shrink-0 translate-x-[-4%] min-[1440px]:aspect-auto min-[1440px]:h-full min-[1440px]:w-full min-[1440px]:translate-x-0 mobile-landscape:w-[154%] mobile-landscape:translate-x-[-6%]"
	>
		<img
			src="/images/about-bg.jpeg"
			alt="Medieval RPG Study Room"
			decoding="sync"
			fetchpriority="high"
			class="pointer-events-none block h-full w-full object-fill"
		/>

		<!-- Scaled wrapper anchored at the floor threshold so height & width grow upward from the feet -->
		<div
			class="pointer-events-none absolute inset-0"
			style:transform="scale({CHAR_SCALE})"
			style:transform-origin="{leftPct}
			{topPct}"
		>
			<PlayerCharacter x={DOOR_PLAYER_X} y={DOOR_PLAYER_Y} facing="right" animState="idle" />
		</div>
	</div>
</section>
