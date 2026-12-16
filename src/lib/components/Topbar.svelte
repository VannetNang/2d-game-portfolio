<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';
	import TopbarEyeToggle from '#lib/components/TopbarEyeToggle.svelte';
	import { i18n, t, toggleLang, type TranslationKey } from '#lib/stores/i18n.svelte.ts';
	import {
		getSoundEnabled,
		playExit,
		playNext,
		toggleSound
	} from '#lib/utils/soundEngine.svelte.ts';
	import { writeTopbarOpenCookie } from '#lib/utils/topbarCookie.ts';

	type NavRoute = '/' | '/about' | '/projects' | '/experiences' | '/contact';

	interface Props {
		initialOpen?: boolean;
	}

	let { initialOpen = true }: Props = $props();

	const navLinks: ReadonlyArray<{ href: NavRoute; key: TranslationKey }> = [
		{ href: '/', key: 'home' },
		{ href: '/about', key: 'about' },
		{ href: '/projects', key: 'projects' },
		{ href: '/experiences', key: 'experiences' },
		{ href: '/contact', key: 'contact' }
	];

	let topbarOpen = $state(untrack(() => initialOpen));
	let menuOpen = $state(false);
	let soundOn = $derived(getSoundEnabled());
	let isJapanese = $derived(i18n.lang === 'ja');
	let isLobby = $derived(page.url.pathname === '/worlds');

	function handleToggleTopbar(): void {
		topbarOpen = !topbarOpen;
		writeTopbarOpenCookie(topbarOpen);
		if (!topbarOpen) {
			menuOpen = false;
		}
		playNext();
	}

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

<svelte:window onkeydown={handleMenuKeydown} />

<!-- Floating Closed-Eye Pill when Topbar is collapsed on Mobile / Tablet -->
{#if !topbarOpen}
	<TopbarEyeToggle open={false} variant="floating" ontoggle={handleToggleTopbar} />
{/if}

<header
	class="fixed inset-x-0 top-0 z-50 h-18 w-full shrink-0 items-center justify-between border-b-2 border-border-default/30 bg-surface/95 px-4 shadow-lg backdrop-blur-xs min-[1440px]:relative min-[1440px]:inset-auto min-[1440px]:z-40 min-[1440px]:bg-surface min-[1440px]:shadow-none sm:px-6 lg:px-8 mobile-landscape:h-14 mobile-landscape:px-3 {topbarOpen
		? 'flex'
		: 'hidden min-[1440px]:flex'} {isJapanese ? 'font-jp' : ''}"
