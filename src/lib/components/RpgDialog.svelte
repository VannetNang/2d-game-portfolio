<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import NpcPortrait from '#lib/components/NpcPortrait.svelte';
	import { DIALOG_CHROME, type DialogViewMode } from '#lib/data/aboutData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playExit, playNext } from '#lib/utils/soundEngine.svelte.ts';

	interface Props {
		worldLabel: string;
		line: string;
		totalPages: number;
		currentPage?: number;
		viewMode?: DialogViewMode;
		/** Title of the pop-up window. The window is hidden when empty. */
		windowTitle?: string;
		/** Optional NPC artwork; falls back to the built-in pixel guide */
		portraitSrc?: string;
		children?: Snippet;
	}

	let {
		worldLabel,
		line,
		totalPages,
		currentPage = $bindable(1),
		viewMode = $bindable<DialogViewMode>('story'),
		windowTitle = '',
		portraitSrc = '',
		children
	}: Props = $props();

	const TYPE_SPEED_MS = 22;

	let isJapanese = $derived(i18n.lang === 'ja');
	let chrome = $derived(DIALOG_CHROME[i18n.lang]);
	let isSummary = $derived(viewMode === 'summary');
	let isFirstPage = $derived(currentPage <= 1);
	let isFinalPage = $derived(currentPage >= totalPages);
	let showEndChoices = $derived(isSummary || isFinalPage);

	let typedLength = $state(0);
	let isTyping = $derived(typedLength < line.length);

	$effect(() => {
		const target = line;
		typedLength = 0;

		const timer = setInterval(() => {
			typedLength += 1;
			if (typedLength >= target.length) clearInterval(timer);
		}, TYPE_SPEED_MS);

		return () => clearInterval(timer);
	});

	function completeTyping(): void {
		typedLength = line.length;
	}

	/** First press finishes the sentence, second press turns the page */
	function advance(): void {
		if (isTyping) {
			completeTyping();
			return;
		}
		if (showEndChoices) return;
		playNext();
		currentPage += 1;
	}

	function back(): void {
		if (isSummary || isFirstPage) return;
		playNext();
		currentPage -= 1;
	}

	function setMode(mode: DialogViewMode): void {
		if (viewMode === mode) return;
		playNext();
		viewMode = mode;
	}

	function replay(): void {
		playNext();
		viewMode = 'story';
		currentPage = 1;
	}

	function leave(): void {
		playExit();
		void goto(resolve('/worlds'));
	}

	function handleBoxClick(event: MouseEvent): void {
		if ((event.target as HTMLElement).closest('button, a')) return;
		advance();
	}

	function handleKeydown(event: KeyboardEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.isContentEditable || target?.closest('input, textarea, select')) return;

		if (event.key === 'ArrowRight' && !showEndChoices) {
			event.preventDefault();
			advance();
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			back();
		} else if (event.key === 'Enter' || event.key === ' ') {
			// Focused buttons keep their normal behaviour
			if (target?.closest('button, a')) return;
			event.preventDefault();
			if (!event.repeat) advance();
		}
	}

	const tabs: ReadonlyArray<{ id: DialogViewMode; en: string; ja: string }> = [
		{ id: 'story', en: 'Story', ja: 'ストーリー' },
		{ id: 'summary', en: 'Summary', ja: 'まとめ' }
	];

	const choiceClass =
		'cursor-pointer rounded-md border-2 px-3 py-1 text-sm font-bold whitespace-nowrap text-primary transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-accent-gold sm:text-base mobile-landscape:py-0.5 mobile-landscape:text-xs';
</script>

<svelte:window onkeydown={handleKeydown} />

