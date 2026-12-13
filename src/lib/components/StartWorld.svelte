<script lang="ts">
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import TouchControls from '#lib/components/TouchControls.svelte';
	import { PLAYER_SPAWN } from '#lib/data/startWorldMap.ts';
</script>

<div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-canvas">
	<!-- 16:9 World Stage Container (Scales 1:1 with world-bg.jpeg) -->
	<div class="relative aspect-video max-h-full w-full max-w-full select-none">
		<img
			src="/images/world-bg.jpeg"
			alt="START Temple World"
			draggable="false"
			class="h-full w-full object-fill"
		/>

		<PlayerCharacter x={PLAYER_SPAWN.x} y={PLAYER_SPAWN.y} />
	</div>

	<TouchControls onDirectionChange={() => {}} onAction={() => {}} />
</div>
