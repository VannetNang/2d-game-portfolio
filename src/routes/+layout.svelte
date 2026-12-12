<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import Topbar from '#lib/components/Topbar.svelte';
	import { syncBgm } from '#lib/utils/soundEngine.svelte.ts';

	let { children }: LayoutProps = $props();

	$effect(() => {
		syncBgm(page.url.pathname);
	});
</script>

<svelte:head>
	<link rel="icon" />
</svelte:head>

<div class="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-primary">
	<Topbar />

	<main class="relative min-h-0 w-full flex-1 overflow-hidden">
		{@render children()}
	</main>
</div>
