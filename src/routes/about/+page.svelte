<script lang="ts">
	import InfoWorldDialog from '#lib/components/InfoWorldDialog.svelte';
	import LanguageFlagBadge from '#lib/components/LanguageFlagBadge.svelte';
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import SkillBadge from '#lib/components/SkillBadge.svelte';
	import SkillProgressCard from '#lib/components/SkillProgressCard.svelte';
	import {
		ABOUT_EDUCATION,
		ABOUT_INTERESTS,
		ABOUT_LANGUAGES,
		ABOUT_NARRATOR_LINES,
		ABOUT_PAGE_TITLES,
		ABOUT_PROFILE,
		ABOUT_SKILL_CATEGORIES,
		DIALOG_CHROME,
		type SkillCategoryId
	} from '#lib/data/aboutData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';

	const DOOR_PLAYER_X = 228;
	const DOOR_PLAYER_Y = 824;

	/** Scale up character a bit without affecting HOME Character */
	const CHAR_SCALE = 1.2;
	const leftPct = `${(DOOR_PLAYER_X / 1600) * 100}%`;
	const topPct = `${(DOOR_PLAYER_Y / 900) * 100}%`;

	let advanceTick = $state(0);
	let currentPage = $state(1);
	let activeCategory = $state<SkillCategoryId>('frontend');

	let lang = $derived(i18n.lang);
	let chrome = $derived(DIALOG_CHROME[lang]);
	let narratorLines = $derived(ABOUT_NARRATOR_LINES[lang]);
	let pageTitles = $derived(ABOUT_PAGE_TITLES[lang]);
	let selectedCategory = $derived(
		ABOUT_SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) ?? ABOUT_SKILL_CATEGORIES[0]
	);

	function selectCategory(categoryId: SkillCategoryId): void {
		if (activeCategory === categoryId) return;
		playNext();
		activeCategory = categoryId;
	}

	function handleStageClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea, [data-no-advance]')) return;
		advanceTick += 1;
	}
</script>

<svelte:head>
	<title>About | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/about-bg.jpeg" fetchpriority="high" />
</svelte:head>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	onclick={handleStageClick}
	class="relative flex h-full w-full cursor-pointer items-end justify-start overflow-hidden bg-canvas select-none"
	aria-label="About World Stage"
>
	<!--
