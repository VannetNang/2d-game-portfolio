<script lang="ts">
	import InfoWorldDialog from '#lib/components/InfoWorldDialog.svelte';
	import PlayerCharacter from '#lib/components/PlayerCharacter.svelte';
	import {
		CONTACT_CHROME,
		CONTACT_NARRATOR_LINES,
		CONTACT_PAGE_TITLES,
		RESUME_DOWNLOAD,
		SOCIAL_LINKS
	} from '#lib/data/contactData.ts';
	import { i18n } from '#lib/stores/i18n.svelte.ts';
	import { playNext } from '#lib/utils/soundEngine.svelte.ts';
	import { asset } from '$app/paths';

	const DOOR_PLAYER_X = 228;
	const DOOR_PLAYER_Y = 824;

	const CHAR_SCALE = 1.2;
	const leftPct = `${(DOOR_PLAYER_X / 1600) * 100}%`;
	const topPct = `${(DOOR_PLAYER_Y / 900) * 100}%`;

	let advanceTick = $state(0);
	let currentPage = $state(1);

	let lang = $derived(i18n.lang);
	let contactChrome = $derived(CONTACT_CHROME[lang]);
	let narratorLines = $derived(CONTACT_NARRATOR_LINES[lang]);
	let pageTitles = $derived(CONTACT_PAGE_TITLES[lang]);

	function handleStageClick(event: MouseEvent): void {
		const target = event.target as HTMLElement | null;
		if (target?.closest('button, a, input, select, textarea, [data-no-advance]')) return;
		advanceTick += 1;
	}
</script>

<svelte:head>
	<title>Contact | Nang Vannet</title>
	<link rel="preload" as="image" href="/images/contact-bg.jpeg" fetchpriority="high" />
</svelte:head>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
	onclick={handleStageClick}
	class="relative flex h-full w-full cursor-pointer items-end justify-start overflow-hidden bg-canvas select-none"
	aria-label="Contact World Stage"
