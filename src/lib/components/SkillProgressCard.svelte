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
	class="flex flex-col gap-1.5 rounded-xl border border-border-default/35 bg-canvas/85 p-2.5 shadow-sm"
>
	<!-- Top Row: Inline SVG Icon + Skill Title -->
	<div class="flex items-center gap-2">
		<span
			class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-default/30 bg-surface text-accent-primary"
			aria-hidden="true"
		>
			{#if iconKey === 'typescript'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<rect x="3" y="3" width="18" height="18" rx="3" />
					<path d="M8 10h6M11 10v7M15 17c1 .4 2.5.4 2.5-1s-2.5-1.3-2.5-2.7c0-1.2 1.3-1.4 2.3-1" />
				</svg>
			{:else if iconKey === 'sveltekit'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M16.5 4.5a4 4 0 0 0-5.4-1l-5 3.3a4 4 0 0 0 .5 6.8l2.5 1.1-2.6 1.7a4 4 0 0 0 4.4 6.7l5-3.3a4 4 0 0 0-.5-6.8L13 11.9l2.5-1.7a4 4 0 0 0 1-5.7Z" />
				</svg>
			{:else if iconKey === 'react' || iconKey === 'reactnative'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8">
					<circle cx="12" cy="12" r="2" fill="currentColor" />
					<ellipse cx="12" cy="12" rx="9" ry="3.8" />
					<ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
					<ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
				</svg>
			{:else if iconKey === 'nextjs' || iconKey === 'vercel'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<polygon points="12,4 21,19 3,19" />
				</svg>
			{:else if iconKey === 'vue'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<polygon points="3,5 12,20 21,5 17,5 12,13.5 7,5" />
				</svg>
			{:else if iconKey === 'uxui'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<rect x="3" y="4" width="18" height="14" rx="2" />
					<path d="M8 20h8M7 9h4v4H7zM14 9h3M14 13h3" />
				</svg>
			{:else if iconKey === 'laravel' || iconKey === 'express' || iconKey === 'fastapi'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<rect x="4" y="4" width="16" height="6" rx="1.5" />
					<rect x="4" y="14" width="16" height="6" rx="1.5" />
					<circle cx="8" cy="7" r="1" fill="currentColor" />
					<circle cx="8" cy="17" r="1" fill="currentColor" />
				</svg>
			{:else if iconKey === 'postgresql' || iconKey === 'mysql' || iconKey === 'mongodb' || iconKey === 'neon' || iconKey === 'supabase'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<ellipse cx="12" cy="6" rx="7" ry="3" />
					<path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
					<path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
				</svg>
			{:else if iconKey === 'github'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="7" cy="6" r="2.5" />
					<circle cx="17" cy="8" r="2.5" />
					<circle cx="7" cy="18" r="2.5" />
					<path d="M7 8.5v7M17 10.5c0 3-3 4-10 4" />
				</svg>
			{:else if iconKey === 'ai'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
					<path d="M18 16l.8 2 2 .7-2 .8-.8 2-.8-2-2-.8 2-.7z" />
				</svg>
			{:else if iconKey === 'cloudflare' || iconKey === 'render'}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M6.5 18h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.7 8.5 4.2 4.2 0 0 0 6.5 18Z" />
				</svg>
			{:else}
				<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
					<polyline points="8 8 4 12 8 16" />
					<polyline points="16 8 20 12 16 16" />
					<line x1="13" y1="6" x2="11" y2="18" />
				</svg>
			{/if}
		</span>

		<span class="truncate text-xs font-semibold text-primary sm:text-sm">
			{name}
		</span>
	</div>

	<!-- Bottom Row: RPG Progress Bar with Centered Percentage -->
	<div
		class="relative h-4 w-full overflow-hidden rounded-lg border border-border-default/35 bg-surface"
		role="progressbar"
		aria-label={name}
		aria-valuenow={clampedPercent}
		aria-valuemin={0}
		aria-valuemax={100}
	>
		<div
			style:width="{clampedPercent}%"
			class="h-full rounded-l-md bg-action-secondary transition-[width] duration-300"
		></div>
		<span
			class="absolute inset-0 flex items-center justify-center font-sans text-[11px] leading-none font-bold text-primary drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
		>
			{clampedPercent}%
		</span>
	</div>
</div>
