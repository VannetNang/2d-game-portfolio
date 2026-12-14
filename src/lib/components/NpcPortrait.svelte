<script lang="ts">
	interface Props {
		/** Animates the mouth while the NPC is speaking */
		talking?: boolean;
	}

	let { talking = false }: Props = $props();
</script>

<!-- Castle timber scholar guide with talking mouth animation -->
<svg viewBox="0 0 16 16" class="h-full w-full" shape-rendering="crispEdges" aria-hidden="true">
	<!-- Hood / Hair -->
	<rect x="4" y="1" width="8" height="2" fill="#5C3820" />
	<rect x="3" y="3" width="10" height="2" fill="#7C5232" />
	<rect x="2" y="5" width="2" height="6" fill="#5C3820" />
	<rect x="12" y="5" width="2" height="6" fill="#5C3820" />
	<!-- Face -->
	<rect x="4" y="5" width="8" height="5" fill="#F6D0B0" />
	<!-- Eyes & Glasses -->
	<rect x="5" y="6" width="2" height="2" fill="#1E242E" />
	<rect x="9" y="6" width="2" height="2" fill="#1E242E" />
	<rect x="7" y="6" width="2" height="1" fill="#4A2E1B" />
	<!-- Beard -->
	<rect x="4" y="9" width="8" height="3" fill="#E2E8F0" />
	<rect x="5" y="12" width="6" height="1" fill="#CBD5E1" />
	<!-- Mouth (animated via talking prop) -->
	<rect class:talking x="7" y="10" width="2" height="1" fill="#475569" />
	<!-- Castle Tunic & Brass Clasp -->
	<rect x="2" y="13" width="12" height="3" fill="#4A2E1B" />
	<rect x="7" y="13" width="2" height="3" fill="#E5B567" />
</svg>

<style>
	.talking {
		animation: talk 0.35s steps(1) infinite;
	}

	@keyframes talk {
		50% {
			height: 0;
		}
	}
</style>
