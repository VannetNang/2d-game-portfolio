const SOUND_COOKIE_KEY = 'voki_sfx';

const SFX_CLICK_SRC = '/audios/button-click.mp3';
const SFX_EXIT_SRC = '/audios/exit-sound.mp3';
const BGM_WORLD_SRC = '/audios/main-world-bgm-chill.mp3';

const SFX_CLICK_VOLUME = 0.45;
const SFX_EXIT_VOLUME = 0.55;
const BGM_WORLD_VOLUME = 0.25;

const UNLOCK_EVENTS = ['pointerdown', 'touchstart', 'keydown', 'click'] as const;

function readCookieSoundEnabled(): boolean {
	if (typeof document === 'undefined') return false;

	const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${SOUND_COOKIE_KEY}=([^;]*)`));
	return match?.[1] === 'true';
}

function persistSoundEnabled(enabled: boolean): void {
	if (typeof document === 'undefined') return;

	document.cookie = `${SOUND_COOKIE_KEY}=${enabled}; path=/; max-age=31536000; SameSite=Lax`;
}

let soundEnabledState = $state(readCookieSoundEnabled());
let bgmAudio: HTMLAudioElement | null = null;
let activePathname: string | null = null;
let unlockAttached = false;
const sfxCache: Record<string, HTMLAudioElement> = {};

function removeUnlockListeners(): void {
	if (typeof window === 'undefined' || !unlockAttached) return;

	for (const eventName of UNLOCK_EVENTS) {
		window.removeEventListener(eventName, handleFirstInteraction, true);
		document.removeEventListener(eventName, handleFirstInteraction, true);
	}
	unlockAttached = false;
}

function handleFirstInteraction(): void {
	const currentPath =
		activePathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
	if (soundEnabledState && currentPath !== '/worlds') {
		playBgmWorld();
	}
}

function attachUnlockListeners(): void {
	if (typeof window === 'undefined' || unlockAttached) return;

	unlockAttached = true;
	for (const eventName of UNLOCK_EVENTS) {
		window.addEventListener(eventName, handleFirstInteraction, true);
		document.addEventListener(eventName, handleFirstInteraction, true);
	}
}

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
 * Initializes reactive sound state from SSR/layout data so server HTML and client hydration match.
 */
export function initSound(enabled: boolean): void {
	soundEnabledState = enabled;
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

		void bgmAudio
			.play()
			.then(() => {
				removeUnlockListeners();
			})
			.catch(() => {
				if (soundEnabledState) {
					attachUnlockListeners();
				}
			});
	} catch {
		if (soundEnabledState) {
			attachUnlockListeners();
		}
	}
}

/**
 * Pauses and resets the background music track.
 */
export function stopBgm(): void {
	removeUnlockListeners();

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
	persistSoundEnabled(soundEnabledState);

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
	initSound,
	toggleSound,
	playNext,
	playExit,
	playBgmWorld,
	stopBgm,
	syncBgm
};
