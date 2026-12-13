<script lang="ts">
	import './layout.css';
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';
	import OrientationGate from '#lib/components/OrientationGate.svelte';
	import Topbar from '#lib/components/Topbar.svelte';
	import { initLang } from '#lib/stores/i18n.svelte.ts';
	import { initSound, syncBgm } from '#lib/utils/soundEngine.svelte.ts';

	let { children, data }: LayoutProps = $props();

	untrack(() => {
		initLang(data.lang);
		initSound(data.soundEnabled);
	});

	let innerWidth = $state(0);
	let innerHeight = $state(0);
	let isPortraitPhone = $derived(innerWidth > 0 && innerWidth < 1440 && innerHeight > innerWidth);

	$effect(() => {
		syncBgm(page.url.pathname);
	});
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<svelte:head>
	<link rel="icon" />
</svelte:head>

<!-- Shown immediately on first paint whenever viewport < 1440px and in portrait -->
<div class="hidden portrait-gate:block">
	<OrientationGate />
</div>

<!-- Hidden immediately on first paint whenever viewport < 1440px and in portrait -->
<div class="contents portrait-gate:hidden">
	{@render children()}
</div>

{#if isPortraitPhone}
	<div class="h-dvh w-full overflow-hidden bg-canvas text-primary">
		<OrientationGate />
	</div>
{:else}
	<div class="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-primary">
		<Topbar />

		<main class="relative min-h-0 w-full flex-1 overflow-hidden">
			{@render children()}
		</main>
	</div>
{/if}
