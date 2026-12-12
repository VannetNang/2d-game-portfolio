export type Lang = 'en' | 'ja';

const dictionary = {
	en: {
		role: 'Software Developer',
		about: 'About',
		projects: 'Projects',
		experiences: 'Experiences',
		contact: 'Contact',
		exit: 'Exit',
		soundOn: 'Sound ON',
		soundOff: 'Sound OFF'
	},
	ja: {
		role: 'ソフトウェア開発者',
		about: '自己紹介',
		projects: '制作実績',
		experiences: '職務経歴',
		contact: '連絡先',
		exit: '出る',
		soundOn: '音 ON',
		soundOff: '音 OFF'
	}
} as const;

export type TranslationKey = keyof typeof dictionary.en;

let currentLang = $state<Lang>('en');

/**
 * Toggles the active UI language between English ('en') and Japanese ('ja').
 */
export function toggleLang(): void {
	currentLang = currentLang === 'en' ? 'ja' : 'en';
}

/**
 * Returns the localized string for the given dictionary key in the active language.
 */
export function t(key: TranslationKey): string {
	return dictionary[currentLang][key];
}

export const i18n = {
	get lang(): Lang {
		return currentLang;
	},
	set lang(value: Lang) {
		currentLang = value;
	},
	toggleLang,
	t
};
