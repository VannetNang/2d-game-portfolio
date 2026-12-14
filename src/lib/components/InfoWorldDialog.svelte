<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { DIALOG_CHROME, type DialogViewMode } from '#lib/data/aboutData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playExit, playNext } from '#lib/utils/soundEngine.svelte.ts';

	interface Props {
		worldLabel: string;
		narratorLines: ReadonlyArray<string>;
		pageTitles?: ReadonlyArray<string>;
		summaryTitle?: string;
		summaryNarratorLine?: string;
		advanceTick?: number;
		totalPages: number;
		currentPage?: number;
		viewMode?: DialogViewMode;
		showModeToggle?: boolean;
		children?: Snippet;
	}

	let {
		worldLabel,
		narratorLines,
		pageTitles = [],
		summaryTitle = 'SUMMARY',
		summaryNarratorLine = '',
		advanceTick = 0,
		totalPages,
		currentPage = $bindable(1),
		viewMode = $bindable<DialogViewMode>('story'),
		showModeToggle = false,
		children
	}: Props = $props();

	let isJapanese = $derived(i18n.lang === 'ja');
	let chrome = $derived(DIALOG_CHROME[i18n.lang]);
	let isSummaryMode = $derived(showModeToggle && viewMode === 'summary');
	let activeLine = $derived(
		isSummaryMode && summaryNarratorLine
			? summaryNarratorLine
			: (narratorLines[currentPage - 1] ?? '')
	);
	let activeBoardTitle = $derived(
		isSummaryMode ? summaryTitle : (pageTitles[currentPage - 1] ?? worldLabel)
	);

	let typedLength = $state(0);
	let isTyping = $state(false);
	let lastHandledTick = 0;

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
		}, 20);

		return () => {
			clearInterval(timer);
		};
	});

	function completeTyping(): void {
		if (!isTyping) return;
		typedLength = activeLine.length;
		isTyping = false;
	}

	function stepForward(): void {
		if (isTyping) {
			playNext();
			completeTyping();
			return;
		}

		if (!isFinalPage && !isSummaryMode) {
			playNext();
			currentPage += 1;
		}
	}

	$effect(() => {
		if (advanceTick === 0 || advanceTick === lastHandledTick) return;
		lastHandledTick = advanceTick;
		stepForward();
	});

	let displayedNarration = $derived(activeLine.slice(0, typedLength));
	let isFirstPage = $derived(currentPage <= 1);
	let isFinalPage = $derived(currentPage >= totalPages);

	function handleWindowKeydown(event: KeyboardEvent): void {
		const target = event.target as HTMLElement | null;
		if (
			target &&
			(target.tagName === 'INPUT' ||
				target.tagName === 'TEXTAREA' ||
				target.tagName === 'SELECT' ||
				target.isContentEditable)
		) {
			return;
		}

		if (event.key === 'ArrowLeft') {
			if (!isFirstPage && !isSummaryMode) {
				event.preventDefault();
				handleBack();
			}
			return;
		}

		if (event.key === 'ArrowRight') {
			if (!isFinalPage && !isSummaryMode) {
				event.preventDefault();
				stepForward();
			}
			return;
		}

		if (event.key === 'Enter' || event.key === ' ') {
			if (target && (target.tagName === 'BUTTON' || target.tagName === 'A')) {
				return;
			}
			event.preventDefault();
			stepForward();
		}
	}

	function setMode(mode: DialogViewMode): void {
		if (viewMode === mode) return;
		playNext();
		viewMode = mode;
	}

	function goToPage(page: number): void {
		if (isSummaryMode || page === currentPage || page < 1 || page > totalPages) return;
		playNext();
		currentPage = page;
	}

	function handleBack(): void {
		if (isFirstPage) return;
		playNext();
		currentPage -= 1;
	}

	function handleRestart(): void {
		playNext();
		viewMode = 'story';
		currentPage = 1;
	}

	function handleDone(): void {
		playExit();
		void goto(resolve('/worlds'));
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<div
	class="flex w-full max-w-5xl flex-col items-stretch select-none mobile-landscape:max-w-4xl {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- TOP: Castle Timber & Stone NPC Guide Banner (Narration + Tap/Click Prompt Only) -->
	<section
		aria-label="{chrome.npcName} Speech"
		class="relative mt-4 w-full rounded-2xl border-2 border-[#C8964E] bg-[#262D38]/95 p-4 pb-5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:p-5 sm:pb-6 mobile-landscape:mt-2.5 mobile-landscape:p-2.5 mobile-landscape:pb-4"
	>
		<!-- Floating Top-Left Timber Nameplate ("NPC Guide") -->
		<div
			class="absolute -top-4 left-4 rounded-lg border-2 border-[#C8964E] bg-[#4A2E1B] px-3.5 py-0.5 shadow-md mobile-landscape:-top-3.5 mobile-landscape:px-2.5"
		>
			<span class="text-xs font-bold tracking-wide text-[#F5D08A] sm:text-sm">
				{chrome.npcName}
			</span>
		</div>

		<!-- Floating Top-Right Timber Mode Toggle ("Story | Summary") -->
		{#if showModeToggle}
			<div
				class="absolute -top-4.5 right-4 flex items-center rounded-lg border-2 border-[#C8964E] bg-[#3B2415] p-0.5 shadow-md mobile-landscape:-top-3.5"
				role="tablist"
				aria-label="Content View Mode"
			>
				<button
					type="button"
					role="tab"
					aria-selected={viewMode === 'story'}
					onclick={() => setMode('story')}
					class="min-w-20 cursor-pointer rounded-md px-3 py-0.5 text-center text-xs font-bold whitespace-nowrap transition-colors sm:min-w-24 sm:text-sm mobile-landscape:min-w-16 mobile-landscape:px-2 mobile-landscape:text-[11px] {viewMode ===
					'story'
						? 'bg-[#8C5A32] text-white shadow-sm'
						: 'text-slate-300 hover:text-[#F5D08A]'}"
				>
					{chrome.storyTab}
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={viewMode === 'summary'}
					onclick={() => setMode('summary')}
					class="min-w-20 cursor-pointer rounded-md px-3 py-0.5 text-center text-xs font-bold whitespace-nowrap transition-colors sm:min-w-24 sm:text-sm mobile-landscape:min-w-16 mobile-landscape:px-2 mobile-landscape:text-[11px] {viewMode ===
					'summary'
						? 'bg-[#8C5A32] text-white shadow-sm'
						: 'text-slate-300 hover:text-[#F5D08A]'}"
				>
					{chrome.summaryTab}
				</button>
			</div>
		{/if}

		<!-- NPC Portrait + Typewriter Speech -->
		<div class="flex items-center gap-4 pt-1 mobile-landscape:gap-2.5">
			<div
				class="flex h-18 w-18 shrink-0 items-center justify-center rounded-xl border-2 border-[#A46E3E] bg-[#1A2029] shadow-inner sm:h-22 sm:w-22 mobile-landscape:h-14 mobile-landscape:w-14"
				aria-hidden="true"
			>
				<svg
					viewBox="0 0 16 16"
					class="h-14 w-14 sm:h-18 sm:w-18 mobile-landscape:h-11 mobile-landscape:w-11"
				>
					<rect x="4" y="1" width="8" height="2" fill="#5C3820" />
					<rect x="3" y="3" width="10" height="2" fill="#7C5232" />
					<rect x="2" y="5" width="2" height="6" fill="#5C3820" />
					<rect x="12" y="5" width="2" height="6" fill="#5C3820" />
					<rect x="4" y="5" width="8" height="5" fill="#F6D0B0" />
					<rect x="5" y="6" width="2" height="2" fill="#1E242E" />
					<rect x="9" y="6" width="2" height="2" fill="#1E242E" />
					<rect x="7" y="6" width="2" height="1" fill="#4A2E1B" />
					<rect x="4" y="9" width="8" height="3" fill="#E2E8F0" />
					<rect x="5" y="12" width="6" height="1" fill="#CBD5E1" />
					<rect x="7" y="10" width="2" height="1" fill="#475569" />
					<rect x="2" y="13" width="12" height="3" fill="#4A2E1B" />
					<rect x="7" y="13" width="2" height="3" fill="#E5B567" />
				</svg>
			</div>

			<p
				class="h-14 flex-1 overflow-hidden text-base leading-relaxed font-semibold text-slate-100 sm:h-15 sm:text-lg mobile-landscape:h-10 mobile-landscape:text-xs"
			>
				{displayedNarration}{#if isTyping}<span
						class="ml-0.5 inline-block h-4.5 w-1.5 animate-pulse bg-[#E5B567] align-middle"
						aria-hidden="true"
					></span>{/if}
			</p>
		</div>

		<!-- Bottom-Center Animated RPG "Tap or click anywhere to skip / continue" Pill -->
		{#if isTyping || (!isFinalPage && !isSummaryMode)}
			<div
				class="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[#C8964E]/80 bg-[#3B2415] px-3.5 py-0.5 shadow-md"
			>
				<span
					class="block animate-pulse text-[11px] font-bold tracking-wide whitespace-nowrap text-[#F5D08A] sm:text-xs"
				>
					{isTyping ? chrome.tapToSkip : chrome.tapToContinue}
				</span>
			</div>
		{/if}
	</section>

	<!-- BOTTOM: Castle Detail Board (Locked position & width; reveals content once NPC finishes typing) -->
	{#if !isTyping}
		<section
			data-no-advance
			aria-label={activeBoardTitle}
			class="mt-3 flex w-full cursor-default flex-col overflow-hidden rounded-2xl border-2 border-[#C8964E] bg-[#262D38]/95 shadow-[0_16px_40px_rgba(0,0,0,0.7)] backdrop-blur-sm mobile-landscape:mt-2"
		>
			<!-- Castle Oak Beam Header Bar ("◆ SECTION TITLE ◆") -->
			<div
				class="flex shrink-0 items-center justify-center border-b border-[#C8964E]/60 bg-[#4A2E1B] px-4 py-2 mobile-landscape:py-1.5"
			>
				<h2
					class="text-center text-xs font-bold tracking-widest text-[#F5D08A] uppercase sm:text-sm mobile-landscape:text-[11px]"
				>
					◆ {activeBoardTitle} ◆
				</h2>
			</div>

			<!-- Fixed-Height Detail Content Area (starts top-left, consistent across all pages) -->
			<div
				class="h-92 overflow-y-auto px-6 py-5 text-left text-base sm:h-104 sm:px-7 mobile-landscape:h-38 mobile-landscape:px-4 mobile-landscape:py-3 mobile-landscape:text-xs tablet-landscape:h-76"
			>
				{@render children?.()}
			</div>

			<!-- Consistent 3-Column Footer Bar: Left Back | Locked-Center Diamond Pips | Right Restart/Done -->
			<footer
				class="grid shrink-0 grid-cols-3 items-center border-t border-[#C8964E]/45 bg-[#1E242E]/95 px-5 py-2.5 sm:px-7 mobile-landscape:px-4 mobile-landscape:py-1.5"
			>
				<!-- Column 1 (Left): Back Button (Hidden on Page 1 & Summary, preserves exact column width) -->
				<div class="flex items-center justify-start">
					<button
						type="button"
						onclick={handleBack}
						disabled={isFirstPage || isSummaryMode}
						class="min-w-24 cursor-pointer rounded-lg border border-[#7C5232] bg-[#262D38] px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-slate-100 transition-colors hover:border-[#C8964E] hover:bg-[#3B2415] sm:min-w-26 sm:text-sm mobile-landscape:min-w-18 mobile-landscape:py-1 {isFirstPage ||
						isSummaryMode
							? 'pointer-events-none invisible'
							: ''}"
					>
						◀ {chrome.back}
					</button>
				</div>

				<!-- Column 2 (Center): Diamond Page Indicator Dots (Always dead-center in the exact same spot) -->
				<div class="flex items-center justify-center">
					{#if isSummaryMode}
						<span
							class="rounded-md border border-[#7C5232] bg-[#1A2029] px-3 py-0.5 font-sans text-xs font-bold text-[#F5D08A] sm:text-sm"
						>
							1 / 1
						</span>
					{:else}
						<div class="flex items-center gap-2.5" aria-label="Page {currentPage} of {totalPages}">
							{#each Array.from({ length: totalPages }, (_, idx) => idx + 1) as pageNum (pageNum)}
								<button
									type="button"
									onclick={() => goToPage(pageNum)}
									aria-label="Go to page {pageNum}"
									class="h-3 w-3 rotate-45 cursor-pointer transition-transform hover:scale-125 {pageNum ===
									currentPage
										? 'bg-[#E5B567] shadow-[0_0_8px_rgba(229,181,103,0.85)]'
										: 'bg-slate-600 hover:bg-slate-400'}"
								></button>
							{/each}
						</div>
					{/if}
				</div>

				<!-- Column 3 (Right): Restart + Done on Final Page / Summary Mode (Invisible placeholder on Pages 1..3) -->
				<div class="flex items-center justify-end gap-2">
					{#if isFinalPage || isSummaryMode}
						<button
							type="button"
							onclick={handleRestart}
							class="min-w-22 cursor-pointer rounded-lg border border-[#A46E3E] bg-[#5C3820] px-3 py-1.5 text-center text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-[#7C5232] sm:min-w-24 sm:text-sm mobile-landscape:min-w-18 mobile-landscape:py-1"
						>
							{chrome.restart} ↺
						</button>
						<button
							type="button"
							onclick={handleDone}
							class="min-w-22 cursor-pointer rounded-lg border border-emerald-400/70 bg-emerald-600 px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-emerald-500 sm:min-w-24 sm:text-sm mobile-landscape:min-w-18 mobile-landscape:py-1"
						>
							{chrome.done} ✓
						</button>
					{/if}
				</div>
			</footer>
		</section>
	{/if}
</div>
