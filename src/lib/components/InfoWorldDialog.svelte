<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import NpcPortrait from '#lib/components/NpcPortrait.svelte';
	import { DIALOG_CHROME } from '#lib/data/aboutData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playExit, playNext } from '#lib/utils/soundEngine.svelte.ts';

	interface Props {
		worldLabel: string;
		narratorLines: ReadonlyArray<string>;
		pageTitles?: ReadonlyArray<string>;
		advanceTick?: number;
		instantTick?: number;
		totalPages: number;
		currentPage?: number;
		showModeToggle?: boolean;
		children?: Snippet;
	}

	let {
		worldLabel,
		narratorLines,
		pageTitles = [],
		advanceTick = 0,
		instantTick = 0,
		totalPages,
		currentPage = $bindable(1),
		showModeToggle = false,
		children
	}: Props = $props();

	const WORD_SPEED_MS = 140;

	let isJapanese = $derived(i18n.lang === 'ja');
	let chrome = $derived(DIALOG_CHROME[i18n.lang]);
	let activeLine = $derived(narratorLines[currentPage - 1] ?? '');
	let activeBoardTitle = $derived(pageTitles[currentPage - 1] ?? worldLabel);

	let wordTokens = $derived.by(() => {
		if (!activeLine) return [];
		if (/\s/.test(activeLine) && !isJapanese) {
			return activeLine.match(/\S+\s*/g) ?? [activeLine];
		}
		return activeLine.match(/[^\s、。！？]+[、。！？\s]*|\S+\s*/g) ?? [activeLine];
	});

	let visibleWordCount = $state(0);
	let isTyping = $state(false);
	// On mobile-landscape, show NPC Guide first, then swap to Detail Board on tap/continue
	let mobileShowBoard = $state(false);
	let skipTypingOnce = false;
	let lastHandledTick = 0;
	let lastInstantTick = 0;

	$effect(() => {
		const totalWords = wordTokens.length;

		if (totalWords === 0) {
			visibleWordCount = 0;
			isTyping = false;
			skipTypingOnce = false;
			return;
		}

		if (skipTypingOnce) {
			skipTypingOnce = false;
			visibleWordCount = totalWords;
			isTyping = false;
			mobileShowBoard = true;
			return;
		}

		mobileShowBoard = false;
		visibleWordCount = 1;
		if (totalWords === 1) {
			isTyping = false;
			return;
		}

		isTyping = true;
		const timer = setInterval(() => {
			visibleWordCount += 1;
			if (visibleWordCount >= totalWords) {
				isTyping = false;
				clearInterval(timer);
			}
		}, WORD_SPEED_MS);

		return () => {
			clearInterval(timer);
		};
	});

	function completeTyping(): void {
		if (!isTyping) return;
		visibleWordCount = wordTokens.length;
		isTyping = false;
	}

	function stepForward(): void {
		if (isTyping) {
			playNext();
			completeTyping();
			return;
		}

		// On mobile-landscape, if NPC just finished speaking, reveal the Detail Board first
		if (
			!mobileShowBoard &&
			window.matchMedia('(max-height: 500px) and (orientation: landscape)').matches
		) {
			playNext();
			mobileShowBoard = true;
			return;
		}

		if (!isFinalPage) {
			playNext();
			currentPage += 1;
		}
	}

	$effect(() => {
		if (advanceTick === 0 || advanceTick === lastHandledTick) return;
		lastHandledTick = advanceTick;
		stepForward();
	});

	$effect(() => {
		if (instantTick === 0 || instantTick === lastInstantTick) return;
		lastInstantTick = instantTick;
		skipTypingOnce = true;
		visibleWordCount = wordTokens.length;
		isTyping = false;
		mobileShowBoard = true;
	});

	let displayedNarration = $derived(wordTokens.slice(0, visibleWordCount).join(''));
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
			if (!isFirstPage) {
				event.preventDefault();
				handleBack();
			}
			return;
		}

		if (event.key === 'ArrowRight') {
			if (!isFinalPage) {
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

	function goToPage(page: number, skipTyping = true): void {
		if (page < 1 || page > totalPages || page === currentPage) return;
		playNext();
		skipTypingOnce = skipTyping;
		currentPage = page;
	}

	function handleBack(): void {
		if (isFirstPage) return;
		playNext();
		skipTypingOnce = true;
		currentPage -= 1;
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

<div
	class="flex w-full max-w-5xl flex-col items-stretch select-none mobile-landscape:max-w-2xl {isJapanese
		? 'font-jp'
		: ''}"
>
	<!-- TOP: Castle Timber & Stone NPC Guide Banner (Hidden on mobile-landscape once Detail Board is active) -->
	<section
		aria-label="{chrome.npcName} Speech"
		class="relative mt-4 mb-4 w-full rounded-2xl border-2 border-[#C8964E] bg-[#262D38]/95 p-4 pb-5 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-sm min-[1440px]:mb-6 sm:p-5 sm:pb-6 mobile-landscape:mt-6 mobile-landscape:mb-0 mobile-landscape:p-3.5 mobile-landscape:pb-5 {mobileShowBoard
			? 'mobile-landscape:hidden'
			: ''}"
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
				class="absolute -top-4.5 right-16 flex items-center rounded-lg border-2 border-[#C8964E] bg-[#3B2415] p-0.5 shadow-md min-[1440px]:right-4 sm:right-20 mobile-landscape:-top-3.5 mobile-landscape:right-3"
				role="tablist"
				aria-label="Content View Mode"
			>
				<button
					type="button"
					role="tab"
					aria-selected={!isFinalPage}
					onclick={() => goToPage(1, false)}
					class="min-w-20 cursor-pointer rounded-md px-3 py-0.5 text-center text-xs font-bold whitespace-nowrap transition-colors sm:min-w-24 sm:text-sm mobile-landscape:min-w-16 mobile-landscape:px-2 mobile-landscape:text-[11px] {!isFinalPage
						? 'bg-[#8C5A32] text-white shadow-sm'
						: 'text-slate-300 hover:text-[#F5D08A]'}"
				>
					{chrome.storyTab}
				</button>
				<button
					type="button"
					role="tab"
					aria-selected={isFinalPage}
					onclick={() => goToPage(totalPages, true)}
					class="min-w-20 cursor-pointer rounded-md px-3 py-0.5 text-center text-xs font-bold whitespace-nowrap transition-colors sm:min-w-24 sm:text-sm mobile-landscape:min-w-16 mobile-landscape:px-2 mobile-landscape:text-[11px] {isFinalPage
						? 'bg-[#8C5A32] text-white shadow-sm'
						: 'text-slate-300 hover:text-[#F5D08A]'}"
				>
					{chrome.summaryTab}
				</button>
			</div>
		{/if}

		<!-- NPC Portrait Component + Word-by-Word Speech -->
		<div class="flex items-center gap-4 pt-1 mobile-landscape:gap-3">
			<div
				class="h-18 w-18 shrink-0 overflow-hidden rounded-xl border-2 border-[#A46E3E] bg-[#1A2029] p-1 shadow-inner sm:h-22 sm:w-22 mobile-landscape:h-16 mobile-landscape:w-16"
			>
				<NpcPortrait talking={isTyping} />
			</div>

			<p
				class="h-14 flex-1 overflow-hidden text-base leading-relaxed font-semibold text-slate-100 sm:h-15 sm:text-lg mobile-landscape:h-14 mobile-landscape:text-sm"
			>
				{displayedNarration}{#if isTyping}<span
						class="ml-0.5 inline-block h-4.5 w-1.5 animate-pulse bg-[#E5B567] align-middle"
						aria-hidden="true"
					></span>{/if}
			</p>
		</div>

		<!-- Bottom-Center Animated RPG "Tap or click anywhere to skip / continue" Pill -->
		{#if isTyping || !isFinalPage || !mobileShowBoard}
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

	<!-- BOTTOM: Castle Detail Board (On mobile-landscape, only shows once mobileShowBoard is true) -->
	{#if !isTyping}
		<section
			data-no-advance
			aria-label={activeBoardTitle}
			class="flex w-full cursor-default flex-col overflow-hidden rounded-2xl border-2 border-[#C8964E] bg-[#262D38]/95 shadow-[0_16px_40px_rgba(0,0,0,0.7)] backdrop-blur-sm mobile-landscape:mt-3 {!mobileShowBoard
				? 'mobile-landscape:hidden'
				: ''}"
		>
			<!-- Castle Oak Beam Header Bar ("◆ SECTION TITLE ◆" + compact Story/Summary toggle on mobile-landscape) -->
			<div
				class="relative flex shrink-0 items-center justify-center border-b border-[#C8964E]/60 bg-[#4A2E1B] px-4 py-2 mobile-landscape:justify-between mobile-landscape:py-1.5"
			>
				<h2
					class="text-center text-xs font-bold tracking-widest text-[#F5D08A] uppercase sm:text-sm mobile-landscape:text-left mobile-landscape:text-[11px]"
				>
					◆ {activeBoardTitle} ◆
				</h2>

				<!-- {#if showModeToggle}
					<div
						class="hidden items-center rounded-md border border-[#C8964E] bg-[#3B2415] p-0.5 mobile-landscape:flex"
						role="tablist"
						aria-label="Mobile Content View Mode"
					>
						<button
							type="button"
							role="tab"
							aria-selected={!isFinalPage}
							onclick={() => goToPage(1, false)}
							class="cursor-pointer rounded px-2 py-0.5 text-[10px] font-bold transition-colors {!isFinalPage
								? 'bg-[#8C5A32] text-white'
								: 'text-slate-300'}"
						>
							{chrome.storyTab}
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={isFinalPage}
							onclick={() => goToPage(totalPages, true)}
							class="cursor-pointer rounded px-2 py-0.5 text-[10px] font-bold transition-colors {isFinalPage
								? 'bg-[#8C5A32] text-white'
								: 'text-slate-300'}"
						>
							{chrome.summaryTab}
						</button>
					</div>
				{/if} -->
			</div>

			<!-- Fixed-Height Detail Content Area (Full room on mobile-landscape since NPC box hides!) -->
			<div
				class="h-92 scrollbar-none overflow-y-auto px-6 py-5 text-left text-base sm:h-104 sm:px-7 mobile-landscape:h-52 mobile-landscape:px-4 mobile-landscape:py-2.5 mobile-landscape:text-xs tablet-landscape:h-76 [&::-webkit-scrollbar]:hidden"
			>
				{@render children?.()}
			</div>

			<!-- Consistent 3-Column Footer Bar: Left Back | Locked-Center Diamond Pips | Right Next or Restart/Done -->
			<footer
				class="grid shrink-0 grid-cols-3 items-center border-t border-[#C8964E]/45 bg-[#1E242E]/95 px-5 py-2.5 sm:px-7 mobile-landscape:px-3.5 mobile-landscape:py-1"
			>
				<!-- Column 1 (Left): Back Button -->
				<div class="flex items-center justify-start">
					<button
						type="button"
						onclick={handleBack}
						disabled={isFirstPage}
						class="min-w-24 cursor-pointer rounded-lg bg-[#262D38] px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-slate-100 transition-colors hover:bg-[#3B2415] hover:text-[#F5D08A] sm:min-w-26 sm:text-sm mobile-landscape:min-w-15 mobile-landscape:rounded-md mobile-landscape:px-2.5 mobile-landscape:py-0.5 mobile-landscape:text-[11px] {isFirstPage
							? 'pointer-events-none invisible'
							: ''}"
					>
						◀ {chrome.back}
					</button>
				</div>

				<!-- Column 2 (Center): Diamond Page Indicator Dots -->
				<div class="flex items-center justify-center">
					<div
						class="flex items-center gap-2.5 mobile-landscape:gap-2"
						aria-label="Page {currentPage} of {totalPages}"
					>
						{#each Array.from({ length: totalPages }, (_, idx) => idx + 1) as pageNum (pageNum)}
							<button
								type="button"
								onclick={() => goToPage(pageNum)}
								aria-label="Go to page {pageNum}"
								class="h-3 w-3 rotate-45 cursor-pointer transition-transform hover:scale-125 mobile-landscape:h-2 mobile-landscape:w-2 {pageNum ===
								currentPage
									? 'bg-[#E5B567] shadow-[0_0_8px_rgba(229,181,103,0.85)]'
									: 'bg-slate-600 hover:bg-slate-400'}"
							></button>
						{/each}
					</div>
				</div>

				<!-- Column 3 (Right): Next on pages 1..N-1; Restart (multi-page) + Done on Final Page -->
				<div class="flex items-center justify-end gap-2 mobile-landscape:gap-1.5">
					{#if !isFinalPage}
						<button
							type="button"
							onclick={stepForward}
							class="min-w-24 cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-emerald-500 sm:min-w-26 sm:text-sm mobile-landscape:min-w-15 mobile-landscape:rounded-md mobile-landscape:px-2.5 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
						>
							{chrome.next} ▶
						</button>
					{:else}
						{#if totalPages > 1}
							<button
								type="button"
								onclick={handleRestart}
								class="min-w-22 cursor-pointer rounded-lg bg-[#5C3820] px-3 py-1.5 text-center text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-[#7C5232] sm:min-w-24 sm:text-sm mobile-landscape:min-w-14 mobile-landscape:rounded-md mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
							>
								{chrome.restart} ↺
							</button>
						{/if}
						<button
							type="button"
							onclick={handleDone}
							class="min-w-22 cursor-pointer rounded-lg bg-emerald-600 px-3.5 py-1.5 text-center text-xs font-bold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-emerald-500 sm:min-w-24 sm:text-sm mobile-landscape:min-w-14 mobile-landscape:rounded-md mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
						>
							{chrome.done} ✓
						</button>
					{/if}
				</div>
			</footer>
		</section>
	{/if}
</div>
