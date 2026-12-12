<script lang="ts">
	export type Direction = 'up' | 'down' | 'left' | 'right';

	interface Props {
		onDirectionChange: (dir: Direction, pressed: boolean) => void;
		onAction: () => void;
		canInteract?: boolean;
		interactLabel?: string;
	}

	let {
		onDirectionChange,
		onAction,
		canInteract = false,
		interactLabel = 'Enter'
	}: Props = $props();

	let activeDirs = $state<Record<Direction, boolean>>({
		up: false,
		down: false,
		left: false,
		right: false
	});

	function setDirection(dir: Direction, pressed: boolean, event: PointerEvent): void {
		event.preventDefault();
		if (activeDirs[dir] === pressed) return;
		activeDirs[dir] = pressed;
		onDirectionChange(dir, pressed);
	}

	function handleActionPress(event: PointerEvent): void {
		event.preventDefault();
		onAction();
	}
</script>

<div
	class="pointer-events-none absolute inset-x-0 bottom-0 z-30 hidden touch-none items-end justify-between px-4 pb-3 select-none [-webkit-touch-callout:none] sm:px-6 sm:pb-5 touch-device:flex"
>
	<!-- Left: Transparent T-Pad (▲ on Top; ◀ ▼ ▶ on Bottom Row) -->
	<div
		class="pointer-events-auto grid grid-cols-3 grid-rows-2 gap-1.5"
		role="group"
		aria-label="Movement D-Pad"
	>
		<!-- Row 1: Climb Up / Jump -->
		<div aria-hidden="true"></div>
		<button
			type="button"
			aria-label="Move Up / Climb Up"
			onpointerdown={(e) => setDirection('up', true, e)}
			onpointerup={(e) => setDirection('up', false, e)}
			onpointerleave={(e) => setDirection('up', false, e)}
			onpointercancel={(e) => setDirection('up', false, e)}
			class="flex h-11 w-11 touch-none items-center justify-center rounded-lg border text-base font-bold transition-colors select-none [-webkit-touch-callout:none] mobile-landscape:h-10 mobile-landscape:w-10 {activeDirs.up
				? 'border-accent-gold bg-action-secondary/60 text-primary'
				: 'border-border-default/60 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]'}"
		>
			▲
		</button>
		<div aria-hidden="true"></div>

		<!-- Row 2: Left, Climb Down (Moved to Center), Right -->
		<button
			type="button"
			aria-label="Move Left"
			onpointerdown={(e) => setDirection('left', true, e)}
			onpointerup={(e) => setDirection('left', false, e)}
			onpointerleave={(e) => setDirection('left', false, e)}
			onpointercancel={(e) => setDirection('left', false, e)}
			class="flex h-11 w-11 touch-none items-center justify-center rounded-lg border text-base font-bold transition-colors select-none [-webkit-touch-callout:none] mobile-landscape:h-10 mobile-landscape:w-10 {activeDirs.left
				? 'border-accent-gold bg-action-secondary/60 text-primary'
				: 'border-border-default/60 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]'}"
		>
			◀
		</button>

		<button
			type="button"
			aria-label="Move Down / Climb Down"
			onpointerdown={(e) => setDirection('down', true, e)}
			onpointerup={(e) => setDirection('down', false, e)}
			onpointerleave={(e) => setDirection('down', false, e)}
			onpointercancel={(e) => setDirection('down', false, e)}
			class="flex h-11 w-11 touch-none items-center justify-center rounded-lg border text-base font-bold transition-colors select-none [-webkit-touch-callout:none] mobile-landscape:h-10 mobile-landscape:w-10 {activeDirs.down
				? 'border-accent-gold bg-action-secondary/60 text-primary'
				: 'border-border-default/60 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]'}"
		>
			▼
		</button>

		<button
			type="button"
			aria-label="Move Right"
			onpointerdown={(e) => setDirection('right', true, e)}
			onpointerup={(e) => setDirection('right', false, e)}
			onpointerleave={(e) => setDirection('right', false, e)}
			onpointercancel={(e) => setDirection('right', false, e)}
			class="flex h-11 w-11 touch-none items-center justify-center rounded-lg border text-base font-bold transition-colors select-none [-webkit-touch-callout:none] mobile-landscape:h-10 mobile-landscape:w-10 {activeDirs.right
				? 'border-accent-gold bg-action-secondary/60 text-primary'
				: 'border-border-default/60 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]'}"
		>
			▶
		</button>
	</div>

	<!-- Right: Theme-Matched Blue Punch / Portal Enter Button -->
	<div class="pointer-events-auto relative flex flex-col items-center">
		{#if canInteract}
			<span
				class="mb-2 rounded-lg border border-accent-primary bg-canvas/90 px-2.5 py-0.5 text-xs font-bold tracking-wide whitespace-nowrap text-accent-primary shadow-[0_0_12px_var(--color-accent-primary)]"
			>
				{interactLabel}
			</span>
		{/if}

		<button
			type="button"
			aria-label={canInteract ? interactLabel : 'Jump / Action'}
			onpointerdown={handleActionPress}
			class="flex h-15 w-15 touch-none items-center justify-center rounded-full border-2 transition-all duration-150 select-none [-webkit-touch-callout:none] active:scale-95 mobile-landscape:h-14 mobile-landscape:w-14 {canInteract
				? 'scale-105 animate-pulse border-primary bg-accent-primary text-canvas shadow-[0_0_24px_var(--color-accent-primary)] ring-4 ring-accent-primary/50'
				: 'border-accent-primary/70 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] hover:bg-accent-primary/20'}"
		>
			<svg viewBox="0 0 24 24" class="h-7 w-7 fill-current" aria-hidden="true">
				<path
					d="M6.5 10.5V7.75a1.75 1.75 0 1 1 3.5 0V9.5h.75V6.75a1.75 1.75 0 1 1 3.5 0V9.5h.75V7.75a1.75 1.75 0 1 1 3.5 0v3.5h.25A1.75 1.75 0 0 1 20.5 13v2.25A5.75 5.75 0 0 1 14.75 21h-4A5.75 5.75 0 0 1 5 15.25V12.5a2 2 0 0 1 1.5-1.94z"
				/>
			</svg>
		</button>
	</div>
</div>
