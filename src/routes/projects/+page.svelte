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

	// Matches SkillBadge.svelte exact height, min-width, and horizontal padding
	const ACTION_BADGE_BASE =
		'inline-flex h-9 min-w-32 cursor-pointer items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-bold tracking-wider uppercase shadow-xs transition-colors select-none mobile-landscape:h-6 mobile-landscape:min-w-22 mobile-landscape:gap-1 mobile-landscape:px-2 mobile-landscape:text-[10px]';

	let advanceTick = $state(0);
	let instantTick = $state(0);
	let currentPage = $state(1);

	let lang = $derived(i18n.lang);
	let projectChrome = $derived(PROJECTS_CHROME[lang]);
	let narratorLines = $derived(PROJECTS_NARRATOR_LINES[lang]);
	let pageTitles = $derived(PROJECTS_PAGE_TITLES[lang]);
	let activeProject = $derived(PERSONAL_PROJECTS[currentPage - 1] ?? PERSONAL_PROJECTS[0]);
	let activeDemoUrl = $derived(activeProject.liveUrl || activeProject.youtubeUrl || '');

	function handleStageClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea, [data-no-advance]')) return;
		advanceTick += 1;
	}

	function openExternalLink(url: string): void {
		playNext();
		window.open(url, '_blank', 'noopener,noreferrer');
	}

	function inspectProject(pageNumber: number): void {
		playNext();
		instantTick += 1;
		currentPage = pageNumber;
	}
</script>