>
	<!-- Left: Static Identity Block (Non-Clickable, No Sound) -->
	<div class="flex shrink-0 items-center select-none">
		<div
			class="flex aspect-square h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border-2 border-accent-gold/70 bg-canvas mobile-landscape:h-8 mobile-landscape:w-8"
			aria-hidden="true"
		>
			<span
				class="font-sans text-sm font-bold tracking-wider text-accent-gold mobile-landscape:text-xs"
			>
				NV
			</span>
		</div>
		<div class="w-44 pl-3.5 sm:w-48 mobile-landscape:w-30 mobile-landscape:pl-2">
			<p
				class="font-sans text-base leading-tight font-bold whitespace-nowrap text-primary sm:text-lg mobile-landscape:text-sm"
			>
				Nang Vannet
			</p>
			<p
				class="text-sm leading-tight whitespace-nowrap text-accent-primary mobile-landscape:text-xs"
			>
				{t('role')}
			</p>
		</div>
	</div>

	<!-- Center: Fixed-Width Zero-Shift Desktop Navigation Links (>= 1440px, hidden on mobile-landscape) -->
	<nav
		class="hidden items-center gap-2 min-[1440px]:flex mobile-landscape:hidden"
		aria-label="Primary navigation"
	>
		{#each navLinks as link (link.href)}
			{@const active = page.url.pathname === link.href}
			<a
				href={resolve(link.href)}
				onclick={() => playNext()}
				class="flex h-10 w-30 items-center justify-center rounded-lg border px-3 text-base leading-none font-semibold whitespace-nowrap transition-colors {active
					? 'border-accent-primary bg-accent-primary/20 text-accent-gold'
					: 'border-transparent text-primary hover:border-border-default/40 hover:bg-canvas/60 hover:text-accent-primary'}"
				aria-current={active ? 'page' : undefined}
			>
				{t(link.key)}
			</a>
		{/each}
	</nav>

	<!-- Right: Fixed Desktop Width (456px = w-48 + w-32 + w-24 + 2*gap-4.5) + justify-end -->
	<div
		class="flex shrink-0 items-center justify-end gap-3 min-[1440px]:w-114 sm:gap-4.5 mobile-landscape:w-auto mobile-landscape:gap-2"
	>
		<!-- EN | 日本語 Segmented Toggle -->
		<div
			class="box-border flex h-10 shrink-0 items-center gap-1 rounded-lg border border-border-default/50 bg-canvas mobile-landscape:h-8 mobile-landscape:gap-0.5"
			role="group"
			aria-label="Language selector"
		>
			<button
				type="button"
				onclick={() => handleToggleLang('en')}
				class="flex h-full w-24 cursor-pointer items-center justify-center rounded-md text-base leading-none font-semibold whitespace-nowrap transition-colors mobile-landscape:w-15 mobile-landscape:text-xs {!isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={!isJapanese}
			>
				EN
			</button>
			<button
				type="button"
				onclick={() => handleToggleLang('ja')}
				class="flex h-full w-24 cursor-pointer items-center justify-center rounded-md text-base leading-none font-semibold whitespace-nowrap transition-colors mobile-landscape:w-15 mobile-landscape:text-xs {isJapanese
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
			class="box-border flex h-10 w-32 shrink-0 cursor-pointer items-center justify-center rounded-lg border px-3.5 text-base leading-none font-semibold whitespace-nowrap transition-colors mobile-landscape:h-8 mobile-landscape:w-22 mobile-landscape:px-2 mobile-landscape:text-xs {soundOn
				? 'border-state-success bg-state-success/20 text-primary'
				: 'border-border-default/50 bg-canvas text-muted hover:text-primary'}"
			aria-pressed={soundOn}
		>
			{soundOn ? t('soundOn') : t('soundOff')}
		</button>

		<!-- Exit Button (Hidden in /worlds Lobby; Controls Slide Flush Right via justify-end) -->
		{#if !isLobby}
			<button
				type="button"
				onclick={handleExit}
				class="box-border flex h-10 w-24 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-state-error px-3.5 text-base leading-none font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-error/90 mobile-landscape:h-8 mobile-landscape:w-15 mobile-landscape:px-2 mobile-landscape:text-xs"
			>
				{t('exit')}
			</button>
		{/if}

		<!-- Menu Toggle (< 1440px or mobile-landscape) -->
		<button
			type="button"
			onclick={handleToggleMenu}
			class="box-border flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-default/50 bg-canvas text-base text-primary transition-colors hover:border-accent-primary min-[1440px]:hidden mobile-landscape:flex mobile-landscape:h-8 mobile-landscape:w-8 mobile-landscape:text-xs"
			aria-expanded={menuOpen}
			aria-label="Toggle navigation menu"
		>
			{#if menuOpen}
				<span class="leading-none font-bold">✕</span>
			{:else}
				<span class="leading-none font-bold">☰</span>
			{/if}
		</button>

		<!-- Open-Eye Toggle (< 1440px -> tap to collapse Topbar back down) -->
		<TopbarEyeToggle open={true} variant="inline" ontoggle={handleToggleTopbar} />
	</div>

	<!-- Compact Navigation Popover (< 1440px or mobile-landscape: 3 columns x 2 rows) -->
	{#if menuOpen}
		<nav
			class="absolute top-full right-4 left-4 z-50 mt-2 flex flex-col gap-1.5 rounded-xl border-2 border-border-default bg-surface p-2.5 shadow-lg min-[1440px]:hidden sm:right-6 sm:left-auto sm:w-64 mobile-landscape:right-3 mobile-landscape:left-3 mobile-landscape:mt-1.5 mobile-landscape:grid mobile-landscape:w-auto mobile-landscape:grid-cols-3 mobile-landscape:gap-1.5 mobile-landscape:p-2"
			aria-label="Mobile and tablet navigation"
		>
			{#each navLinks as link (link.href)}
				{@const active = page.url.pathname === link.href}
				<a
					href={resolve(link.href)}
					onclick={handleMobileNavClick}
					class="w-full rounded-lg border px-4 py-2.5 text-center text-base leading-tight font-semibold whitespace-nowrap transition-colors mobile-landscape:px-2 mobile-landscape:py-2 mobile-landscape:text-xs {active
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