<div
	class="pointer-events-none absolute inset-0 z-20 flex flex-col gap-3 p-3 select-none sm:p-5 mobile-landscape:gap-1.5 mobile-landscape:p-2 {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- Top HUD: Story / Summary tabs -->
	<div class="flex shrink-0 justify-end">
		<div
			class="pointer-events-auto flex gap-1 rounded-lg border-2 border-border-default bg-canvas/90 p-1"
			role="tablist"
			aria-label={worldLabel}
		>
			{#each tabs as tab (tab.id)}
				<button
					type="button"
					role="tab"
					aria-selected={viewMode === tab.id}
					onclick={() => setMode(tab.id)}
					class="min-w-24 cursor-pointer rounded-md px-3 py-1 text-sm font-bold transition-colors sm:text-base mobile-landscape:min-w-20 mobile-landscape:py-0.5 mobile-landscape:text-xs {viewMode ===
					tab.id
						? 'bg-action-secondary text-primary'
						: 'text-muted hover:text-primary'}"
				>
					{isJapanese ? tab.ja : tab.en}
				</button>
			{/each}
		</div>
	</div>

	<!-- Everything below starts right of the character standing at the door -->
	<div class="flex min-h-0 flex-1 flex-col justify-end gap-6 pl-[21%] mobile-landscape:gap-4">
		<!-- Pop-up game window -->
		<div class="flex min-h-0 flex-1 items-end justify-center">
			{#if windowTitle}
				{#key windowTitle}
					<section
						class="game-window pointer-events-auto flex max-h-full w-full max-w-3xl flex-col rounded-xl border-4 border-double border-border-default bg-surface/95 shadow-2xl"
						aria-label={windowTitle}
					>
						<h2
							class="shrink-0 border-b-2 border-border-default/40 bg-canvas/80 px-4 py-1.5 text-center text-sm font-bold tracking-widest text-accent-gold uppercase sm:text-base mobile-landscape:py-0.5 mobile-landscape:text-xs"
						>
							◆ {windowTitle} ◆
						</h2>
						<div class="min-h-0 overflow-y-auto p-3 sm:p-4 mobile-landscape:p-2">
							{@render children?.()}
						</div>
					</section>
				{/key}
			{/if}
		</div>

		<!-- Bottom RPG dialogue box -->
		<!-- svelte-ignore a11y_click_events_have_key_events -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			onclick={handleBoxClick}
			class="pointer-events-auto relative mx-auto flex w-full max-w-5xl shrink-0 cursor-pointer gap-3 rounded-xl border-4 border-double border-border-default bg-canvas/95 p-3 pt-5 shadow-2xl sm:gap-4 sm:p-4 sm:pt-6 mobile-landscape:gap-2 mobile-landscape:p-2 mobile-landscape:pt-3"
		>
			<!-- Name tag -->
			<span
				class="absolute -top-4 left-4 rounded-md border-2 border-border-default bg-surface px-3 py-0.5 text-sm font-bold text-accent-gold sm:text-base mobile-landscape:-top-3 mobile-landscape:text-xs"
			>
				{chrome.npcName}
			</span>

			<div
				class="h-20 w-20 shrink-0 self-center overflow-hidden rounded-lg border-2 border-border-default sm:h-28 sm:w-28 mobile-landscape:h-16 mobile-landscape:w-16"
			>
				{#if portraitSrc}
					<img src={portraitSrc} alt="" class="h-full w-full object-cover" />
				{:else}
					<NpcPortrait talking={isTyping} />
				{/if}
			</div>

			<div class="flex min-w-0 flex-1 flex-col justify-between gap-2 mobile-landscape:gap-1">
				<p class="sr-only" aria-live="polite">{line}</p>
				<p
					class="min-h-18 text-base leading-relaxed font-semibold text-primary sm:min-h-16 sm:text-lg mobile-landscape:min-h-9 mobile-landscape:text-xs"
					aria-hidden="true"
				>
					{line.slice(0, typedLength)}{#if isTyping}<span class="text-accent-gold">▌</span>{/if}
				</p>

				<div class="flex flex-wrap items-center justify-between gap-2">
					{#if showEndChoices}
						<div class="ml-auto flex flex-wrap justify-end gap-2">
							{#if !isSummary}
								<button
									type="button"
									onclick={() => setMode('summary')}
									class="{choiceClass} border-accent-primary bg-action-secondary"
								>
									▸ {isJapanese ? 'まとめを読む' : 'Read summary'}
								</button>
							{/if}
							<button
								type="button"
								onclick={replay}
								class="{choiceClass} border-border-default/50 bg-surface"
							>
								↺ {chrome.restart}
							</button>
							<button
								type="button"
								onclick={leave}
								class="{choiceClass} border-state-success bg-state-success"
							>
								✓ {chrome.done}
							</button>
						</div>
					{:else}
						<button
							type="button"
							onclick={back}
							class="{choiceClass} border-border-default/50 bg-surface {isFirstPage
								? 'invisible'
								: ''}"
						>
							◀ {chrome.back}
						</button>

						<!-- Story progress -->
						<div class="flex gap-1.5" role="img" aria-label="{currentPage} / {totalPages}">
							{#each { length: totalPages }, index (index)}
								<span
									class="h-2 w-2 rotate-45 {index < currentPage ? 'bg-accent-gold' : 'bg-muted/30'}"
								></span>
							{/each}
						</div>

						<button
							type="button"
							onclick={advance}
							class="{choiceClass} border-state-success bg-state-success"
						>
							{isJapanese ? '次へ' : 'Next'}
							<span class="inline-block {isTyping ? '' : 'animate-bounce'}">▼</span>
						</button>
					{/if}
				</div>
			</div>
		</div>
	</div>
</div>

<style>
	.game-window {
		animation: window-pop 0.22s ease-out;
	}

	@keyframes window-pop {
		from {
			opacity: 0;
			transform: translateY(12px) scale(0.96);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.game-window {
			animation: none;
		}
	}
</style>
