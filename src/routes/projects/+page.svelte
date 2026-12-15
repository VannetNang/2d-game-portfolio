<script lang="ts">
	import InfoWorldDialog from '#lib/components/InfoWorldDialog.svelte';
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import SkillBadge from '#lib/components/SkillBadge.svelte';
	import {
		PERSONAL_PROJECTS,
		PROJECTS_CHROME,
		PROJECTS_NARRATOR_LINES,
		PROJECTS_PAGE_TITLES
	} from '#lib/data/projectsData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';

	const DOOR_PLAYER_X = 228;
	const DOOR_PLAYER_Y = 824;

	const CHAR_SCALE = 1.2;
	const leftPct = `${(DOOR_PLAYER_X / 1600) * 100}%`;
	const topPct = `${(DOOR_PLAYER_Y / 900) * 100}%`;

	let advanceTick = $state(0);
	let currentPage = $state(1);

	let lang = $derived(i18n.lang);
	let projectChrome = $derived(PROJECTS_CHROME[lang]);
	let narratorLines = $derived(PROJECTS_NARRATOR_LINES[lang]);
	let pageTitles = $derived(PROJECTS_PAGE_TITLES[lang]);
	let activeProject = $derived(PERSONAL_PROJECTS[currentPage - 1] ?? PERSONAL_PROJECTS[0]);

	function handleStageClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea, [data-no-advance]')) return;
		advanceTick += 1;
	}

	function openExternalLink(url: string): void {
		playNext();
		window.open(url, '_blank', 'noopener,noreferrer');
	}
</script>

<svelte:head>
	<title>Projects | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/projects-bg.jpg" fetchpriority="high" />
</svelte:head>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	onclick={handleStageClick}
	class="relative flex h-full w-full cursor-pointer items-end justify-start overflow-hidden bg-canvas select-none"
	aria-label="Projects World Stage"
>
	<div
		class="pointer-events-none relative aspect-video w-[125%] shrink-0 translate-x-[-4%] min-[1440px]:aspect-auto min-[1440px]:h-full min-[1440px]:w-full min-[1440px]:translate-x-0 mobile-landscape:w-[154%] mobile-landscape:translate-x-[-6%]"
	>
		<img
			src="/images/projects-bg.jpg"
			alt="Medieval RPG Workshop Room"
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
			worldLabel="PROJECTS"
			{narratorLines}
			{pageTitles}
			{advanceTick}
			totalPages={6}
			showModeToggle={true}
			bind:currentPage
		>
			{#if currentPage === 6}
				<!-- Page 6: Summary Grid (Title + Core Tech Stack + Action Links) -->
				<div
					class="grid grid-cols-1 gap-3 sm:grid-cols-2 mobile-landscape:grid-cols-2 mobile-landscape:gap-2"
				>
					{#each PERSONAL_PROJECTS as project (project.id)}
						{@const hasAnyLink = Boolean(project.liveUrl || project.youtubeUrl || project.repoUrl)}
						<div
							class="flex flex-col justify-between gap-2.5 rounded-xl bg-[#1A2029]/90 p-3.5 mobile-landscape:gap-1.5 mobile-landscape:p-2.5"
						>
							<div class="flex flex-col gap-2 mobile-landscape:gap-1.5">
								<h3 class="text-base font-bold text-[#F5D08A] sm:text-lg mobile-landscape:text-xs">
									{project.title[lang]}
								</h3>

								<div class="flex flex-wrap items-center gap-1.5 mobile-landscape:gap-1">
									{#each project.techStack as tech (tech.id)}
										<SkillBadge name={tech.name} iconKey={tech.iconKey} />
									{/each}
								</div>
							</div>

							<div class="flex flex-wrap items-center gap-2 pt-0.5 mobile-landscape:gap-1.5">
								{#if project.liveUrl}
									{@const url = project.liveUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-emerald-500 mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[10px]"
									>
										<span>↗</span>
										<span>{projectChrome.liveDemo}</span>
									</button>
								{/if}

								{#if project.youtubeUrl}
									{@const url = project.youtubeUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1 rounded-md bg-red-600 px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-red-500 mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[10px]"
									>
										<span>▶</span>
										<span>{projectChrome.videoDemo}</span>
									</button>
								{/if}

								{#if project.repoUrl}
									{@const url = project.repoUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1 rounded-md bg-[#262D38] px-2.5 py-1 text-xs font-bold text-slate-100 transition-colors hover:bg-[#3B2415] hover:text-[#F5D08A] mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[10px]"
									>
										<span>&lt;/&gt;</span>
										<span>{projectChrome.sourceCode}</span>
									</button>
								{/if}

								{#if !hasAnyLink}
									<span
										class="rounded-md bg-[#262D38]/80 px-2.5 py-1 text-xs font-semibold text-slate-400 mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[10px]"
									>
										{projectChrome.comingSoon}
									</span>
								{/if}
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<!-- Pages 1–5: Individual Project Detail -->
				<div class="flex flex-col gap-4 mobile-landscape:gap-2">
					<!-- Header: Title + 1-Sentence Summary + Action Buttons -->
					<div class="flex flex-col gap-2 mobile-landscape:gap-1">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<h3 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
								{activeProject.title[lang]}
							</h3>

							<div class="flex flex-wrap items-center gap-2 mobile-landscape:gap-1.5">
								{#if activeProject.liveUrl}
									{@const url = activeProject.liveUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-500 sm:text-sm mobile-landscape:rounded-md mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
									>
										<span>↗</span>
										<span>{projectChrome.liveDemo}</span>
									</button>
								{/if}

								{#if activeProject.youtubeUrl}
									{@const url = activeProject.youtubeUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1 text-xs font-bold text-white shadow-xs transition-colors hover:bg-red-500 sm:text-sm mobile-landscape:rounded-md mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
									>
										<span>▶</span>
										<span>{projectChrome.videoDemo}</span>
									</button>
								{/if}

								{#if activeProject.repoUrl}
									{@const url = activeProject.repoUrl}
									<button
										type="button"
										onclick={() => openExternalLink(url)}
										class="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1A2029] px-3 py-1 text-xs font-bold text-slate-100 transition-colors hover:bg-[#3B2415] hover:text-[#F5D08A] sm:text-sm mobile-landscape:rounded-md mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[11px]"
									>
										<span>&lt;/&gt;</span>
										<span>{projectChrome.sourceCode}</span>
									</button>
								{/if}
							</div>
						</div>

						<p
							class="text-base leading-relaxed text-slate-200 mobile-landscape:text-[11px] mobile-landscape:leading-snug"
						>
							{activeProject.summary[lang]}
						</p>
					</div>

					<!-- Core Tech Stack Badges -->
					<div class="flex flex-wrap items-center gap-2 mobile-landscape:gap-1.5">
						{#each activeProject.techStack as tech (tech.id)}
							<SkillBadge name={tech.name} iconKey={tech.iconKey} />
						{/each}
					</div>

					<!-- What I Built Bullets -->
					<div class="flex flex-col gap-1.5 mobile-landscape:gap-1">
						<h4 class="text-base font-bold text-[#F5D08A] sm:text-lg mobile-landscape:text-xs">
							{projectChrome.builtHeading}
						</h4>
						<ul
							class="flex flex-col gap-1.5 text-base text-slate-200 mobile-landscape:gap-1 mobile-landscape:text-[11px]"
						>
							{#each activeProject.highlights[lang] as bullet (bullet)}
								<li class="flex items-start gap-2">
									<span class="mt-0.5 text-xs text-[#E5B567]" aria-hidden="true">◆</span>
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
