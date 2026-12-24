<script lang="ts">
	import InfoWorldDialog from '#lib/components/InfoWorldDialog.svelte';
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import SkillBadge from '#lib/components/SkillBadge.svelte';
	import {
		EXPERIENCES_CHROME,
		EXPERIENCES_NARRATOR_LINES,
		EXPERIENCES_PAGE_TITLES,
		WORK_EXPERIENCES
	} from '#lib/data/experiencesData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';

	const DOOR_PLAYER_X = 220;
	const DOOR_PLAYER_Y = 858;

	const CHAR_SCALE = 1.2;
	const leftPct = `${(DOOR_PLAYER_X / 1600) * 100}%`;
	const topPct = `${(DOOR_PLAYER_Y / 900) * 100}%`;

	let advanceTick = $state(0);
	let instantTick = $state(0);
	let currentPage = $state(1);

	let lang = $derived(i18n.lang);
	let expChrome = $derived(EXPERIENCES_CHROME[lang]);
	let narratorLines = $derived(EXPERIENCES_NARRATOR_LINES[lang]);
	let pageTitles = $derived(EXPERIENCES_PAGE_TITLES[lang]);
	let activeExperience = $derived(WORK_EXPERIENCES[currentPage - 1] ?? WORK_EXPERIENCES[0]);

	function handleStageClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea, [data-no-advance]')) return;
		advanceTick += 1;
	}

	function inspectExperience(pageNumber: number): void {
		playNext();
		instantTick += 1;
		currentPage = pageNumber;
	}
</script>

<svelte:head>
	<title>Experiences | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/experiences-bg.webp" fetchpriority="high" />
</svelte:head>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	onclick={handleStageClick}
	class="relative flex h-full w-full cursor-pointer items-end justify-start overflow-hidden bg-canvas select-none"
	aria-label="Experiences World Stage"
