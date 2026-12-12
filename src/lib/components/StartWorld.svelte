<script lang="ts">
	import TouchControls from '#lib/components/TouchControls.svelte';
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
	</div>

	<TouchControls onDirectionChange={() => {}} onAction={() => {}} />
</div>
