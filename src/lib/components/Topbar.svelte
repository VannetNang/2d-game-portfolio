<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import { i18n, t, toggleLang, type TranslationKey } from '#lib/stores/i18n.svelte.ts';
	import {
		getSoundEnabled,
		playExit,
		playNext,
		toggleSound
	} from '#lib/utils/soundEngine.svelte.ts';

	type NavRoute = '/about' | '/projects' | '/experiences' | '/contact';

	const navLinks: ReadonlyArray<{ href: NavRoute; key: TranslationKey }> = [
		{ href: '/about', key: 'about' },
		{ href: '/projects', key: 'projects' },
		{ href: '/experiences', key: 'experiences' },
		{ href: '/contact', key: 'contact' }
	];

	let innerWidth = $state(0);
	let innerHeight = $state(0);
	let isMobileLandscape = $derived(innerWidth > 0 && Math.min(innerWidth, innerHeight) < 768);

	let menuOpen = $state(false);
	let soundOn = $derived(getSoundEnabled());
	let isJapanese = $derived(i18n.lang === 'ja');
	let isLobby = $derived(page.url.pathname === '/worlds');

	function handleToggleLang(targetLang: 'en' | 'ja'): void {
		if (i18n.lang === targetLang) return;
		toggleLang();
		playNext();
	}

	function handleToggleMenu(): void {
		menuOpen = !menuOpen;
		playNext();
	}

	function handleMobileNavClick(): void {
		menuOpen = false;
		playNext();
	}

	function handleMenuKeydown(event: KeyboardEvent): void {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
		}
	}

	function handleExit(): void {
		playExit();
		void goto(resolve('/worlds'));
	}
</script>

<svelte:window bind:innerWidth bind:innerHeight onkeydown={handleMenuKeydown} />

<header
	class="relative z-40 flex w-full shrink-0 items-center justify-between border-b-2 border-border-default/30 bg-surface {isMobileLandscape
		? 'h-14 px-3'
		: 'h-18 px-4 sm:px-6 lg:px-8'} {isJapanese ? 'font-jp' : ''}"
