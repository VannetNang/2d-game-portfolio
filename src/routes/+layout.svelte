<script lang="ts">
	import './layout.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" />
</svelte:head>

<div class="flex h-dvh w-full flex-col overflow-hidden bg-base text-primary">
	<header
		class="flex h-[15dvh] w-full shrink-0 items-center justify-center border-b border-border-default/30 bg-surface"
	>
		<span class="text-sm font-semibold tracking-wide text-muted"> Topbar Placeholder (15dvh) </span>
	</header>

	<main class="relative h-[85dvh] w-full overflow-hidden">
		{@render children()}
	</main>
</div>
