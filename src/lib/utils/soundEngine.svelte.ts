const SFX_CLICK_SRC = '/audios/button-click.mp3';
const SFX_EXIT_SRC = '/audios/exit-sound.mp3';
const BGM_WORLD_SRC = '/audios/main-world-bgm-chill.mp3';

const SFX_CLICK_VOLUME = 0.45;
const SFX_EXIT_VOLUME = 0.55;
const BGM_WORLD_VOLUME = 0.25;

let soundEnabledState = $state(false);
let bgmAudio: HTMLAudioElement | null = null;
let activePathname: string | null = null;
const sfxCache: Record<string, HTMLAudioElement> = {};

function playSfx(src: string, volume: number): void {
	if (typeof window === 'undefined' || !soundEnabledState) return;

	try {
		let base = sfxCache[src];
		if (!base) {
			base = new Audio(src);
			base.preload = 'auto';
			sfxCache[src] = base;
		}

		const instance = base.cloneNode(true) as HTMLAudioElement;
		instance.volume = volume;
		void instance.play().catch(() => {});
	} catch {
		// Ignore playback errors when blocked by browser autoplay policy
	}
}

/**
 * Returns whether audio is currently enabled.
 */
export function getSoundEnabled(): boolean {
	return soundEnabledState;
}

/**
 * Plays the shared UI click sound effect.
 */
export function playNext(): void {
	playSfx(SFX_CLICK_SRC, SFX_CLICK_VOLUME);
}

/**
 * Plays the world exit door/warp sound effect.
 */
export function playExit(): void {
	playSfx(SFX_EXIT_SRC, SFX_EXIT_VOLUME);
}

/**
 * Starts looping the in-world background music if sound is enabled and not already playing.
 */
export function playBgmWorld(): void {
	if (typeof window === 'undefined' || !soundEnabledState) return;

	try {
		if (!bgmAudio) {
			bgmAudio = new Audio(BGM_WORLD_SRC);
			bgmAudio.loop = true;
			bgmAudio.volume = BGM_WORLD_VOLUME;
		}

		if (!bgmAudio.paused) return;

		void bgmAudio.play().catch(() => {});
	} catch {
		// Ignore playback errors when blocked by browser autoplay policy
	}
}

/**
 * Pauses and resets the background music track.
 */
export function stopBgm(): void {
	if (typeof window === 'undefined' || !bgmAudio) return;

	bgmAudio.pause();
	bgmAudio.currentTime = 0;
}

/**
 * Synchronizes background music playback with the current route pathname.
 */
export function syncBgm(pathname: string): void {
	activePathname = pathname;

	if (pathname === '/worlds' || !soundEnabledState) {
		stopBgm();
		return;
	}

	playBgmWorld();
}

/**
 * Toggles global audio on/off, immediately playing click SFX and starting world BGM when turned on.
 */
export function toggleSound(): void {
	soundEnabledState = !soundEnabledState;

	if (!soundEnabledState) {
		stopBgm();
		return;
	}

	playNext();

	const currentPath =
		activePathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
	if (currentPath !== '/worlds') {
		playBgmWorld();
	}
}

export const soundEngine = {
	get soundEnabled(): boolean {
		return soundEnabledState;
	},
	toggleSound,
	playNext,
	playExit,
	playBgmWorld,
	stopBgm,
	syncBgm
};
