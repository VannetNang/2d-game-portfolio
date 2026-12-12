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
	class="relative z-40 flex h-[10dvh] w-full shrink-0 items-center justify-between border-b-2 border-border-default/30 bg-surface px-3 sm:px-5 lg:px-8 {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- Left: Static Identity Block (Non-Clickable, No Sound) -->
	<div class="flex shrink-0 items-center select-none">
		<div
			class="flex aspect-square h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border-2 border-accent-gold/70 bg-base md:h-12 md:w-12"
			aria-hidden="true"
		>
			<span class="font-sans text-xs font-bold tracking-wider text-accent-gold">NV</span>
		</div>
		<div class="min-w-36 pl-3">
			<p
				class="font-sans text-sm leading-tight font-bold whitespace-nowrap text-primary sm:text-base"
			>
				Nang Vannet
			</p>
			<p class="text-xs leading-tight whitespace-nowrap text-accent-primary">
				{t('role')}
			</p>
		</div>
	</div>

	<!-- Center: Zero-Shift Desktop Navigation Links -->
	<nav class="hidden items-center gap-1.5 md:flex lg:gap-3" aria-label="Primary navigation">
		{#each navLinks as link (link.href)}
			{@const active = page.url.pathname === link.href}
			<a
				href={resolve(link.href)}
				onclick={() => playNext()}
				class="min-w-24 rounded-lg border px-3 py-1.5 text-center text-sm leading-tight font-semibold whitespace-nowrap transition-colors {active
					? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
					: 'border-transparent text-primary hover:border-border-default/40 hover:bg-base/60 hover:text-accent-primary'}"
				aria-current={active ? 'page' : undefined}
			>
				{t(link.key)}
			</a>
		{/each}
	</nav>

	<!-- Right: Zero-Shift Controls -->
	<div class="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
		<!-- EN | 日本語 Segmented Toggle -->
		<div
			class="flex shrink-0 items-center rounded-lg border border-border-default/40 bg-base p-0.5"
			role="group"
			aria-label="Language selector"
		>
			<button
				type="button"
				onclick={() => handleToggleLang('en')}
				class="w-11 cursor-pointer rounded-md py-1 text-center text-xs leading-tight font-semibold whitespace-nowrap transition-colors {!isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={!isJapanese}
			>
				EN
			</button>
			<button
				type="button"
				onclick={() => handleToggleLang('ja')}
				class="w-11 cursor-pointer rounded-md py-1 text-center text-xs leading-tight font-semibold whitespace-nowrap transition-colors {isJapanese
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
			class="flex min-w-22 cursor-pointer items-center justify-center rounded-lg border px-2.5 py-1.5 text-xs leading-tight font-semibold whitespace-nowrap transition-colors {soundOn
				? 'border-state-success bg-state-success/20 text-primary'
				: 'border-border-default/40 bg-base text-muted hover:text-primary'}"
			aria-pressed={soundOn}
		>
			{soundOn ? t('soundOn') : t('soundOff')}
		</button>

		<!-- Exit Button -->
		<a
			href={resolve('/worlds')}
			onclick={() => playExit()}
			class="flex min-w-20 items-center justify-center rounded-lg border border-state-error bg-state-error/90 px-3 py-1.5 text-xs leading-tight font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-error"
		>
			{t('exit')}
		</a>

		<!-- Mobile Menu Toggle (< md) -->
		<button
			type="button"
			onclick={handleToggleMenu}
			class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border-default/40 bg-base text-primary transition-colors hover:border-accent-primary md:hidden"
			aria-expanded={menuOpen}
			aria-label="Toggle navigation menu"
		>
			{#if menuOpen}
				<span class="text-sm leading-none font-bold">✕</span>
			{:else}
				<span class="text-sm leading-none font-bold">☰</span>
			{/if}
		</button>
	</div>

	<!-- Mobile Navigation Popover (< md) -->
	{#if menuOpen}
		<nav
			class="absolute top-full right-3 left-3 z-50 mt-1 flex flex-col gap-1 rounded-xl border-2 border-border-default bg-surface p-2 shadow-lg md:hidden"
			aria-label="Mobile navigation"
		>
			{#each navLinks as link (link.href)}
				{@const active = page.url.pathname === link.href}
				<a
					href={resolve(link.href)}
					onclick={handleMobileNavClick}
					class="w-full rounded-lg border px-3 py-2 text-center text-sm leading-tight font-semibold whitespace-nowrap transition-colors {active
						? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
						: 'border-transparent text-primary hover:border-border-default/40 hover:bg-base/60 hover:text-accent-primary'}"
					aria-current={active ? 'page' : undefined}
				>
					{t(link.key)}
				</a>
			{/each}
		</nav>
	{/if}
</header>
