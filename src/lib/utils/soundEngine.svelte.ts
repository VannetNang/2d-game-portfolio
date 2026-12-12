const SOUND_COOKIE_KEY = 'voki_sfx';

const SFX_CLICK_SRC = '/audios/button-click.mp3';
const SFX_EXIT_SRC = '/audios/exit-sound.mp3';
const BGM_WORLD_SRC = '/audios/main-world-bgm-chill.mp3';
const BGM_LOBBY_SRC = '/audios/world-lobby-chill.mp3';

const SFX_CLICK_VOLUME = 0.45;
const SFX_EXIT_VOLUME = 0.55;
const BGM_WORLD_VOLUME = 0.25;
const BGM_LOBBY_VOLUME = 0.35;
const BGM_ENTRY_DELAY_MS = 500;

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
let ssrHydrated = false;
let worldBgmAudio: HTMLAudioElement | null = null;
let lobbyBgmAudio: HTMLAudioElement | null = null;
let activePathname: string | null = null;
let bgmDelayTimer: ReturnType<typeof setTimeout> | null = null;
let unlockAttached = false;
const sfxCache: Record<string, HTMLAudioElement> = {};

function clearBgmDelayTimer(): void {
	if (bgmDelayTimer !== null) {
		clearTimeout(bgmDelayTimer);
		bgmDelayTimer = null;
	}
}

function stopAudioElement(audio: HTMLAudioElement | null): void {
	if (typeof window === 'undefined' || !audio) return;

	audio.pause();
	audio.currentTime = 0;
}

function removeUnlockListeners(): void {
	if (typeof window === 'undefined' || !unlockAttached) return;

	for (const eventName of UNLOCK_EVENTS) {
		window.removeEventListener(eventName, handleFirstInteraction, true);
		document.removeEventListener(eventName, handleFirstInteraction, true);
	}
	unlockAttached = false;
}

function handleFirstInteraction(): void {
	if (!soundEnabledState || bgmDelayTimer !== null) return;

	const currentPath =
		activePathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
	if (currentPath === '/worlds') {
		playBgmLobby();
	} else {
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

function startBgmTrack(kind: 'world' | 'lobby'): void {
	if (typeof window === 'undefined' || !soundEnabledState) return;

	try {
		let audio: HTMLAudioElement;
		if (kind === 'world') {
			if (!worldBgmAudio) {
				worldBgmAudio = new Audio(BGM_WORLD_SRC);
				worldBgmAudio.loop = true;
				worldBgmAudio.volume = BGM_WORLD_VOLUME;
			}
			audio = worldBgmAudio;
		} else {
			if (!lobbyBgmAudio) {
				lobbyBgmAudio = new Audio(BGM_LOBBY_SRC);
				lobbyBgmAudio.loop = true;
				lobbyBgmAudio.volume = BGM_LOBBY_VOLUME;
			}
			audio = lobbyBgmAudio;
		}

		if (!audio.paused) return;

		void audio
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
 * Hydrates reactive sound state from initial SSR data once so subsequent client navigations never overwrite live user toggles.
 */
export function initSound(enabled: boolean): void {
	if (ssrHydrated) return;
	ssrHydrated = true;
	soundEnabledState = enabled;
	if (!enabled) {
		stopBgm();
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
	stopAudioElement(lobbyBgmAudio);
	startBgmTrack('world');
}

/**
 * Starts looping the /worlds lobby background music if sound is enabled and not already playing.
 */
export function playBgmLobby(): void {
	stopAudioElement(worldBgmAudio);
	startBgmTrack('lobby');
}

/**
 * Stops all background music tracks and clears pending transition timers.
 */
export function stopBgm(): void {
	clearBgmDelayTimer();
	removeUnlockListeners();
	stopAudioElement(worldBgmAudio);
	stopAudioElement(lobbyBgmAudio);
}

/**
 * Synchronizes background music playback with the current route pathname.
 * Entering /worlds switches immediately to lobby BGM; leaving /worlds delays world BGM by 500ms.
 */
export function syncBgm(pathname: string): void {
	const wasInLobby = activePathname === '/worlds';
	activePathname = pathname;
	clearBgmDelayTimer();

	if (!soundEnabledState) {
		stopBgm();
		return;
	}

	if (pathname === '/worlds') {
		stopAudioElement(worldBgmAudio);
		playBgmLobby();
		return;
	}

	stopAudioElement(lobbyBgmAudio);

	if (wasInLobby) {
		bgmDelayTimer = setTimeout(() => {
			bgmDelayTimer = null;
			if (soundEnabledState && activePathname !== '/worlds') {
				playBgmWorld();
			}
		}, BGM_ENTRY_DELAY_MS);
		return;
	}

	playBgmWorld();
}

/**
 * Single global audio toggle: persists voki_sfx cookie and immediately starts or stops all audio across every route.
 */
export function toggleSound(): void {
	soundEnabledState = !soundEnabledState;
	ssrHydrated = true;
	persistSoundEnabled(soundEnabledState);

	if (!soundEnabledState) {
		stopBgm();
		return;
	}

	clearBgmDelayTimer();
	playNext();

	const currentPath =
		activePathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
	if (currentPath === '/worlds') {
		playBgmLobby();
	} else {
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
	playBgmLobby,
	stopBgm,
	syncBgm
};