>
	<div
		class="pointer-events-none relative aspect-video w-[125%] shrink-0 translate-x-[-4%] min-[1440px]:aspect-auto min-[1440px]:h-full min-[1440px]:w-full min-[1440px]:translate-x-0 mobile-landscape:w-[154%] mobile-landscape:translate-x-[-6%]"
	>
		<img
			src="/images/contact-bg.jpeg"
			alt="Medieval RPG Messenger Keep"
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
			worldLabel="CONTACT"
			{narratorLines}
			{pageTitles}
			{advanceTick}
			totalPages={1}
			showModeToggle={false}
			bind:currentPage
		>
			<div
				class="flex flex-col justify-between gap-4 sm:h-full sm:gap-5 mobile-landscape:h-auto mobile-landscape:gap-2.5 tablet-landscape:h-auto tablet-landscape:gap-3.5"
			>
				<!-- Top: Availability Header & Intro -->
				<div class="flex flex-col gap-1.5 mobile-landscape:gap-1">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<h3
							class="text-lg font-extrabold tracking-wide text-[#F5D08A] sm:text-xl mobile-landscape:text-sm"
						>
							{contactChrome.heading}
						</h3>

						<span
							class="inline-flex items-center gap-2 text-sm font-bold text-emerald-300 sm:text-base mobile-landscape:text-xs"
						>
							<span class="h-2.5 w-2.5 rounded-full bg-emerald-400" aria-hidden="true"></span>
							<span>{contactChrome.availabilityBadge}</span>
						</span>
					</div>

					<p
						class="text-sm leading-relaxed text-slate-200 sm:text-base mobile-landscape:text-[11px] mobile-landscape:leading-snug"
					>
						{contactChrome.subtitle}
					</p>
				</div>

				<!-- Middle: 2x2 Direct Social Link Buttons with Large Direct Left Icons -->
				<div
					class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5 mobile-landscape:grid-cols-2 mobile-landscape:gap-2"
				>
					{#each SOCIAL_LINKS as social (social.id)}
						{@const isMailto = social.href.startsWith('mailto:')}
						<a
							href={social.id === 'telegram'
								? 'https://t.me/VannetNang'
								: social.id === 'github'
									? 'https://github.com/VannetNang'
									: social.id === 'email'
										? 'mailto:vannetnang59@gmail.com'
										: 'https://www.linkedin.com/in/vannetnang/'}
							target={isMailto ? undefined : '_blank'}
							rel={isMailto ? undefined : 'noopener noreferrer'}
							onclick={() => playNext()}
							class="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#1A2029]/95 px-4 py-3.5 transition-all {social.accentClass} mobile-landscape:gap-3 mobile-landscape:rounded-lg mobile-landscape:px-3 mobile-landscape:py-2"
						>
							<!-- Large Direct Left Brand Icon -->
							{#if social.id === 'telegram'}
								<svg
									viewBox="0 0 24 24"
									class="h-7 w-7 shrink-0 {social.iconColorClass} transition-transform group-hover:scale-110 sm:h-8 sm:w-8 mobile-landscape:h-5 mobile-landscape:w-5"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"
									/>
								</svg>
							{:else if social.id === 'github'}
								<svg
									viewBox="0 0 24 24"
									class="h-7 w-7 shrink-0 {social.iconColorClass} transition-transform group-hover:scale-110 sm:h-8 sm:w-8 mobile-landscape:h-5 mobile-landscape:w-5"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
									/>
								</svg>
							{:else if social.id === 'email'}
								<svg
									viewBox="0 0 24 24"
									class="h-7 w-7 shrink-0 {social.iconColorClass} transition-transform group-hover:scale-110 sm:h-8 sm:w-8 mobile-landscape:h-5 mobile-landscape:w-5"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									aria-hidden="true"
								>
									<rect x="3" y="5" width="18" height="14" rx="2.5" />
									<path d="M3 7l9 6 9-6" stroke-linecap="round" stroke-linejoin="round" />
								</svg>
							{:else}
								<svg
									viewBox="0 0 24 24"
									class="h-7 w-7 shrink-0 {social.iconColorClass} transition-transform group-hover:scale-110 sm:h-8 sm:w-8 mobile-landscape:h-5 mobile-landscape:w-5"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"
									/>
								</svg>
							{/if}

							<!-- Right Text: Platform Title + Handle -->
							<div class="min-w-0 flex-1">
								<p class="text-sm font-bold text-[#F5D08A] sm:text-base mobile-landscape:text-xs">
									{social.label[lang]}
								</p>
								<p
									class="truncate text-xs font-medium text-slate-300 sm:text-sm mobile-landscape:text-[10px]"
								>
									{social.handle}
								</p>
							</div>

							<span
								class="text-sm font-bold text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#F5D08A] mobile-landscape:text-xs"
								aria-hidden="true"
							>
								↗
							</span>
						</a>
					{/each}
				</div>

				<!-- Bottom: Full-Width PDF Resume Download Button with Large Direct Left Icon -->
				<a
					href={asset('resume/developer-resume.pdf')}
					download={RESUME_DOWNLOAD.filename}
					onclick={() => playNext()}
					class="group flex w-full items-center justify-between gap-4 rounded-xl border-2 border-emerald-400/40 bg-emerald-600/95 px-4 py-3.5 text-white shadow-md transition-colors hover:border-emerald-300 hover:bg-emerald-500 mobile-landscape:rounded-lg mobile-landscape:px-3 mobile-landscape:py-2"
				>
					<div class="flex min-w-0 items-center gap-4 mobile-landscape:gap-3">
						<!-- Large Direct PDF / Download Icon -->
						<svg
							viewBox="0 0 24 24"
							class="h-7 w-7 shrink-0 text-white transition-transform group-hover:scale-110 sm:h-8 sm:w-8 mobile-landscape:h-5 mobile-landscape:w-5"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							aria-hidden="true"
						>
							<path
								d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
							<polyline points="14 2 14 8 20 8" stroke-linecap="round" stroke-linejoin="round" />
							<path d="M12 12v6" stroke-linecap="round" stroke-linejoin="round" />
							<polyline points="9 15 12 18 15 15" stroke-linecap="round" stroke-linejoin="round" />
						</svg>

						<div class="min-w-0">
							<p class="text-sm font-extrabold tracking-wide sm:text-base mobile-landscape:text-xs">
								{contactChrome.resumeTitle}
							</p>
							<p
								class="truncate text-xs font-medium text-emerald-100 sm:text-sm mobile-landscape:text-[10px]"
							>
								{contactChrome.resumeSubtitle}
							</p>
						</div>
					</div>

					<span
						class="shrink-0 rounded-lg border border-white/25 bg-emerald-700/70 px-3 py-1 text-xs font-extrabold tracking-wider uppercase mobile-landscape:px-2 mobile-landscape:py-0.5 mobile-landscape:text-[10px]"
					>
						PDF ↓
					</span>
				</a>
			</div>
		</InfoWorldDialog>
	</div>
</section>
