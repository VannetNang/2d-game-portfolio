<script lang="ts">
	interface Props {
		flagKey: 'kh' | 'en' | 'ja';
		name: string;
		level: string;
	}

	let { flagKey, name, level }: Props = $props();
</script>

<span
	class="inline-flex items-center gap-2 rounded-md bg-[#1A2029]/85 px-3.5 py-1.5 text-base font-semibold text-slate-100 mobile-landscape:gap-1.5 mobile-landscape:px-2.5 mobile-landscape:py-1 mobile-landscape:text-[11px]"
>
	<span
		class="flex h-4 w-5.5 shrink-0 overflow-hidden rounded-sm shadow-xs mobile-landscape:h-3 mobile-landscape:w-4"
		aria-hidden="true"
	>
		{#if flagKey === 'kh'}
			<!-- Cambodia Flag -->
			<svg viewBox="0 0 24 16" class="h-full w-full">
				<rect width="24" height="16" fill="#032EA1" />
				<rect y="4" width="24" height="8" fill="#E00025" />
				<path d="M9 11h6v-1.5h-1v-2h-1.2V6h-1.6v1.5H10v2H9V11Z" fill="#FFFFFF" />
			</svg>
		{:else if flagKey === 'en'}
			<!-- United Kingdom Flag -->
			<svg viewBox="0 0 24 16" class="h-full w-full">
				<rect width="24" height="16" fill="#012169" />
				<path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" stroke-width="2.6" />
				<path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.3" />
				<path d="M12 0v16M0 8h24" stroke="#FFFFFF" stroke-width="4.4" />
				<path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.6" />
			</svg>
		{:else}
			<!-- Japan Flag -->
			<svg viewBox="0 0 24 16" class="h-full w-full">
				<rect width="24" height="16" fill="#FFFFFF" />
				<circle cx="12" cy="8" r="4.2" fill="#BC002D" />
			</svg>
		{/if}
	</span>

	<span>{name}</span>
	<span class="font-semibold text-[#F5D08A]">({level})</span>
</span>