- Desktop (1440px+): full-bleed h-full w-full (100% room, zero sidebars)
- Tablet (<1440px): aspect-video w-[125%] (80% zoom, zero aspect distortion)
- Mobile Landscape: aspect-video w-[154%] (65% zoom, zero aspect distortion)
	-->
	<div
		class="pointer-events-none relative aspect-video w-[125%] shrink-0 translate-x-[-4%] min-[1440px]:aspect-auto min-[1440px]:h-full min-[1440px]:w-full min-[1440px]:translate-x-0 mobile-landscape:w-[154%] mobile-landscape:translate-x-[-6%]"
	>
		<img
			src="/images/about-bg.jpeg"
			alt="Medieval RPG Study Room"
			decoding="sync"
			fetchpriority="high"
			class="block h-full w-full object-fill"
		/>

		<!-- Scaled wrapper anchored at the floor threshold so height & width grow upward from the feet -->
		<div
			class="absolute inset-0"
			style:transform="scale({CHAR_SCALE})"
			style:transform-origin="{leftPct}
			{topPct}"
		>
			<PlayerCharacter x={DOOR_PLAYER_X} y={DOOR_PLAYER_Y} facing="right" animState="idle" />
		</div>
	</div>

	<!-- Castle NPC Guide Banner (Top) + Detail Board (Below) -->
	<div
		class="absolute inset-x-0 top-0 z-20 flex justify-center px-4 pt-6 min-[1440px]:pt-12 sm:px-8 sm:pt-8 mobile-landscape:px-14 mobile-landscape:pt-3"
	>
		<InfoWorldDialog
			worldLabel={chrome.worldLabel}
			{narratorLines}
			{pageTitles}
			{advanceTick}
			totalPages={4}
			showModeToggle={true}
			bind:currentPage
		>
			{#if currentPage === 4}
				<!-- Summary View (Final Story Page & Summary Tab) -->
				<div class="flex flex-col gap-3 mobile-landscape:gap-1.5">
					<!-- Row 1: Name on left + Software Developer on right + Education below -->
					<div class="flex flex-col gap-1.5 pb-1 mobile-landscape:gap-0.5 mobile-landscape:pb-0.5">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<h3 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
								{ABOUT_PROFILE.name[lang]}
							</h3>
							<span class="text-base font-bold text-slate-100 mobile-landscape:text-[11px]">
								{ABOUT_PROFILE.role[lang]}
							</span>
						</div>

						<!-- Education Summary Rows -->
						<div class="flex flex-col gap-0.5">
							{#each ABOUT_EDUCATION as edu (edu.id)}
								<div class="flex flex-wrap items-baseline justify-between gap-2">
									<span class="text-base font-medium text-slate-200 mobile-landscape:text-[11px]">
										{edu.school[lang]}
									</span>
									<span
										class="font-sans text-base font-semibold text-[#E5B567] mobile-landscape:text-[11px]"
									>
										{edu.period}
									</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Categorized Brand Badges + Languages Row at Bottom -->
					<div class="flex flex-col gap-2.5 mobile-landscape:gap-1.5">
						{#each ABOUT_SKILL_CATEGORIES as category (category.id)}
							<div
								class="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-0 mobile-landscape:gap-1"
							>
								<span
									class="w-48 shrink-0 text-base font-bold whitespace-nowrap text-[#F5D08A] sm:w-46 sm:text-lg mobile-landscape:w-28 mobile-landscape:text-xs"
								>
									{category.label[lang]}:
								</span>
								<div class="flex flex-1 flex-wrap items-center gap-2 mobile-landscape:gap-1.5">
									{#each category.skills as skill (skill.id)}
										<SkillBadge name={skill.name} iconKey={skill.iconKey} />
									{/each}
								</div>
							</div>
						{/each}

						<!-- Languages Row (Aligned Under Deployment) -->
						<div
							class="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-0 mobile-landscape:gap-1"
						>
							<span
								class="w-48 shrink-0 text-base font-bold whitespace-nowrap text-[#F5D08A] sm:w-46 sm:text-lg mobile-landscape:w-28 mobile-landscape:text-xs"
							>
								{ABOUT_PROFILE.languagesHeading[lang]}:
							</span>
							<div class="flex flex-1 flex-wrap items-center gap-2 mobile-landscape:gap-1.5">
								{#each ABOUT_LANGUAGES as language (language.id)}
									<LanguageFlagBadge
										flagKey={language.flagKey}
										name={language.name[lang]}
										level={language.levelLabel[lang]}
									/>
								{/each}
							</div>
						</div>
					</div>
				</div>
			{:else if currentPage === 1}
				<!-- Story Page 1: Profile & Background -->
				<div class="flex flex-col gap-5 mobile-landscape:gap-2.5">
					<!-- Section 1: Name + Role on Row 1, Description (Left) + Phnom Penh, Cambodia (Bottom-Right) on Row 2 -->
					<div class="flex flex-col gap-2.5 mobile-landscape:gap-1">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<h3 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
								{ABOUT_PROFILE.name[lang]}
							</h3>
							<span class="text-base font-bold text-slate-100 mobile-landscape:text-[11px]">
								{ABOUT_PROFILE.role[lang]}
							</span>
						</div>

						<div
							class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6 mobile-landscape:gap-1"
						>
							<p
								class="max-w-2xl text-base leading-relaxed text-slate-200 mobile-landscape:text-[11px] mobile-landscape:leading-snug"
							>
								{ABOUT_PROFILE.bio[lang]}
							</p>
							<span
								class="shrink-0 self-end text-base font-bold text-[#E5B567] mobile-landscape:text-[11px]"
							>
								📍 {ABOUT_PROFILE.location[lang]}
							</span>
						</div>
					</div>

					<!-- Section 2: Outside of Coding -->
					<div class="flex flex-col gap-2.5 mobile-landscape:gap-1.5">
						<h4 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
							{ABOUT_PROFILE.interestsHeading[lang]}
						</h4>
						<div class="flex flex-wrap items-center gap-2.5 mobile-landscape:gap-1.5">
							{#each ABOUT_INTERESTS as interest (interest.id)}
								<span
									class="inline-flex items-center gap-2 rounded-md bg-[#1A2029]/85 px-3.5 py-1.5 text-base font-semibold text-slate-100 mobile-landscape:gap-1.5 mobile-landscape:px-2.5 mobile-landscape:py-1 mobile-landscape:text-[11px]"
								>
									<span aria-hidden="true">{interest.icon}</span>
									<span>{interest.label[lang]}</span>
								</span>
							{/each}
						</div>
					</div>

					<!-- Section 3: Languages -->
					<div class="flex flex-col gap-2.5 mobile-landscape:gap-1.5">
						<h4 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
							{ABOUT_PROFILE.languagesHeading[lang]}
						</h4>
						<div class="flex flex-wrap items-center gap-2.5 mobile-landscape:gap-1.5">
							{#each ABOUT_LANGUAGES as language (language.id)}
								<LanguageFlagBadge
									flagKey={language.flagKey}
									name={language.name[lang]}
									level={language.levelLabel[lang]}
								/>
							{/each}
						</div>
					</div>
				</div>
			{:else if currentPage === 2}
				<!-- Story Page 2: Education & Pathway -->
				<div class="flex flex-col divide-y divide-[#7C5232]/50">
					{#each ABOUT_EDUCATION as edu (edu.id)}
						<div class="py-3.5 first:pt-1 last:pb-1 mobile-landscape:py-2">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<h3 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
									{edu.school[lang]}
								</h3>
								<span
									class="rounded-md bg-[#3B2415] px-3 py-1 font-sans text-base font-bold text-[#F5D08A] mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
								>
									{edu.period}
								</span>
							</div>
							<p
								class="mt-1 text-base leading-relaxed font-medium text-slate-200 mobile-landscape:mt-0.5 mobile-landscape:text-[11px]"
							>
								{edu.program[lang]}
							</p>
						</div>
					{/each}
				</div>
			{:else}
				<!-- Story Page 3: Categorized Tech Stack -->
				<div class="flex flex-col gap-3 min-[1440px]:gap-4 mobile-landscape:gap-2">
					<div class="flex flex-wrap gap-2 min-[1440px]:gap-2.5 mobile-landscape:gap-1.5">
						{#each ABOUT_SKILL_CATEGORIES as category (category.id)}
							{@const isSelected = category.id === activeCategory}
							<button
								type="button"
								onclick={() => selectCategory(category.id)}
								class="cursor-pointer rounded-lg px-3.5 py-1.5 text-sm font-bold whitespace-nowrap transition-all min-[1440px]:rounded-xl min-[1440px]:px-5 min-[1440px]:py-2.5 min-[1440px]:text-lg sm:text-base mobile-landscape:rounded-md mobile-landscape:px-2.5 mobile-landscape:py-1 mobile-landscape:text-[11px] {isSelected
									? 'bg-[#8C5A32] text-white shadow-md'
									: 'bg-[#1A2029]/90 text-slate-300 hover:bg-[#3B2415] hover:text-[#F5D08A]'}"
							>
								{category.label[lang]}
							</button>
						{/each}
					</div>

					<div
						class="grid grid-cols-2 gap-2.5 min-[1440px]:gap-3 sm:grid-cols-3 mobile-landscape:gap-2"
					>
						{#each selectedCategory.skills as skill (skill.id)}
							<SkillProgressCard
								name={skill.name}
								iconKey={skill.iconKey}
								percent={skill.percent}
							/>
						{/each}
					</div>
				</div>
			{/if}
		</InfoWorldDialog>
	</div>
</section>