<svelte:head>
	<title>Projects | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/projects-bg.webp" fetchpriority="high" />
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
			src="/images/projects-bg.webp"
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
			{instantTick}
			totalPages={6}
			showModeToggle={true}
			bind:currentPage
		>
			{#if currentPage === 6}
				<!-- Page 6: Exact 100% Fit on Laptop (Zero Scroll) + Natural Scrollable Cards on iPad & Mobile -->
				<div
					class="grid grid-cols-1 gap-2 sm:h-full sm:grid-cols-2 sm:grid-rows-3 sm:gap-2.5 mobile-landscape:h-auto mobile-landscape:grid-cols-2 mobile-landscape:grid-rows-none mobile-landscape:gap-1.5 tablet-landscape:h-auto tablet-landscape:grid-rows-none tablet-landscape:gap-2"
				>
					{#each PERSONAL_PROJECTS as project, idx (project.id)}
						{@const hasAnyLink = Boolean(project.liveUrl || project.youtubeUrl || project.repoUrl)}
						<div
							class="group flex items-stretch overflow-hidden rounded-xl border border-white/8 bg-[#1A2029]/95 transition-colors hover:border-[#E5B567]/40 mobile-landscape:rounded-lg"
						>
							<!-- Left: Borderless Full-Height Thumbnail Flush with Card Background -->
							<button
								type="button"
								onclick={() => inspectProject(idx + 1)}
								class="relative w-30 shrink-0 cursor-pointer self-stretch overflow-hidden bg-[#12171F] sm:w-36 mobile-landscape:w-22"
								aria-label="Inspect {project.title[lang]}"
							>
								{#if project.previewImage}
									<img
										src={project.previewImage}
										alt={project.title[lang]}
										loading="lazy"
										decoding="async"
										class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
									/>
								{:else}
									<div
										class="flex h-full w-full flex-col items-center justify-center gap-0.5 bg-linear-to-br from-[#232B38] to-[#12171F] px-2"
									>
										<span
											class="font-sans text-base font-extrabold tracking-widest text-[#F5D08A]/90 sm:text-lg mobile-landscape:text-xs"
										>
											0{idx + 1}
										</span>
										<span
											class="text-[9px] font-semibold tracking-wider text-slate-400 uppercase sm:text-[10px] mobile-landscape:hidden"
										>
											{project.techStack[0]?.name ?? 'Project'}
										</span>
									</div>
								{/if}
							</button>

							<!-- Right: Title, 1-Line Summary, Inline Tech Stack & Action Buttons -->
							<div
								class="flex min-w-0 flex-1 flex-col justify-between gap-1 px-3 py-2 sm:px-4 sm:py-2.5 mobile-landscape:gap-1 mobile-landscape:px-2 mobile-landscape:py-1.5 tablet-landscape:gap-1.5 tablet-landscape:py-2.5"
							>
								<div class="flex flex-col gap-0.5">
									<button
										type="button"
										onclick={() => inspectProject(idx + 1)}
										class="cursor-pointer truncate text-left text-sm leading-tight font-bold text-[#F5D08A] transition-colors hover:underline sm:text-base mobile-landscape:text-xs"
									>
										{project.title[lang]}
									</button>

									<p
										class="line-clamp-1 text-xs leading-snug text-slate-300 sm:text-sm mobile-landscape:text-[10px]"
									>
										{project.summary[lang]}
									</p>

									<p
										class="truncate text-[11px] leading-tight font-semibold tracking-wide text-[#E5B567]/90 sm:text-xs mobile-landscape:text-[9px]"
									>
										{project.techStack.map((t) => t.name).join(' · ')}
									</p>
								</div>

								<!-- Action Links -->
								<div class="flex flex-wrap items-center gap-1.5 sm:gap-2 mobile-landscape:gap-1">
									{#if project.liveUrl}
										{@const url = project.liveUrl}
										<button
											type="button"
											onclick={() => openExternalLink(url)}
											class="inline-flex h-6.5 cursor-pointer items-center gap-1 rounded-md border border-emerald-400/30 bg-emerald-600 px-2.5 text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-emerald-500 sm:h-7 sm:px-3 sm:text-[11px] mobile-landscape:h-5 mobile-landscape:px-1.5 mobile-landscape:text-[9px]"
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
											class="inline-flex h-6.5 cursor-pointer items-center gap-1 rounded-md border border-red-400/30 bg-red-600 px-2.5 text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-red-500 sm:h-7 sm:px-3 sm:text-[11px] mobile-landscape:h-5 mobile-landscape:px-1.5 mobile-landscape:text-[9px]"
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
											class="inline-flex h-6.5 cursor-pointer items-center gap-1 rounded-md border border-slate-500/40 bg-[#262D38] px-2.5 text-[10px] font-bold tracking-wider text-slate-100 uppercase transition-colors hover:border-[#E5B567]/60 hover:bg-[#3B2415] hover:text-[#F5D08A] sm:h-7 sm:px-3 sm:text-[11px] mobile-landscape:h-5 mobile-landscape:px-1.5 mobile-landscape:text-[9px]"
										>
											<span>&lt;/&gt;</span>
											<span>{projectChrome.sourceCode}</span>
										</button>
									{/if}

									{#if !hasAnyLink}
										<span
											class="inline-flex h-6.5 items-center rounded-md bg-[#262D38]/80 px-2.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase sm:h-7 sm:px-3 sm:text-[11px] mobile-landscape:h-5 mobile-landscape:px-1.5 mobile-landscape:text-[9px]"
										>
											{projectChrome.comingSoon}
										</span>
									{/if}
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<!-- Pages 1–5: 55% / 45% Split — Left Details + SkillBadge-Matched Buttons | Top-Locked 45% Preview -->
				<div
					class="grid grid-cols-1 gap-3 sm:grid-cols-[55fr_45fr] sm:items-start sm:gap-5 mobile-landscape:grid-cols-[55fr_45fr] mobile-landscape:gap-3"
				>
					<!-- Left Column (55%): Title, Summary, Tech Badges, What I Built & Action Buttons -->
					<div class="flex flex-col gap-4 mobile-landscape:gap-2.5">
						<div class="flex flex-col gap-1 mobile-landscape:gap-0.5">
							<h3 class="text-lg font-bold text-[#F5D08A] sm:text-xl mobile-landscape:text-sm">
								{activeProject.title[lang]}
							</h3>
							<p
								class="text-sm leading-snug text-slate-200 sm:text-base mobile-landscape:text-[11px] mobile-landscape:leading-snug"
							>
								{activeProject.summary[lang]}
							</p>
						</div>

						<!-- Core Tech Stack Badges -->
						<div class="flex flex-wrap items-center gap-2 mobile-landscape:gap-1">
							{#each activeProject.techStack as tech (tech.id)}
								<SkillBadge name={tech.name} iconKey={tech.iconKey} />
							{/each}
						</div>

						<!-- What I Built Bullets -->
						<div class="flex flex-col gap-1 mobile-landscape:gap-0.5">
							<h4 class="text-sm font-bold text-[#F5D08A] sm:text-base mobile-landscape:text-xs">
								{projectChrome.builtHeading}
							</h4>
							<ul
								class="flex flex-col gap-1 text-sm text-slate-200 sm:text-base mobile-landscape:gap-0.5 mobile-landscape:text-[11px]"
							>
								{#each activeProject.highlights[lang] as bullet (bullet)}
									<li class="flex items-start gap-2">
										<span class="mt-1 text-xs text-[#E5B567]" aria-hidden="true">◆</span>
										<span>{bullet}</span>
									</li>
								{/each}
							</ul>
						</div>

						<!-- Action Buttons Below "What I Built" (Exact SkillBadge Height, Width & Padding) -->
						<div class="flex flex-wrap items-center gap-2 pt-0.5 mobile-landscape:gap-1.5">
							{#if activeProject.liveUrl}
								{@const url = activeProject.liveUrl}
								<button
									type="button"
									onclick={() => openExternalLink(url)}
									class="{ACTION_BADGE_BASE} border-emerald-400/30 bg-emerald-600 text-white hover:bg-emerald-500"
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
									class="{ACTION_BADGE_BASE} border-red-400/30 bg-red-600 text-white hover:bg-red-500"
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
									class="{ACTION_BADGE_BASE} border-slate-500/40 bg-[#1A2029] text-slate-100 hover:border-[#E5B567]/60 hover:bg-[#3B2415] hover:text-[#F5D08A]"
								>
									<span>&lt;/&gt;</span>
									<span>{projectChrome.sourceCode}</span>
								</button>
							{/if}
						</div>
					</div>

					<!-- Right Column (45%): Clean 16:9 Screenshot Preview Frame (Zero Extra Padding) -->
					<div class="flex items-center">
						{#if activeProject.previewImage}
							{#if activeDemoUrl}
								<button
									type="button"
									onclick={() => openExternalLink(activeDemoUrl)}
									class="group relative aspect-video w-full cursor-pointer overflow-hidden rounded-xl border-2 border-[#E5B567]/40 bg-[#1A2029] shadow-md transition-colors hover:border-[#F5D08A] mobile-landscape:rounded-lg"
									aria-label="{activeProject.title[lang]} — {projectChrome.previewLabel}"
								>
									<img
										src={activeProject.previewImage}
										alt="{activeProject.title[lang]} first page"
										loading="lazy"
										decoding="async"
										class="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
									/>
								</button>
							{:else}
								<div
									class="relative aspect-video w-full overflow-hidden rounded-xl border-2 border-[#E5B567]/30 bg-[#1A2029] shadow-md mobile-landscape:rounded-lg"
								>
									<img
										src={activeProject.previewImage}
										alt="{activeProject.title[lang]} first page"
										loading="lazy"
										decoding="async"
										class="h-full w-full object-cover object-top"
									/>
								</div>
							{/if}
						{:else}
							<div
								class="flex aspect-video w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[#E5B567]/30 bg-[#1A2029]/75 p-4 text-center mobile-landscape:rounded-lg mobile-landscape:p-2"
							>
								<span
									class="text-xs font-bold tracking-wider text-[#F5D08A]/80 uppercase mobile-landscape:text-[10px]"
								>
									{projectChrome.previewLabel}
								</span>
								<span class="text-xs text-slate-400 mobile-landscape:text-[9px]">
									{projectChrome.previewPending}
								</span>
							</div>
						{/if}
					</div>
				</div>
			{/if}
		</InfoWorldDialog>
	</div>
</section>
