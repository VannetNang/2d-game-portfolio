<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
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

	let menuOpen = $state(false);
	let soundOn = $derived(getSoundEnabled());
	let isJapanese = $derived(i18n.lang === 'ja');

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
</script>

<svelte:window onkeydown={handleMenuKeydown} />

<header
	class="relative z-40 flex h-14 w-full shrink-0 items-center justify-between border-b-2 border-border-default/30 bg-surface px-4 sm:px-6 md:h-18 lg:px-8 {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- Left: Static Identity Block (Non-Clickable, No Sound) -->
	<div class="flex shrink-0 items-center select-none">
		<div
			class="flex aspect-square h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md border-2 border-accent-gold/70 bg-canvas md:h-11 md:w-11"
			aria-hidden="true"
		>
			<span class="font-sans text-sm font-bold tracking-wider text-accent-gold">NV</span>
		</div>
		<div class="w-44 pl-3.5 sm:w-48">
			<p
				class="font-sans text-base leading-tight font-bold whitespace-nowrap text-primary sm:text-lg"
			>
				Nang Vannet
			</p>
			<p class="text-xs leading-tight whitespace-nowrap text-accent-primary sm:text-sm">
				{t('role')}
			</p>
		</div>
	</div>

	<!-- Center: Fixed-Width Zero-Shift Desktop Navigation Links (>= 1440px) -->
	<nav class="hidden items-center gap-3 min-[1440px]:flex" aria-label="Primary navigation">
		{#each navLinks as link (link.href)}
			{@const active = page.url.pathname === link.href}
			<a
				href={resolve(link.href)}
				onclick={() => playNext()}
				class="w-36 rounded-lg border px-4 py-2 text-center text-base leading-tight font-semibold whitespace-nowrap transition-colors {active
					? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
					: 'border-transparent text-primary hover:border-border-default/40 hover:bg-canvas/60 hover:text-accent-primary'}"
				aria-current={active ? 'page' : undefined}
			>
				{t(link.key)}
			</a>
		{/each}
	</nav>

	<!-- Right: Spacious Fixed-Width Controls -->
	<div class="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
		<!-- EN | 日本語 Segmented Toggle -->
		<div
			class="flex shrink-0 items-center gap-1 rounded-lg border border-border-default/40 bg-canvas p-1"
			role="group"
			aria-label="Language selector"
		>
			<button
				type="button"
				onclick={() => handleToggleLang('en')}
				class="w-14 cursor-pointer rounded-md px-2 py-1.5 text-center text-xs leading-tight font-semibold whitespace-nowrap transition-colors sm:w-16 sm:text-sm {!isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={!isJapanese}
			>
				EN
			</button>
			<button
				type="button"
				onclick={() => handleToggleLang('ja')}
				class="w-14 cursor-pointer rounded-md px-2 py-1.5 text-center text-xs leading-tight font-semibold whitespace-nowrap transition-colors sm:w-16 sm:text-sm {isJapanese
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
			class="flex w-28 cursor-pointer items-center justify-center rounded-lg border px-3.5 py-2 text-xs leading-tight font-semibold whitespace-nowrap transition-colors sm:w-32 sm:text-sm {soundOn
				? 'border-state-success bg-state-success/20 text-primary'
				: 'border-border-default/40 bg-canvas text-muted hover:text-primary'}"
			aria-pressed={soundOn}
		>
			{soundOn ? t('soundOn') : t('soundOff')}
		</button>

		<!-- Exit Button -->
		<a
			href={resolve('/worlds')}
			onclick={() => playExit()}
			class="flex w-22 items-center justify-center rounded-lg border border-state-error bg-state-error/90 px-4 py-2 text-xs leading-tight font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-error sm:w-24 sm:text-sm"
		>
			{t('exit')}
		</a>

		<!-- Menu Toggle (< 1440px) -->
		<button
			type="button"
			onclick={handleToggleMenu}
			class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-default/40 bg-canvas text-primary transition-colors hover:border-accent-primary min-[1440px]:hidden"
			aria-expanded={menuOpen}
			aria-label="Toggle navigation menu"
		>
			{#if menuOpen}
				<span class="text-base leading-none font-bold">✕</span>
			{:else}
				<span class="text-base leading-none font-bold">☰</span>
			{/if}
		</button>
	</div>

	<!-- Compact Navigation Popover (< 1440px) -->
	{#if menuOpen}
		<nav
			class="absolute top-full right-4 left-4 z-50 mt-1.5 flex flex-col gap-1.5 rounded-xl border-2 border-border-default bg-surface p-2.5 shadow-lg min-[1440px]:hidden sm:right-6 sm:left-auto sm:w-64"
			aria-label="Mobile and tablet navigation"
		>
			{#each navLinks as link (link.href)}
				{@const active = page.url.pathname === link.href}
				<a
					href={resolve(link.href)}
					onclick={handleMobileNavClick}
					class="w-full rounded-lg border px-4 py-2.5 text-center text-base leading-tight font-semibold whitespace-nowrap transition-colors {active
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
