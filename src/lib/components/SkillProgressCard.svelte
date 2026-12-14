<script lang="ts">
	interface Props {
		name: string;
		iconKey: string;
		percent: number;
	}

	let { name, iconKey, percent }: Props = $props();
</script>

<div
	class="flex flex-col gap-2 rounded-xl bg-[#1A2029]/90 px-4 py-3 shadow-xs mobile-landscape:gap-1.5 mobile-landscape:px-3 mobile-landscape:py-2"
>
	<div class="flex items-center justify-between gap-2">
		<div class="flex items-center gap-2.5">
			<span class="flex h-5 w-5 shrink-0 items-center justify-center" aria-hidden="true">
				{#if iconKey === 'typescript'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5">
						<rect x="2" y="2" width="20" height="20" rx="2" fill="#3178C6" />
						<path
							d="M6.5 10.5h6M9.5 10.5v7M14.2 17.2c.9.4 2.3.5 2.6-.7.3-1.2-2.5-1.3-2.5-2.7 0-1.2 1.3-1.5 2.4-1"
							fill="none"
							stroke="#FFFFFF"
							stroke-width="2.2"
							stroke-linecap="round"
						/>
					</svg>
				{:else if iconKey === 'sveltekit'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#FF3E00"
						stroke-width="2.4"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M15 6.5 9 10.2l5.5 2.4-5.5 3.9" />
					</svg>
				{:else if iconKey === 'react'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#61DAFB"
						stroke-width="2"
					>
						<circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
						<ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
						<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
						<ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
					</svg>
				{:else if iconKey === 'nextjs'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#FFFFFF"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M7 17V7l10 11M17 7v6" />
					</svg>
				{:else if iconKey === 'vue'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5">
						<polygon points="2,4 12,21 22,4 17.5,4 12,13.5 6.5,4" fill="#42B883" />
					</svg>
				{:else if iconKey === 'uxui'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#A855F7">
						<circle cx="9" cy="7" r="3" />
						<circle cx="15" cy="7" r="3" />
						<circle cx="15" cy="13" r="3" />
						<circle cx="9" cy="13" r="3" />
						<circle cx="9" cy="18.5" r="2.5" />
					</svg>
				{:else if iconKey === 'restapi'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#F59E0B"
						stroke-width="2.2"
						stroke-linecap="round"
					>
						<path d="M8 4H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2" />
						<path d="M16 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2" />
					</svg>
				{:else if iconKey === 'websocket'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#10B981"
						stroke-width="2.2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M7 10l-4-4 4-4M3 6h14a4 4 0 0 1 4 4M17 14l4 4-4 4M21 18H7a4 4 0 0 1-4-4" />
					</svg>
				{:else if iconKey === 'laravel'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#FF2D20"
						stroke-width="2"
						stroke-linejoin="round"
					>
						<polygon points="4,7 8.5,4.5 13,7 13,13 8.5,15.5 4,13" />
						<polygon points="13,10 17,7.8 20.5,9.8 20.5,14.5 16.5,16.8 13,14.8" />
						<polyline points="8.5,15.5 8.5,19 13.5,21.5 18.5,18.8 18.5,15.6" />
					</svg>
				{:else if iconKey === 'express'}
					<span class="font-mono text-xs leading-none font-black text-slate-200">ex</span>
				{:else if iconKey === 'fastapi'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#14B8A6">
						<polygon points="13,3 6.5,13 11.5,13 10.5,21 17.5,11 12.5,11" />
					</svg>
				{:else if iconKey === 'postgresql' || iconKey === 'mysql'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#38BDF8"
						stroke-width="2"
					>
						<ellipse cx="12" cy="6" rx="7.5" ry="3" />
						<path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
						<path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" />
					</svg>
				{:else if iconKey === 'mongodb'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#4ADE80">
						<path
							d="M12 2.5C9.2 6.2 7.5 9.4 7.5 13c0 3.3 2 5.9 4.5 7.2 2.5-1.3 4.5-3.9 4.5-7.2 0-3.6-1.7-6.8-4.5-10.5Z"
						/>
					</svg>
				{:else if iconKey === 'neon'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#2DD4BF"
						stroke-width="2.6"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M7 17V7l10 10V7" />
					</svg>
				{:else if iconKey === 'supabase'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#3ECF8E">
						<polygon points="13.2,2.5 5,13.5 11.8,13.5 10.8,21.5 19,10.5 12.2,10.5" />
					</svg>
				{:else if iconKey === 'github'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#FFFFFF">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
						/>
					</svg>
				{:else if iconKey === 'vercel'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#FFFFFF">
						<polygon points="12,4 21,19.5 3,19.5" />
					</svg>
				{:else if iconKey === 'render'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#46E3B7">
						<path
							d="M18.2 4A5.8 5.8 0 0 0 12.4 9.8v.4a5.8 5.8 0 0 1-5.8 5.8H4v4h8.4v-4.2A5.8 5.8 0 0 1 18.2 10H20V4h-1.8Z"
						/>
					</svg>
				{:else if iconKey === 'cloudflare'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#F97316">
						<path d="M6.5 18.5h11.3a3.8 3.8 0 0 0 .7-7.5A5.3 5.3 0 0 0 8 8.7a4 4 0 0 0-1.5 9.8Z" />
					</svg>
				{:else if iconKey === 'keycloak'}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#38BDF8"
						stroke-width="2"
					>
						<path
							d="M12 2.5 4.5 5.8v5.7c0 4.8 3.2 9.1 7.5 10.3 4.3-1.2 7.5-5.5 7.5-10.3V5.8L12 2.5Z"
						/>
						<circle cx="12" cy="10" r="2" />
						<path d="M12 12v4.5" stroke-linecap="round" />
					</svg>
				{:else if iconKey === 'ai'}
					<svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="#C084FC">
						<path d="M11.5 2.5 13.6 8l5.4 2-5.4 2.1-2.1 5.4-2-5.4L4 10l5.5-2z" />
					</svg>
				{:else}
					<svg
						viewBox="0 0 24 24"
						class="h-4.5 w-4.5"
						fill="none"
						stroke="#E5B567"
						stroke-width="2.2"
					>
						<polyline points="8 8 4 12 8 16" />
						<polyline points="16 8 20 12 16 16" />
					</svg>
				{/if}
			</span>

			<span class="text-base font-bold text-slate-100 mobile-landscape:text-xs">{name}</span>
		</div>

		<span class="font-sans text-base font-bold text-[#F5D08A] mobile-landscape:text-xs">
			{percent}%
		</span>
	</div>

	<div class="h-2.5 w-full overflow-hidden rounded-full bg-[#11161D]">
		<div
			class="h-full rounded-full bg-linear-to-r from-[#C8964E] to-[#F5D08A] transition-all duration-300"
			style:width="{percent}%"
		></div>
	</div>
</div>
