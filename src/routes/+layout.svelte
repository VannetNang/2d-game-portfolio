<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';
	import Topbar from '#lib/components/Topbar.svelte';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" />
</svelte:head>

<div class="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-primary">
	<Topbar />

	<main class="relative h-[90dvh] w-full overflow-hidden">
		{@render children()}
	</main>
</div>
