<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { i18n, t } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';
	import { AVAILABLE_WORLDS, resolveWorldInput, type WorldEntry } from '#lib/utils/worldMatcher.ts';

	let innerWidth = $state(0);
	let innerHeight = $state(0);
	let isMobileLandscape = $derived(innerWidth > 0 && Math.min(innerWidth, innerHeight) < 768);
	let isJapanese = $derived(i18n.lang === 'ja');

	let worldInput = $state('');
	let errorMessage = $state('');
	let inputElement: HTMLInputElement | undefined = $state();

	function warpToWorld(world: WorldEntry): void {
		playNext();
		errorMessage = '';
		void goto(resolve(world.route));
	}

	function handleInput(): void {
		if (errorMessage) {
			errorMessage = '';
		}
	}

	function clearSearch(): void {
		playNext();
		worldInput = '';
		errorMessage = '';
		inputElement?.focus();
	}

	function handleSubmit(event: SubmitEvent): void {
		event.preventDefault();

		const matched = resolveWorldInput(worldInput);
		if (!matched) {
			errorMessage = t('lobbyErrorInvalid');
			return;
		}

		warpToWorld(matched);
	}
</script>

<svelte:window bind:innerWidth bind:innerHeight />

<section
	class="flex h-full w-full flex-col items-center overflow-x-hidden px-3 sm:px-8 lg:px-12 {isMobileLandscape
		? 'justify-center overflow-y-hidden py-1.5'
		: 'overflow-y-auto py-6 sm:py-10'} {isJapanese ? 'font-jp' : ''}"
	aria-label={t('lobbyTitle')}
>
	<!-- Unified Growtopia Lobby Stage (Proportionally Scaled for Mobile Landscape) -->
	<div class="my-auto flex w-full max-w-5xl flex-col">
		<!-- Lobby Header -->
		<header class={isMobileLandscape ? 'mb-2 text-center' : 'mb-7 text-center'}>
			<h1
				class="flex items-center justify-center font-bold tracking-wide text-accent-gold {isMobileLandscape
					? 'h-6 text-lg'
					: 'h-11 text-3xl sm:text-4xl'}"
			>
				{t('lobbyTitle')}
			</h1>
			<p
				class="flex items-center justify-center text-muted {isMobileLandscape
					? 'mt-0.5 h-4 text-[11px]'
					: 'mt-1.5 h-6 text-sm sm:text-base'}"
			>
				{t('lobbySubtitle')}
			</p>
		</header>

		<!-- World Name Search Bar -->
		<form
			onsubmit={handleSubmit}
			novalidate
			class="mx-auto w-full {isMobileLandscape ? 'mb-1 max-w-lg' : 'mb-4 max-w-2xl'}"
		>
			<label
				for="world-search-input"
				class="flex items-center font-semibold tracking-wide text-accent-primary {isMobileLandscape
					? 'mb-1 h-3.5 text-[11px]'
					: 'mb-2 h-5 text-xs sm:text-sm'}"
			>
				{t('lobbyInputLabel')}
			</label>

			<div class="flex flex-col sm:flex-row {isMobileLandscape ? 'gap-2' : 'gap-2.5 sm:gap-3'}">
				<div class="relative min-w-0 flex-1">
					<input
						bind:this={inputElement}
						id="world-search-input"
						type="text"
						bind:value={worldInput}
						oninput={handleInput}
						placeholder={t('lobbyInputPlaceholder')}
						autocomplete="off"
						autocapitalize="characters"
						spellcheck="false"
						aria-invalid={errorMessage ? 'true' : undefined}
						aria-describedby={errorMessage ? 'world-search-error' : undefined}
						class="box-border w-full border-2 bg-surface font-sans font-bold tracking-wider text-primary uppercase shadow-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/60 placeholder:normal-case focus:outline-none {isMobileLandscape
							? 'h-8.5 rounded-lg pr-8 pl-3 text-xs'
							: 'h-12 rounded-xl pr-10 pl-4 text-base'} {errorMessage
							? 'border-state-error focus:border-state-error'
							: 'border-border-default/60 focus:border-accent-primary'}"
					/>

					{#if worldInput.length > 0}
						<button
							type="button"
							onclick={clearSearch}
							aria-label="Clear world search"
							class="absolute top-1/2 right-1.5 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-canvas/70 hover:text-primary {isMobileLandscape
								? 'h-6 w-6 text-xs'
								: 'h-8 w-8 text-sm'}"
						>
							✕
						</button>
					{/if}
				</div>

				<button
					type="submit"
					class="box-border flex shrink-0 cursor-pointer items-center justify-center border-2 border-state-success bg-state-success font-bold whitespace-nowrap text-primary shadow-sm transition-colors hover:bg-state-success/90 {isMobileLandscape
						? 'h-8.5 w-28 rounded-lg px-3 text-xs'
						: 'h-12 w-full rounded-xl px-5 text-base sm:w-44'}"
				>
					{t('lobbyEnterButton')}
				</button>
			</div>

			<!-- Pre-Reserved Validation Error Slot -->
			<div class="flex items-center {isMobileLandscape ? 'mt-1.5 h-7' : 'mt-2.5 h-11'}">
				{#if errorMessage}
					<p
						id="world-search-error"
						role="alert"
						class="flex h-full w-full items-center border border-state-error/70 bg-state-error/15 font-semibold text-primary {isMobileLandscape
							? 'rounded-lg px-2.5 text-[11px] leading-tight'
							: 'rounded-xl px-4 text-xs leading-snug sm:text-sm'}"
					>
						{errorMessage}
					</p>
				{/if}
			</div>
		</form>

		<!-- Full-Width Available Worlds Row / Grid -->
		<div class="w-full border-t border-border-default/30 {isMobileLandscape ? 'pt-2' : 'pt-6'}">
			<h2
				class="flex items-center font-bold tracking-wider text-accent-primary uppercase {isMobileLandscape
					? 'mb-1.5 h-3.5 text-[11px]'
					: 'mb-3.5 h-5 text-xs sm:text-sm'}"
			>
				{t('lobbyAvailableHeading')}
			</h2>

			<div
				class="grid {isMobileLandscape
					? 'grid-cols-5 gap-2'
					: 'grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5'}"
			>
				{#each AVAILABLE_WORLDS as world (world.id)}
					<button
						type="button"
						onclick={() => warpToWorld(world)}
						class="flex min-w-0 cursor-pointer flex-col items-start justify-start border-2 border-border-default/50 bg-surface text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent-gold hover:bg-surface/90 focus:border-accent-gold focus:outline-none {isMobileLandscape
							? 'rounded-lg px-2.5 py-2'
							: 'rounded-xl px-5 py-4.5'}"
					>
						<span
							class="font-sans leading-tight font-bold tracking-wider text-accent-gold {isMobileLandscape
								? 'text-[11px]'
								: 'text-base'}"
						>
							{world.label}
						</span>
						<span
							class="block w-full text-muted {isMobileLandscape
								? 'mt-1 h-7 text-[10px] leading-3.5'
								: 'mt-2 h-11 text-sm leading-5.5'}"
						>
							{t(world.descKey)}
						</span>
					</button>
				{/each}
			</div>
		</div>
	</div>
</section>
