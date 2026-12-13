<script lang="ts">
	import { onMount } from 'svelte';
	import { i18n, t, toggleLang, type TranslationKey } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';

	type MobileOS = 'ios' | 'android';

	let mobileOS = $state<MobileOS>('android');
	let innerWidth = $state(0);

	let isTablet = $derived(innerWidth >= 768);
	let isJapanese = $derived(i18n.lang === 'ja');

	onMount(() => {
		const ua = navigator.userAgent;
		const isIosUa = /iPad|iPhone|iPod/i.test(ua);
		const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
		if (isIosUa || isIpadOs) {
			mobileOS = 'ios';
		}
	});

	let stepKeys = $derived<ReadonlyArray<TranslationKey>>(
		mobileOS === 'ios'
			? ['rotateIosStep1', 'rotateIosStep2', 'rotateIosStep3']
			: ['rotateAndroidStep1', 'rotateAndroidStep2', 'rotateAndroidStep3']
	);

	function handleToggleLang(targetLang: 'en' | 'ja'): void {
		if (i18n.lang === targetLang) return;
		toggleLang();
		playNext();
	}
</script>

<svelte:window bind:innerWidth />

<section
	class="flex h-dvh w-full flex-col items-center justify-between overflow-hidden bg-canvas px-4 py-4 text-primary md:px-8 md:py-7 {isJapanese
		? 'font-jp'
		: ''}"
	aria-label={t('rotateTitle')}
>
	<!-- Top Right Language Toggle (Matches Topbar Dimensions) -->
	<div class="flex w-full max-w-sm justify-end md:max-w-md">
		<div
			class="box-border flex h-10 shrink-0 items-center gap-1 rounded-lg border border-border-default/50 bg-surface p-0.5 md:h-11"
			role="group"
			aria-label="Language selector"
		>
			<button
				type="button"
				onclick={() => handleToggleLang('en')}
				class="flex h-full w-20 cursor-pointer items-center justify-center rounded-md text-sm leading-none font-semibold whitespace-nowrap transition-colors md:w-22 {!isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={!isJapanese}
			>
				EN
			</button>
			<button
				type="button"
				onclick={() => handleToggleLang('ja')}
				class="flex h-full w-20 cursor-pointer items-center justify-center rounded-md text-sm leading-none font-semibold whitespace-nowrap transition-colors md:w-22 {isJapanese
					? 'bg-action-secondary text-primary'
					: 'text-muted hover:text-primary'}"
				aria-pressed={isJapanese}
			>
				日本語
			</button>
		</div>
	</div>

	<!-- Center Rotation Card (Scales cleanly from Phone to Tablet/iPad) -->
	<div
		class="flex w-full max-w-sm flex-col items-center rounded-2xl border-2 border-border-default/50 bg-surface p-6 text-center shadow-xl md:max-w-md md:p-8"
	>
		<!-- Animated Portrait -> Landscape Device Icon (Phone vs Tablet Silhouette) -->
		<div
			class="mb-4 flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-accent-gold/70 bg-canvas text-accent-primary shadow-inner md:mb-6 md:h-28 md:w-28"
			aria-hidden="true"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 48 48"
				fill="none"
				stroke="currentColor"
				stroke-width="2.5"
				stroke-linecap="round"
				stroke-linejoin="round"
				class="h-20 w-20 md:h-24 md:w-24"
			>
				<!-- Subtle Curved Rotation Hint Arrow -->
				<path d="M10 16a14 14 0 0 1 14-8" class="text-accent-gold/60" />
				<path d="M10 11v5h5" class="text-accent-gold/60" />

				<!-- Animated Device Rotating Vertical -> Horizontal -->
				<g class="device-rotate-anim">
					{#if isTablet}
						<!-- Wider 4:3 Tablet / iPad Silhouette -->
						<rect x="13" y="9" width="22" height="30" rx="3" />
						<circle cx="24" cy="12.5" r="0.9" fill="currentColor" />
						<line x1="21" y1="35.5" x2="27" y2="35.5" />
					{:else}
						<!-- Compact Phone Silhouette -->
						<rect x="16" y="10" width="16" height="28" rx="3" />
						<line x1="22" y1="14" x2="26" y2="14" />
						<circle cx="24" cy="34" r="1" fill="currentColor" />
					{/if}
				</g>
			</svg>
		</div>

		<!-- Tightly Grouped Header + Description -->
		<div class="w-full">
			<h1
				class="flex min-h-8 items-center justify-center text-lg leading-snug font-bold text-accent-gold md:text-2xl"
			>
				{t('rotateTitle')}
			</h1>
			<p
				class="mt-1 flex min-h-11 items-center justify-center text-xs leading-relaxed text-muted md:mt-2 md:text-sm"
			>
				{t('rotateSubtitle')}
			</p>
		</div>

		<!-- Clearly Separated How-To-Rotate Steps -->
		<div
			class="mt-6 w-full rounded-xl border border-border-default/30 bg-canvas p-3.5 text-left md:mt-7 md:p-5"
		>
			<p
				class="mb-2.5 text-sm leading-tight font-bold tracking-wide text-accent-primary md:mb-3.5 md:text-base"
			>
				{t('rotateStepsLabel')}
			</p>
			<ol class="flex flex-col gap-2 text-xs leading-snug text-primary md:gap-3 md:text-sm">
				{#each stepKeys as stepKey, idx (stepKey)}
					<li class="flex min-h-8 items-center gap-2.5 md:gap-3">
						<span
							class="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-action-secondary/30 text-xs leading-none font-bold text-accent-gold md:h-6 md:w-6 md:text-sm"
						>
							{idx + 1}
						</span>
						<span>{t(stepKey)}</span>
					</li>
				{/each}
			</ol>
		</div>
	</div>

	<div class="h-4 md:h-6" aria-hidden="true"></div>
</section>

<style>
	.device-rotate-anim {
		transform-box: fill-box;
		transform-origin: center;
		animation: rotateDeviceToLandscape 2.6s ease-in-out infinite;
	}

	@keyframes rotateDeviceToLandscape {
		0%,
		20% {
			transform: rotate(0deg);
		}
		55%,
		85% {
			transform: rotate(-90deg);
		}
		100% {
			transform: rotate(0deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.device-rotate-anim {
			animation: none;
			transform: rotate(-90deg);
		}
	}
</style>