>
	<!-- Left: Static Identity Block (Non-Clickable, No Sound) -->
	<div class="flex shrink-0 items-center select-none">
		<div
			class="flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-md border-2 border-accent-gold/70 bg-canvas {isMobileLandscape
				? 'h-8 w-8'
				: 'h-11 w-11'}"
			aria-hidden="true"
		>
			<span
				class="font-sans font-bold tracking-wider text-accent-gold {isMobileLandscape
					? 'text-xs'
					: 'text-sm'}"
			>
				NV
			</span>
		</div>
		<div class={isMobileLandscape ? 'w-30 pl-2' : 'w-44 pl-3.5 sm:w-48'}>
			<p
				class="font-sans leading-tight font-bold whitespace-nowrap text-primary {isMobileLandscape
					? 'text-sm'
					: 'text-base sm:text-lg'}"
			>
				Nang Vannet
			</p>
			<p
				class="leading-tight whitespace-nowrap text-accent-primary {isMobileLandscape
					? 'text-xs'
					: 'text-sm'}"
			>
				{t('role')}
			</p>
		</div>
	</div>

	<!-- Center: Fixed-Width Zero-Shift Desktop Navigation Links (>= 1440px) -->
	{#if !isMobileLandscape}
		<nav class="hidden items-center gap-3 min-[1440px]:flex" aria-label="Primary navigation">
			{#each navLinks as link (link.href)}
				{@const active = page.url.pathname === link.href}
				<a
					href={resolve(link.href)}
					onclick={() => playNext()}
					class="flex h-10 w-36 items-center justify-center rounded-lg border px-4 text-base leading-none font-semibold whitespace-nowrap transition-colors {active
						? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
						: 'border-transparent text-primary hover:border-border-default/40 hover:bg-canvas/60 hover:text-accent-primary'}"
					aria-current={active ? 'page' : undefined}
				>
					{t(link.key)}
				</a>
			{/each}
		</nav>
	{/if}

	<!-- Right: Uniform-Height & Uniform-Font Controls -->
	<div class="flex shrink-0 items-center {isMobileLandscape ? 'gap-3.5' : 'sm:gap-4.5'}">
		<!-- EN | 日本語 Segmented Toggle -->
		<div
			class="box-border flex shrink-0 items-center rounded-lg border border-border-default/50 bg-canvas {isMobileLandscape
				? 'h-8 gap-1 p-0.5'
				: 'h-10 gap-1 p-1'}"
			role="group"
			aria-label="Language selector"
		>
			<button
				type="button"
				onclick={() => handleToggleLang('en')}
				class="flex h-full cursor-pointer items-center justify-center rounded-md leading-none font-semibold whitespace-nowrap transition-colors {isMobileLandscape
					? 'w-14 text-sm'
					: 'w-20 text-base'} {!isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={!isJapanese}
			>
				EN
			</button>
			<button
				type="button"
				onclick={() => handleToggleLang('ja')}
				class="flex h-full cursor-pointer items-center justify-center rounded-md leading-none font-semibold whitespace-nowrap transition-colors {isMobileLandscape
					? 'w-14 text-sm'
					: 'w-20 text-base'} {isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={isJapanese}
			>
				日本語
			</button>
		</div>

		<!-- Sound ON / OFF Toggle -->
		<button
			type="button"
			onclick={() => toggleSound()}
			class="box-border flex shrink-0 cursor-pointer items-center justify-center rounded-lg border leading-none font-semibold whitespace-nowrap transition-colors {isMobileLandscape
				? 'h-8 w-24 px-2.5 text-sm'
				: 'h-10 w-32 px-3.5 text-base'} {soundOn
				? 'border-state-success bg-state-success/20 text-primary'
				: 'border-border-default/50 bg-canvas text-muted hover:text-primary'}"
			aria-pressed={soundOn}
		>
			{soundOn ? t('soundOn') : t('soundOff')}
		</button>

		<!-- Exit Button (Hidden in /worlds Lobby) -->
		{#if !isLobby}
			<button
				type="button"
				onclick={handleExit}
				class="box-border flex shrink-0 cursor-pointer items-center justify-center rounded-lg bg-state-error leading-none font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-error/90 {isMobileLandscape
					? 'h-8 w-16 px-2.5 text-sm'
					: 'h-10 w-24 px-3.5 text-base'}"
			>
				{t('exit')}
			</button>
		{/if}

		<!-- Menu Toggle (< 1440px) -->
		<button
			type="button"
			onclick={handleToggleMenu}
			class="box-border flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-default/50 bg-canvas text-primary transition-colors hover:border-accent-primary {isMobileLandscape
				? 'h-8 w-8 text-sm'
				: 'h-10 w-10 text-base min-[1440px]:hidden'}"
			aria-expanded={menuOpen}
			aria-label="Toggle navigation menu"
		>
			{#if menuOpen}
				<span class="leading-none font-bold">✕</span>
			{:else}
				<span class="leading-none font-bold">☰</span>
			{/if}
		</button>
	</div>

	<!-- Compact Navigation Popover (< 1440px) -->
	{#if menuOpen}
		<nav
			class="absolute top-full z-50 rounded-xl border-2 border-border-default bg-surface shadow-lg {isMobileLandscape
				? 'right-3 left-3 mt-1.5 grid grid-cols-2 gap-1.5 p-2'
				: 'right-4 left-4 mt-2 flex flex-col gap-1.5 p-2.5 min-[1440px]:hidden sm:right-6 sm:left-auto sm:w-64'}"
			aria-label="Mobile and tablet navigation"
		>
			{#each navLinks as link (link.href)}
				{@const active = page.url.pathname === link.href}
				<a
					href={resolve(link.href)}
					onclick={handleMobileNavClick}
					class="w-full rounded-lg border text-center leading-tight font-semibold whitespace-nowrap transition-colors {isMobileLandscape
						? 'px-2.5 py-2 text-sm'
						: 'px-4 py-2.5 text-base'} {active
						? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
						: 'border-transparent text-primary hover:border-border-default/40 hover:bg-canvas/60 hover:text-accent-primary'}"
					aria-current={active ? 'page' : undefined}
				>
					{t(link.key)}
				</a>
			{/each}
		</nav>
	{/if}
</header>
