<script lang="ts">
	import './layout.css';
	import { onMount, untrack } from 'svelte';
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

	const TIER_2_IMAGES: ReadonlyArray<string> = [
		'/images/about-bg.webp',
		'/images/contact-bg.webp',
		'/images/experiences-bg.webp',
		'/images/projects-bg.webp',
		'/images/one-more-limited-logo.webp',
		'/images/one-more-restaurant-logo.webp',
		'/thumbnails/3d-portfolio.webp',
		'/thumbnails/course-management.webp',
		'/thumbnails/khmer-festival.webp',
		'/thumbnails/online-shopping.webp',
		'/thumbnails/pos-mini-mart.webp'
	];

	$effect(() => {
		syncBgm(page.url.pathname);
	});

	onMount(() => {
		const preloadRemaining = () => {
			for (const src of TIER_2_IMAGES) {
				const img = new Image();
				img.src = src;
			}
		};

		if (typeof window.requestIdleCallback === 'function') {
			const idleId = window.requestIdleCallback(preloadRemaining);
			return () => window.cancelIdleCallback(idleId);
		}

		const timerId = window.setTimeout(preloadRemaining, 300);
		return () => window.clearTimeout(timerId);
	});
</script>

<svelte:head>
	<link rel="icon" />
</svelte:head>

<!-- Shown immediately on first paint whenever viewport < 1440px and in portrait -->
<div class="hidden h-dvh w-full overflow-hidden bg-canvas text-primary portrait-gate:block">
	<OrientationGate />
</div>

<!-- Hidden immediately on first paint whenever viewport < 1440px and in portrait -->
<div class="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-primary portrait-gate:hidden">
	<Topbar initialOpen={data.topbarOpen} />

	<main class="relative min-h-0 w-full flex-1 overflow-hidden">
		{@render children()}
	</main>
</div>
