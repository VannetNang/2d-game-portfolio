<script lang="ts">
	interface Props {
		open: boolean;
		variant?: 'inline' | 'floating';
		ontoggle: () => void;
	}

	let { open, variant = 'inline', ontoggle }: Props = $props();
</script>

<button
	type="button"
	onclick={ontoggle}
	aria-pressed={open}
	aria-label={open ? 'Hide top bar' : 'Show top bar'}
	title={open ? 'Hide top bar' : 'Show top bar'}
	class="box-border flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-accent-primary/80 text-accent-primary transition-colors hover:border-accent-primary hover:bg-accent-primary/20 active:scale-95 min-[1440px]:hidden mobile-landscape:h-8 mobile-landscape:w-8 {variant ===
	'floating'
		? 'fixed top-4 right-4 z-50 bg-surface/90 shadow-[0_0_12px_rgba(56,189,248,0.28)] backdrop-blur-xs sm:right-6 mobile-landscape:top-3 mobile-landscape:right-3'
		: 'bg-accent-primary/15'}"
>
	{#if open}
		<!-- Open Eye Icon (Topbar visible -> tap to hide) -->
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="h-5 w-5 mobile-landscape:h-4 mobile-landscape:w-4"
			aria-hidden="true"
		>
			<path
				d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
			/>
			<circle cx="12" cy="12" r="3" />
		</svg>
	{:else}
		<!-- Closed Eye Icon (Topbar hidden -> tap to reveal) -->
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2.2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="h-5 w-5 mobile-landscape:h-4 mobile-landscape:w-4"
			aria-hidden="true"
		>
			<path d="m15 18-.722-3.25" />
			<path d="M2 8a10.645 10.645 0 0 0 20 0" />
			<path d="m20 15-1.726-2.05" />
			<path d="m4 15 1.726-2.05" />
			<path d="m9 18 .722-3.25" />
		</svg>
	{/if}
</button>
