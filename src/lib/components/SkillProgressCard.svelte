<script lang="ts">
	interface Props {
		name: string;
		iconKey: string;
		percent: number;
	}

	let { name, iconKey, percent }: Props = $props();

	let clampedPercent = $derived(Math.max(0, Math.min(100, percent)));
</script>

<div
	class="flex flex-col gap-2 rounded-xl border border-[#7C5232]/75 bg-[#1E242E]/95 p-3 shadow-inner mobile-landscape:gap-1.5 mobile-landscape:p-2"
>
	<!-- Top Row: Brand-Colored Icon (no box/border) + Clear Skill Title -->
	<div class="flex items-center gap-2.5">
		<span class="flex h-6 w-6 shrink-0 items-center justify-center" aria-hidden="true">
			{#if iconKey === 'typescript'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
					<path
						d="M6.5 10.5h6M9.5 10.5v7M14.2 17.2c.9.4 2.3.5 2.6-.7.3-1.2-2.5-1.3-2.5-2.7 0-1.2 1.3-1.5 2.4-1"
						fill="none"
						stroke="#FFFFFF"
						stroke-width="2"
						stroke-linecap="round"
					/>
				</svg>
			{:else if iconKey === 'sveltekit'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path
						d="M17.3 4.4a4.4 4.4 0 0 0-6-1.1L5.9 6.8a4.4 4.4 0 0 0 .6 7.5l2.6 1.1-2.7 1.8a4.4 4.4 0 0 0 4.9 7.3l5.4-3.5a4.4 4.4 0 0 0-.6-7.5l-2.6-1.1 2.7-1.8a4.4 4.4 0 0 0 1.1-6.2Z"
						fill="#FF3E00"
					/>
					<path
						d="M14.5 7.5 9.5 10.7l4.8 2.1-4.8 3.2"
						fill="none"
						stroke="#FFFFFF"
						stroke-width="1.8"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			{:else if iconKey === 'react' || iconKey === 'reactnative'}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="#61DAFB" stroke-width="1.8">
					<circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
					<ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
					<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
					<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
				</svg>
			{:else if iconKey === 'nextjs'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<circle cx="12" cy="12" r="10" fill="#111827" stroke="#E5E7EB" stroke-width="1.5" />
					<path
						d="M8.5 16V8l7.8 9.8M15.5 8v5.5"
						fill="none"
						stroke="#FFFFFF"
						stroke-width="1.9"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			{:else if iconKey === 'vue'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<polygon points="2,4 12,21 22,4 18,4 12,14.2 6,4" fill="#42B883" />
					<polygon points="6,4 12,14.2 18,4 14.5,4 12,8.3 9.5,4" fill="#35495E" />
				</svg>
			{:else if iconKey === 'uxui'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z" fill="#F24E1E" />
					<path d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z" fill="#FF7262" />
					<path d="M12 9h3.5a3 3 0 0 1 0 6H12V9Z" fill="#1ABCFE" />
					<path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z" fill="#A259FF" />
					<path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
				</svg>
			{:else if iconKey === 'restapi'}
				<svg
					viewBox="0 0 24 24"
					class="h-5 w-5"
					fill="none"
					stroke="#E5B567"
					stroke-width="2"
					stroke-linecap="round"
				>
					<path d="M8 4H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2" />
					<path d="M16 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2" />
					<circle cx="9" cy="12" r="1" fill="#E5B567" stroke="none" />
					<circle cx="12" cy="12" r="1" fill="#E5B567" stroke="none" />
					<circle cx="15" cy="12" r="1" fill="#E5B567" stroke="none" />
				</svg>
			{:else if iconKey === 'websocket'}
				<svg
					viewBox="0 0 24 24"
					class="h-5 w-5"
					fill="none"
					stroke="#34D399"
					stroke-width="2.1"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M7 10l-4-4 4-4" />
					<path d="M3 6h14a4 4 0 0 1 4 4" />
					<path d="M17 14l4 4-4 4" />
					<path d="M21 18H7a4 4 0 0 1-4-4" />
				</svg>
			{:else if iconKey === 'laravel'}
				<svg
					viewBox="0 0 24 24"
					class="h-5 w-5"
					fill="none"
					stroke="#FF2D20"
					stroke-width="1.9"
					stroke-linejoin="round"
				>
					<polygon points="4,7 8.5,4.5 13,7 13,13 8.5,15.5 4,13" />
					<polygon points="13,10 17,7.8 20.5,9.8 20.5,14.5 16.5,16.8 13,14.8" />
					<polyline points="8.5,15.5 8.5,19 13.5,21.5 18.5,18.8 18.5,15.6" />
				</svg>
			{:else if iconKey === 'express'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<rect
						x="2"
						y="4"
						width="20"
						height="16"
						rx="3"
						fill="#2A211B"
						stroke="#7C5232"
						stroke-width="1"
					/>
					<text
						x="12"
						y="15.5"
						text-anchor="middle"
						fill="#E5B567"
						font-family="monospace"
						font-size="10.5"
						font-weight="bold"
					>
						ex
					</text>
				</svg>
			{:else if iconKey === 'fastapi'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<circle cx="12" cy="12" r="10" fill="#009688" />
					<polygon points="13,5.5 7.5,13 11.5,13 10.8,18.5 16.5,11 12.5,11" fill="#FFFFFF" />
				</svg>
			{:else if iconKey === 'postgresql'}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="#60A5FA" stroke-width="2">
					<ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" />
					<path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
					<path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
				</svg>
			{:else if iconKey === 'mysql'}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="#F29111" stroke-width="2">
					<ellipse cx="12" cy="6" rx="7.5" ry="3" stroke="#38BDF8" />
					<path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" stroke="#38BDF8" />
					<path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
				</svg>
			{:else if iconKey === 'mongodb'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path
						d="M12 2.5C9.2 6.2 7.5 9.4 7.5 13c0 3.3 2 5.9 4.5 7.2 2.5-1.3 4.5-3.9 4.5-7.2 0-3.6-1.7-6.8-4.5-10.5Z"
						fill="#47A248"
					/>
					<line
						x1="12"
						y1="8"
						x2="12"
						y2="21.5"
						stroke="#B8E986"
						stroke-width="1.5"
						stroke-linecap="round"
					/>
				</svg>
			{:else if iconKey === 'neon'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<rect x="3" y="3" width="18" height="18" rx="4" fill="#00E599" />
					<path
						d="M8 16.5v-9l8 9v-9"
						fill="none"
						stroke="#090D16"
						stroke-width="2.4"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
			{:else if iconKey === 'supabase'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<polygon points="13.2,2.5 5,13.5 11.8,13.5 10.8,21.5 19,10.5 12.2,10.5" fill="#3ECF8E" />
				</svg>
			{:else if iconKey === 'github'}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="#F1F5F9">
					<path
						fill-rule="evenodd"
						clip-rule="evenodd"
						d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
					/>
				</svg>
			{:else if iconKey === 'ai'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path d="M11.5 2.5 13.6 8l5.4 2-5.4 2.1-2.1 5.4-2-5.4L4 10l5.5-2z" fill="#C084FC" />
					<path d="M18.5 14.5 19.4 17l2.6.9-2.6 1-.9 2.6-.9-2.6-2.6-1 2.6-.9z" fill="#F472B6" />
				</svg>
			{:else if iconKey === 'cloudflare'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path
						d="M6.5 18.5h11.3a3.8 3.8 0 0 0 .7-7.5A5.3 5.3 0 0 0 8 8.7a4 4 0 0 0-1.5 9.8Z"
						fill="#F38020"
					/>
				</svg>
			{:else if iconKey === 'vercel'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="#FFFFFF">
					<polygon points="12,4 21,19.5 3,19.5" />
				</svg>
			{:else if iconKey === 'render'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="#46E3B7">
					<path
						d="M18.2 4A5.8 5.8 0 0 0 12.4 9.8v.4a5.8 5.8 0 0 1-5.8 5.8H4v4h8.4v-4.2A5.8 5.8 0 0 1 18.2 10H20V4h-1.8Z"
					/>
				</svg>
			{:else if iconKey === 'keycloak'}
				<svg viewBox="0 0 24 24" class="h-5 w-5">
					<path
						d="M12 2.5 4.5 5.8v5.7c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5Z"
						fill="#0284C7"
						stroke="#38BDF8"
						stroke-width="1.4"
					/>
					<circle cx="12" cy="10" r="2.3" fill="none" stroke="#FDE047" stroke-width="1.8" />
					<path
						d="M12 12.3V17M12 15h2.2"
						stroke="#FDE047"
						stroke-width="1.8"
						stroke-linecap="round"
					/>
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="#E5B567" stroke-width="2">
					<polyline points="8 8 4 12 8 16" />
					<polyline points="16 8 20 12 16 16" />
					<line x1="13" y1="6" x2="11" y2="18" />
				</svg>
			{/if}
		</span>

		<span class="truncate text-sm font-bold text-slate-100 sm:text-base mobile-landscape:text-xs">
			{name}
		</span>
	</div>

	<!-- Bottom Row: Castle Timber & Brass Progress Bar -->
	<div
		class="relative h-4.5 w-full overflow-hidden rounded-lg border border-[#7C5232]/75 bg-[#151A22] mobile-landscape:h-4"
		role="progressbar"
		aria-label={name}
		aria-valuenow={clampedPercent}
		aria-valuemin={0}
		aria-valuemax={100}
	>
		<div
			style:width="{clampedPercent}%"
			class="h-full rounded-l-md bg-linear-to-r from-[#7C5232] via-[#A46E3E] to-[#D4A359] transition-[width] duration-300"
		></div>
		<span
			class="absolute inset-0 flex items-center justify-center font-sans text-xs leading-none font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] mobile-landscape:text-[11px]"
		>
			{clampedPercent}%
		</span>
	</div>
</div>
