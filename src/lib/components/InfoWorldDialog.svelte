<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { DIALOG_CHROME } from '#lib/data/aboutData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playExit, playNext } from '#lib/utils/soundEngine.svelte.ts';

	interface Props {
		worldLabel: string;
		narratorLines: ReadonlyArray<string>;
		totalPages: number;
		currentPage?: number;
		children?: Snippet;
	}

	let {
		worldLabel,
		narratorLines,
		totalPages,
		currentPage = $bindable(1),
		children
	}: Props = $props();

	let isJapanese = $derived(i18n.lang === 'ja');
	let chrome = $derived(DIALOG_CHROME[i18n.lang]);
	let activeLine = $derived(narratorLines[currentPage - 1] ?? '');

	let typedLength = $state(0);
	let isTyping = $state(false);

	$effect(() => {
		const target = activeLine;
		typedLength = 0;

		if (target.length === 0) {
			isTyping = false;
			return;
		}

		isTyping = true;
		const timer = setInterval(() => {
			typedLength += 1;
			if (typedLength >= target.length) {
				isTyping = false;
				clearInterval(timer);
			}
		}, 22);

		return () => {
			clearInterval(timer);
		};
	});

	let displayedNarration = $derived(activeLine.slice(0, typedLength));
	let isFirstPage = $derived(currentPage <= 1);
	let isFinalPage = $derived(currentPage >= totalPages);

	function completeTyping(): void {
		if (!isTyping) return;
		typedLength = activeLine.length;
		isTyping = false;
	}

	function handleCardClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea')) return;
		completeTyping();
	}

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (!isTyping) return;
		if (event.key !== 'Enter' && event.key !== ' ') return;

		const target = event.target as HTMLElement | null;
		if (
			target &&
			(target.tagName === 'BUTTON' ||
				target.tagName === 'A' ||
				target.tagName === 'INPUT' ||
				target.tagName === 'TEXTAREA' ||
				target.tagName === 'SELECT' ||
				target.isContentEditable)
		) {
			return;
		}

		event.preventDefault();
		completeTyping();
	}

	function handleBack(): void {
		if (isFirstPage) return;
		playNext();
		currentPage -= 1;
	}

	function handleSkip(): void {
		if (isFinalPage) return;
		playNext();
		currentPage = totalPages;
	}

	function handleNext(): void {
		if (isFinalPage) return;
		playNext();
		currentPage += 1;
	}

	function handleRestart(): void {
		playNext();
		currentPage = 1;
	}

	function handleDone(): void {
		playExit();
		void goto(resolve('/worlds'));
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	onclick={handleCardClick}
	aria-label="{worldLabel} Dialogue"
	class="flex w-full max-w-3xl flex-col rounded-2xl border-2 border-border-default bg-surface/95 shadow-2xl backdrop-blur-sm select-none mobile-landscape:max-w-2xl {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- Header Bar: NPC Guide Avatar + Name + World Badge | Page Counter Pill -->
	<header
		class="flex shrink-0 items-center justify-between border-b border-border-default/30 px-4 py-2.5 mobile-landscape:px-3 mobile-landscape:py-1.5 sm:px-5"
	>
		<div class="flex items-center gap-2.5">
			<!-- Illustrated NPC Guide Avatar Badge -->
			<div
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-accent-gold/80 bg-canvas mobile-landscape:h-7 mobile-landscape:w-7"
				aria-hidden="true"
			>
				<svg viewBox="0 0 24 24" class="h-6 w-6 mobile-landscape:h-5 mobile-landscape:w-5">
					<rect x="6" y="4" width="12" height="4" rx="1" fill="#181C24" />
					<rect x="6" y="7" width="12" height="9" rx="1.5" fill="#F6D0B0" />
					<rect x="8.5" y="10" width="2" height="2.2" fill="#0F172A" />
					<rect x="13.5" y="10" width="2" height="2.2" fill="#0F172A" />
					<rect x="10" y="13.5" width="4" height="1" fill="#9A5B47" />
					<rect x="5" y="16.5" width="14" height="5" rx="1" fill="#1D2D44" />
					<rect x="11" y="16.5" width="2" height="4.5" fill="#4CC9F0" />
				</svg>
			</div>

			<div class="flex items-center gap-2">
				<span class="text-sm font-bold whitespace-nowrap text-accent-gold sm:text-base">
					{chrome.npcName}
				</span>
				<span
					class="rounded-lg border border-accent-primary/50 bg-canvas px-2 py-0.5 text-[11px] font-bold tracking-wider whitespace-nowrap text-accent-primary uppercase"
				>
					{worldLabel}
				</span>
			</div>
		</div>

		<!-- Universal N / Total Page Counter Pill -->
		<span
			class="shrink-0 rounded-lg border border-border-default/40 bg-canvas px-2.5 py-1 font-sans text-xs font-bold whitespace-nowrap text-primary"
		>
			{currentPage} / {totalPages}
		</span>
	</header>

	<!-- Narrator Typewriter Box (Fixed Height for Zero Layout Shift) -->
	<div
		class="shrink-0 border-b border-border-default/20 bg-canvas/55 px-4 py-2.5 mobile-landscape:px-3 mobile-landscape:py-1.5 sm:px-5"
	>
		<p
			class="h-12 overflow-hidden text-xs leading-relaxed text-primary mobile-landscape:h-9 mobile-landscape:text-[11px] sm:h-14 sm:text-sm"
		>
			{displayedNarration}{#if isTyping}<span
					class="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-accent-gold align-middle"
					aria-hidden="true"
				></span>{/if}
		</p>
	</div>

	<!-- Fixed-Height Scrollable Page Content Area -->
	<div
		class="h-60 overflow-y-auto px-4 py-3 mobile-landscape:h-34 mobile-landscape:px-3 mobile-landscape:py-2 sm:h-68 sm:px-5 tablet-landscape:h-60"
	>
		{@render children?.()}
	</div>

	<!-- Footer Controls -->
	<footer
		class="flex shrink-0 items-center justify-between border-t border-border-default/30 px-4 py-2.5 mobile-landscape:px-3 mobile-landscape:py-1.5 sm:px-5"
	>
		<!-- Bottom-Left: Back -->
		<button
			type="button"
			onclick={handleBack}
			disabled={isFirstPage}
			class="min-w-22 cursor-pointer rounded-lg border border-border-default/45 bg-canvas px-3 py-1.5 text-center text-xs font-bold whitespace-nowrap text-primary transition-colors hover:border-accent-primary mobile-landscape:min-w-18 mobile-landscape:py-1 sm:min-w-24 sm:text-sm {isFirstPage
				? 'pointer-events-none invisible'
				: ''}"
		>
			◀ {chrome.back}
		</button>

		<!-- Bottom-Right: Skip + Next (or Restart + Done on final page) -->
		<div class="flex items-center gap-2">
			{#if !isFinalPage}
				<button
					type="button"
					onclick={handleSkip}
					class="min-w-20 cursor-pointer rounded-lg border border-action-secondary bg-action-secondary/85 px-3 py-1.5 text-center text-xs font-bold whitespace-nowrap text-primary transition-colors hover:bg-action-secondary mobile-landscape:min-w-18 mobile-landscape:py-1 sm:min-w-22 sm:text-sm"
				>
					{chrome.skip}
				</button>
				<button
					type="button"
					onclick={handleNext}
					class="min-w-22 cursor-pointer rounded-lg border border-state-success bg-state-success px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-success/90 mobile-landscape:min-w-18 mobile-landscape:py-1 sm:min-w-24 sm:text-sm"
				>
					{chrome.next} ▶
				</button>
			{:else}
				<button
					type="button"
					onclick={handleRestart}
					class="min-w-22 cursor-pointer rounded-lg border border-action-secondary bg-action-secondary/85 px-3 py-1.5 text-center text-xs font-bold whitespace-nowrap text-primary transition-colors hover:bg-action-secondary mobile-landscape:min-w-18 mobile-landscape:py-1 sm:min-w-24 sm:text-sm"
				>
					{chrome.restart} ↺
				</button>
				<button
					type="button"
					onclick={handleDone}
					class="min-w-22 cursor-pointer rounded-lg border border-state-success bg-state-success px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-primary transition-colors hover:bg-state-success/90 mobile-landscape:min-w-18 mobile-landscape:py-1 sm:min-w-24 sm:text-sm"
				>
					{chrome.done} ✓
				</button>
			{/if}
		</div>
	</footer>
</section>