>
	<div
		class="pointer-events-none relative aspect-video w-[125%] shrink-0 translate-x-[-4%] min-[1440px]:aspect-auto min-[1440px]:h-full min-[1440px]:w-full min-[1440px]:translate-x-0 mobile-landscape:w-[154%] mobile-landscape:translate-x-[-6%]"
	>
		<img
			src="/images/experiences-bg.webp"
			alt="Medieval RPG Guild Hall"
			decoding="sync"
			fetchpriority="high"
			class="block h-full w-full object-fill"
		/>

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
			worldLabel="EXPERIENCES"
			{narratorLines}
			{pageTitles}
			{advanceTick}
			{instantTick}
			totalPages={3}
			showModeToggle={true}
			bind:currentPage
		>
			{#if currentPage === 3}
				<!-- Page 3: Connected Vertical Career Timeline (Summary Tab) -->
				<div class="flex flex-col">
					{#each WORK_EXPERIENCES as exp, idx (exp.id)}
						{@const isLast = idx === WORK_EXPERIENCES.length - 1}
						<div class="flex items-stretch gap-3.5 sm:gap-5 mobile-landscape:gap-3">
							<!-- Left Track: Borderless Round Company Logo Node (+4px) + Vertical Connector Line -->
							<div class="flex w-11 shrink-0 flex-col items-center sm:w-13 mobile-landscape:w-9">
								<button
									type="button"
									onclick={() => inspectExperience(idx + 1)}
									class="relative z-10 h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-full bg-white shadow-md transition-transform hover:scale-105 sm:h-14 sm:w-14 mobile-landscape:h-9 mobile-landscape:w-9"
									aria-label="Inspect {exp.company[lang]}"
								>
									<img
										src={exp.logo}
										alt="{exp.company[lang]} logo"
										loading="lazy"
										decoding="async"
										class="h-full w-full object-cover"
									/>
								</button>

								{#if !isLast}
									<div
										class="my-1 w-0.5 flex-1 bg-linear-to-b from-[#E5B567] via-[#E5B567]/70 to-[#E5B567]/30"
										aria-hidden="true"
									></div>
								{/if}
							</div>

							<!-- Right Content: Company Name + Right-Aligned Date, Role Below & Responsibilities -->
							<div
								class="min-w-0 flex-1 {isLast ? 'pb-1' : 'pb-5 sm:pb-6 mobile-landscape:pb-3.5'}"
							>
								<div class="flex flex-wrap items-center justify-between gap-2">
									<button
										type="button"
										onclick={() => inspectExperience(idx + 1)}
										class="cursor-pointer text-left text-base font-extrabold tracking-wide text-[#F5D08A] transition-colors hover:underline sm:text-lg mobile-landscape:text-xs"
									>
										{exp.company[lang]}
									</button>

									<span
										class="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 sm:text-base mobile-landscape:text-xs"
									>
										<svg
											viewBox="0 0 16 16"
											class="h-4 w-4 shrink-0 text-sky-300 mobile-landscape:h-3 mobile-landscape:w-3"
											fill="none"
											stroke="currentColor"
											stroke-width="1.5"
											aria-hidden="true"
										>
											<rect x="2" y="3" width="12" height="11" rx="2" />
											<path d="M5 1.5v3M11 1.5v3M2 6.5h12" />
										</svg>
										<span>{exp.period[lang]}</span>
									</span>
								</div>

								<!-- Role Subtitle Directly Below Company Name -->
								<p
									class="mt-0.5 text-sm font-bold text-slate-200 sm:text-base mobile-landscape:text-[11px]"
								>
									{exp.role[lang]}
								</p>

								<p
									class="mt-2 text-xs font-semibold text-slate-400 italic sm:text-sm mobile-landscape:mt-1 mobile-landscape:text-[10px]"
								>
									{expChrome.summaryResponsibilitiesLabel}
								</p>

								<ul
									class="mt-1.5 flex flex-col gap-1 text-xs leading-relaxed text-slate-200 sm:text-sm mobile-landscape:mt-1 mobile-landscape:gap-0.5 mobile-landscape:text-[10px] mobile-landscape:leading-snug"
								>
									{#each exp.responsibilities[lang] as item (item)}
										<li class="flex items-start gap-2">
											<span class="mt-1 text-[10px] text-[#E5B567]" aria-hidden="true">●</span>
											<span>{item}</span>
										</li>
									{/each}
								</ul>
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<!-- Pages 1–2: Single Role Detail View with Borderless Round Company Logo -->
				<div class="flex flex-col gap-4 mobile-landscape:gap-2.5">
					<!-- Header Row: Round Company Logo + Role Title, Company · Department & Borderless Date -->
					<div class="flex items-center gap-3.5 sm:gap-4 mobile-landscape:gap-2.5">
						<div
							class="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white shadow-md sm:h-14 sm:w-14 mobile-landscape:h-9 mobile-landscape:w-9"
						>
							<img
								src={activeExperience.logo}
								alt="{activeExperience.company[lang]} logo"
								loading="lazy"
								decoding="async"
								class="h-full w-full object-cover"
							/>
						</div>
						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<h3
									class="text-lg font-extrabold tracking-wide text-[#F5D08A] sm:text-xl mobile-landscape:text-sm"
								>
									{activeExperience.company[lang]}
								</h3>

								<span
									class="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 sm:text-base mobile-landscape:text-xs"
								>
									<svg
										viewBox="0 0 16 16"
										class="h-4 w-4 shrink-0 mobile-landscape:h-3 mobile-landscape:w-3"
										fill="none"
										stroke="currentColor"
										stroke-width="1.5"
										aria-hidden="true"
									>
										<rect x="2" y="3" width="12" height="11" rx="2" />
										<path d="M5 1.5v3M11 1.5v3M2 6.5h12" />
									</svg>
									<span>{activeExperience.period[lang]}</span>
								</span>
							</div>

							<p
								class="mt-0.5 text-sm font-bold text-slate-200 sm:text-base mobile-landscape:text-xs"
							>
								{activeExperience.role[lang]}
							</p>
						</div>
					</div>

					<!-- Role Summary -->
					<p
						class="text-sm leading-snug text-slate-200 sm:text-base mobile-landscape:text-[11px] mobile-landscape:leading-snug"
					>
						{activeExperience.summary[lang]}
					</p>

					<!-- Core Tech Stack Badges -->
					<div class="flex flex-wrap items-center gap-2 mobile-landscape:gap-1">
						{#each activeExperience.techStack as tech (tech.id)}
							<SkillBadge name={tech.name} iconKey={tech.iconKey} />
						{/each}
					</div>

					<!-- Responsibilities List -->
					<div class="flex flex-col gap-1.5">
						<h4 class="text-sm font-bold text-[#F5D08A] sm:text-base mobile-landscape:text-xs">
							{expChrome.responsibilitiesHeading}
						</h4>
						<ul
							class="flex flex-col gap-1 text-sm text-slate-200 sm:text-base mobile-landscape:gap-0.5 mobile-landscape:text-[11px]"
						>
							{#each activeExperience.responsibilities[lang] as bullet (bullet)}
								<li class="flex items-start gap-2">
									<span class="mt-1 text-xs text-[#E5B567]" aria-hidden="true">◆</span>
									<span>{bullet}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{/if}
		</InfoWorldDialog>
	</div>
</section>
