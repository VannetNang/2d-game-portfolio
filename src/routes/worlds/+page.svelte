<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { i18n, t } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';
	import { AVAILABLE_WORLDS, resolveWorldInput, type WorldEntry } from '#lib/utils/worldMatcher.ts';

	let isJapanese = $derived(i18n.lang === 'ja');

	let worldInput = $state('');
	let hasError = $state(false);
	let errorMessage = $derived(hasError ? t('lobbyErrorInvalid') : '');
	let inputElement: HTMLInputElement | undefined = $state();

	function warpToWorld(world: WorldEntry): void {
		playNext();
		hasError = false;
		void goto(resolve(world.route));
	}

	function handleInput(): void {
		if (hasError) {
			hasError = false;
		}
	}

	function clearSearch(): void {
		playNext();
		worldInput = '';
		hasError = false;
		inputElement?.focus();
	}

	function handleSubmit(event: SubmitEvent): void {
		event.preventDefault();

		const matched = resolveWorldInput(worldInput);
		if (!matched) {
			hasError = true;
			return;
		}

		warpToWorld(matched);
	}
</script>

<section
	class="flex h-full w-full flex-col items-center overflow-x-hidden overflow-y-auto px-3 py-6 sm:px-8 sm:py-10 lg:px-12 mobile-landscape:justify-center mobile-landscape:overflow-y-hidden mobile-landscape:py-1.5 {isJapanese
		? 'font-jp'
		: ''}"
	aria-label={t('lobbyTitle')}
>
	<!-- Unified Growtopia Lobby Stage (Pure CSS Scaling — Zero Hydration Flash) -->
	<div class="my-auto flex w-full max-w-5xl flex-col">
		<!-- Lobby Header -->
		<header class="mb-7 text-center mobile-landscape:mb-2">
			<h1
				class="flex h-11 items-center justify-center text-3xl font-bold tracking-wide text-accent-gold sm:text-4xl mobile-landscape:h-6 mobile-landscape:text-lg"
			>
				{t('lobbyTitle')}
			</h1>
			<p
				class="mt-1.5 flex h-6 items-center justify-center text-sm text-muted sm:text-base mobile-landscape:mt-0.5 mobile-landscape:h-4 mobile-landscape:text-[11px]"
			>
				{t('lobbySubtitle')}
			</p>
		</header>

		<!-- World Name Search Bar -->
		<form
			onsubmit={handleSubmit}
			novalidate
			class="mx-auto mb-4 w-full max-w-2xl mobile-landscape:mb-1 mobile-landscape:max-w-lg"
		>
			<label
				for="world-search-input"
				class="mb-2 flex h-5 items-center text-xs font-semibold tracking-wide text-accent-primary sm:text-sm mobile-landscape:mb-1 mobile-landscape:h-3.5 mobile-landscape:text-[11px]"
			>
				{t('lobbyInputLabel')}
			</label>

			<div
				class="flex flex-col gap-2.5 sm:flex-row sm:gap-3 mobile-landscape:flex-row mobile-landscape:gap-2"
			>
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
						class="box-border h-12 w-full rounded-xl border-2 bg-surface pr-10 pl-4 font-sans text-base font-bold tracking-wider text-primary uppercase shadow-sm placeholder:font-normal placeholder:tracking-normal placeholder:text-muted/60 placeholder:normal-case focus:outline-none mobile-landscape:h-8.5 mobile-landscape:rounded-lg mobile-landscape:pr-8 mobile-landscape:pl-3 {errorMessage
							? 'border-state-error focus:border-state-error'
							: 'border-border-default/60 focus:border-accent-primary'}"
					/>

					{#if worldInput.length > 0}
						<button
							type="button"
							onclick={clearSearch}
							aria-label="Clear world search"
							class="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-sm text-muted transition-colors hover:bg-canvas/70 hover:text-primary mobile-landscape:h-6 mobile-landscape:w-6 mobile-landscape:text-xs"
						>
							✕
						</button>
					{/if}
				</div>

				<button
					type="submit"
					class="box-border flex h-12 w-full shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-state-success bg-state-success px-5 text-base font-bold whitespace-nowrap text-primary shadow-sm transition-colors hover:bg-state-success/90 sm:w-44 mobile-landscape:h-8.5 mobile-landscape:w-28 mobile-landscape:rounded-lg mobile-landscape:px-3 mobile-landscape:text-xs"
				>
					{t('lobbyEnterButton')}
				</button>
			</div>

			<!-- Pre-Reserved Validation Error Slot -->
			<div class="mt-2.5 flex h-11 items-center mobile-landscape:mt-1.5 mobile-landscape:h-7">
				{#if errorMessage}
					<p
						id="world-search-error"
						role="alert"
						class="flex h-full w-full items-center rounded-xl border border-state-error/70 bg-state-error/15 px-4 text-xs leading-snug font-semibold text-primary sm:text-sm mobile-landscape:rounded-lg mobile-landscape:px-2.5 mobile-landscape:text-[11px] mobile-landscape:leading-tight"
					>
						{errorMessage}
					</p>
				{/if}
			</div>
		</form>

		<!-- Full-Width Available Worlds Row / Grid -->
		<div class="w-full border-t border-border-default/30 pt-6 mobile-landscape:pt-2">
			<h2
				class="mb-3.5 flex h-5 items-center text-xs font-bold tracking-wider text-accent-primary uppercase sm:text-sm mobile-landscape:mb-1.5 mobile-landscape:h-3.5 mobile-landscape:text-[11px]"
			>
				{t('lobbyAvailableHeading')}
			</h2>

			<div
				class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mobile-landscape:grid-cols-5 mobile-landscape:gap-2"
			>
				{#each AVAILABLE_WORLDS as world (world.id)}
					<button
						type="button"
						onclick={() => warpToWorld(world)}
						class="flex min-w-0 cursor-pointer flex-col items-start justify-start rounded-xl border-2 border-border-default/50 bg-surface px-5 py-4.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent-gold hover:bg-surface/90 focus:border-accent-gold focus:outline-none mobile-landscape:rounded-lg mobile-landscape:px-2.5 mobile-landscape:py-2"
					>
						<span
							class="font-sans text-base leading-tight font-bold tracking-wider text-accent-gold mobile-landscape:text-[11px]"
						>
							{world.label}
						</span>
						<span
							class="mt-2 block h-11 w-full text-sm leading-5.5 text-muted mobile-landscape:mt-1 mobile-landscape:h-7 mobile-landscape:text-[10px] mobile-landscape:leading-3.5"
						>
							{t(world.descKey)}
						</span>
					</button>
				{/each}
			</div>
		</div>
	</div>
</section>
