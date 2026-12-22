<script lang="ts">
	import type { Direction } from '#lib/data/character/types.ts';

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

	let baseEl = $state<HTMLDivElement | null>(null);
	let activePointerId = $state<number | null>(null);
	let knobOffset = $state({ x: 0, y: 0 });

	let activeDirs: Record<Direction, boolean> = {
		up: false,
		down: false,
		left: false,
		right: false
	};

	function syncDirection(dir: Direction, pressed: boolean): void {
		if (activeDirs[dir] === pressed) return;
		activeDirs[dir] = pressed;
		onDirectionChange(dir, pressed);
	}

	function updateKnob(clientX: number, clientY: number): void {
		if (!baseEl) return;
		const rect = baseEl.getBoundingClientRect();
		const centerX = rect.left + rect.width / 2;
		const centerY = rect.top + rect.height / 2;

		// Scale travel radius and deadzones proportionally to the rendered joystick size
		const maxRadius = rect.width * 0.3;
		const deadzoneX = rect.width * 0.1;
		const deadzoneY = rect.height * 0.125;

		let dx = clientX - centerX;
		let dy = clientY - centerY;
		const dist = Math.hypot(dx, dy);

		if (dist > maxRadius) {
			dx = (dx / dist) * maxRadius;
			dy = (dy / dist) * maxRadius;
		}

		knobOffset = { x: dx, y: dy };

		syncDirection('left', dx < -deadzoneX);
		syncDirection('right', dx > deadzoneX);
		syncDirection('up', dy < -deadzoneY);
		syncDirection('down', dy > deadzoneY);
	}

	function handlePointerDown(event: PointerEvent): void {
		event.preventDefault();
		if (activePointerId !== null) return;
		activePointerId = event.pointerId;
		baseEl?.setPointerCapture(event.pointerId);
		updateKnob(event.clientX, event.clientY);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (event.pointerId !== activePointerId) return;
		event.preventDefault();
		updateKnob(event.clientX, event.clientY);
	}

	function resetJoystick(event: PointerEvent): void {
		if (event.pointerId !== activePointerId) return;
		event.preventDefault();
		activePointerId = null;
		knobOffset = { x: 0, y: 0 };
		syncDirection('left', false);
		syncDirection('right', false);
		syncDirection('up', false);
		syncDirection('down', false);
	}

	function handleActionPress(event: PointerEvent): void {
		event.preventDefault();
		onAction();
	}
</script>

<div
	class="pointer-events-none absolute inset-x-0 bottom-0 z-30 hidden touch-none items-center justify-between px-5 pb-4 select-none [-webkit-touch-callout:none] sm:px-7 sm:pb-5 tablet-landscape:px-12 tablet-landscape:pb-12 touch-device:flex"
	style="
		padding-left: max(1.25rem, env(safe-area-inset-left));
		padding-right: max(1.25rem, env(safe-area-inset-right));
		padding-bottom: max(1rem, env(safe-area-inset-bottom));
	"
>
	<!-- Left: Responsive Analog Joystick -->
	<div
		bind:this={baseEl}
		role="slider"
		tabindex="0"
		aria-label="Movement Joystick"
		aria-valuenow={Math.round(knobOffset.x)}
		onpointerdown={handlePointerDown}
		onpointermove={handlePointerMove}
		onpointerup={resetJoystick}
		onpointercancel={resetJoystick}
		class="pointer-events-auto relative flex h-20 w-20 touch-none items-center justify-center rounded-full border-2 transition-colors select-none [-webkit-touch-callout:none] sm:h-24 sm:w-24 tablet-landscape:h-32 tablet-landscape:w-32 {activePointerId !==
		null
			? 'border-accent-primary bg-canvas/35 shadow-[0_0_18px_rgba(0,180,216,0.35)]'
			: 'border-accent-primary/45 bg-canvas/20 backdrop-blur-[2px]'}"
	>
		<!-- Inner Draggable Thumb Circle -->
		<div
			style:transform="translate3d({knobOffset.x}px, {knobOffset.y}px, 0)"
			class="pointer-events-none h-8 w-8 rounded-full border-2 shadow-lg sm:h-9 sm:w-9 tablet-landscape:h-12 tablet-landscape:w-12 {activePointerId !==
			null
				? 'border-primary bg-accent-primary shadow-[0_0_16px_var(--color-accent-primary)]'
				: 'border-accent-primary/80 bg-accent-primary/35 transition-transform duration-150'}"
		></div>
	</div>

	<!-- Right: Theme-Matched Blue Punch / Portal Enter Button (Centered with Joystick) -->
	<div class="pointer-events-auto relative flex items-center justify-center">
		{#if canInteract}
			<span
				class="absolute bottom-full mb-2 rounded-lg border border-accent-primary bg-canvas/90 px-2.5 py-0.5 text-xs font-bold tracking-wide whitespace-nowrap text-accent-primary shadow-[0_0_12px_var(--color-accent-primary)] tablet-landscape:mb-3 tablet-landscape:px-3 tablet-landscape:py-1 tablet-landscape:text-sm"
			>
				{interactLabel}
			</span>
		{/if}

		<button
			type="button"
			aria-label={canInteract ? interactLabel : 'Jump / Action'}
			onpointerdown={handleActionPress}
			class="flex h-14 w-14 touch-none items-center justify-center rounded-full border-2 transition-all duration-150 select-none [-webkit-touch-callout:none] active:scale-95 sm:h-15 sm:w-15 tablet-landscape:h-20 tablet-landscape:w-20 {canInteract
				? 'scale-105 animate-pulse border-primary bg-accent-primary text-canvas shadow-[0_0_24px_var(--color-accent-primary)] ring-4 ring-accent-primary/50'
				: 'border-accent-primary/70 bg-transparent text-accent-primary drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] hover:bg-accent-primary/20'}"
		>
			<svg
				viewBox="0 0 24 24"
				class="h-6 w-6 sm:h-7 sm:w-7 tablet-landscape:h-9 tablet-landscape:w-9"
				aria-hidden="true"
			>
				<rect
					x="6.5"
					y="6.5"
					width="11"
					height="11"
					rx="1.5"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
				/>
			</svg>
		</button>
	</div>
</div>
