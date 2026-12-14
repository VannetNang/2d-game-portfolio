<script lang="ts">
	interface Props {
		/** Animates the mouth while the NPC is speaking */
		talking?: boolean;
	}

	let { talking = false }: Props = $props();
</script>

<!-- Original pixel-art guide: a hooded scholar -->
<svg viewBox="0 0 16 16" class="h-full w-full" shape-rendering="crispEdges" aria-hidden="true">
	<rect width="16" height="16" fill="#0d253f" />
	<!-- hood -->
	<path d="M5 1h6v1h2v2h1v9h-2V6h-1V5H5v1H4v7H2V4h1V2h2z" fill="#0096c7" />
	<!-- face -->
	<path d="M5 5h6v1h1v5h-1v1H5v-1H4V6h1z" fill="#e8b48a" />
	<!-- eyes and glasses -->
	<path d="M5 7h2v2H5zM9 7h2v2H9z" fill="#f8f9fa" />
	<path d="M6 8h1v1H6zM9 8h1v1H9zM7 7h2v1H7z" fill="#0d253f" />
	<!-- beard -->
	<path d="M4 10h1v1h6v-1h1v3h-1v1h-1v1H6v-1H5v-1H4z" fill="#cbd5e1" />
	<!-- mouth -->
	<rect class:talking x="7" y="11" width="2" height="1" fill="#0d253f" />
	<!-- robe -->
	<path d="M1 14h4v1h1v1H1zM11 14h4v2h-5v-1h1z" fill="#0096c7" />
	<path d="M7 15h2v1H7z" fill="#ffd166" />
</svg>

<style>
	.talking {
		animation: talk 0.24s steps(1) infinite;
	}

	@keyframes talk {
		50% {
			height: 0;
		}
	}
</style>
