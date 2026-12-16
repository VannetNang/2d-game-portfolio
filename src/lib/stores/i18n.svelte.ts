export type Lang = 'en' | 'ja';

const LANG_COOKIE_NAME = 'voki_lang';

const dictionary = {
	en: {
		role: 'Software Developer',
		home: 'Home',
		about: 'About',
		projects: 'Projects',
		experiences: 'Experiences',
		contact: 'Contact',
		exit: 'Exit',
		soundOn: 'Sound ON',
		soundOff: 'Sound OFF',
		rotateTitle: 'Please Rotate Your Phone',
		rotateSubtitle:
			'This project is made for landscape mode. Please turn your phone sideways to enter.',
		rotateStepsLabel: 'How to rotate:',
		rotateIosStep1: 'Swipe down from the top-right corner.',
		rotateIosStep2: 'Tap the Rotation Lock icon to turn it off.',
		rotateIosStep3: 'Turn your phone sideways.',
		rotateAndroidStep1: 'Swipe down from the top of your screen.',
		rotateAndroidStep2: 'Tap Auto-rotate to turn it on.',
		rotateAndroidStep3: 'Turn your phone sideways.',
		lobbyTitle: 'World Selection',
		lobbySubtitle: 'Enter a world name below or tap any world to warp in.',
		lobbyInputLabel: 'Enter World Name',
		lobbyInputPlaceholder: 'e.g. HOME, ABOUT, PROJECTS...',
		lobbyEnterButton: 'Enter World',
		lobbyAvailableHeading: 'Available Worlds',
		lobbyErrorInvalid: 'World not found. Please type or tap one of the available worlds below.',
		worldDescHome: 'Main spawn plaza & overview',
		worldDescAbout: 'Developer profile, skills & background',
		worldDescProjects: 'Featured web & mobile builds',
		worldDescExperiences: 'Internships & engineering timeline',
		worldDescContact: 'Social links & direct message'
	},
	ja: {
		role: 'ソフトウェア開発者',
		home: 'ホーム',
		about: '自己紹介',
		projects: '制作実績',
		experiences: '職務経歴',
		contact: '連絡先',
		exit: '出る',
		soundOn: '音 ON',
		soundOff: '音 OFF',
		rotateTitle: 'スマホを横向きにしてください',
		rotateSubtitle: 'このプロジェクトは横画面専用です。スマホを横向きにして入ってください。',
		rotateStepsLabel: '横画面にする方法：',
		rotateIosStep1: '画面の右上から下にスワイプします。',
		rotateIosStep2: '回転ロックのアイコンをタップしてオフにします。',
		rotateIosStep3: 'スマホを横向きにします。',
		rotateAndroidStep1: '画面の上から下にスワイプします。',
		rotateAndroidStep2: '「自動回転」をタップしてオンにします。',
		rotateAndroidStep3: 'スマホを横向きにします。',
		lobbyTitle: 'ワールド選択',
		lobbySubtitle: 'ワールド名を入力するか、下のワールドをタップして移動します。',
		lobbyInputLabel: 'ワールド名を入力',
		lobbyInputPlaceholder: '例: HOME, ABOUT, PROJECTS...',
		lobbyEnterButton: 'ワールドへ入る',
		lobbyAvailableHeading: '移動できるワールド',
		lobbyErrorInvalid:
			'ワールドが見つかりません。下のワールド名を入力するか、直接タップしてください。',
		worldDescHome: 'メイン広場・スタート地点',
		worldDescAbout: 'プロフィール・スキル・経歴概要',
		worldDescProjects: '制作したWeb・アプリ実績',
		worldDescExperiences: 'インターン・開発経験',
		worldDescContact: 'SNS・お問い合わせ'
	}
} as const;

export type TranslationKey = keyof typeof dictionary.en;

function persistLangCookie(value: Lang): void {
	if (typeof document === 'undefined') return;

	document.documentElement.lang = value;
	document.cookie = `${LANG_COOKIE_NAME}=${value}; path=/; max-age=31536000; SameSite=Lax`;
}

let currentLang = $state<Lang>('en');

/**
 * Initializes the reactive language state from SSR/layout data without persisting a cookie.
 */
export function initLang(lang: Lang): void {
	currentLang = lang;
}

/**
 * Toggles the active UI language between English ('en') and Japanese ('ja') and persists the cookie.
 */
export function toggleLang(): void {
	currentLang = currentLang === 'en' ? 'ja' : 'en';
	persistLangCookie(currentLang);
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
		persistLangCookie(value);
	},
	initLang,
	toggleLang,
	t
};
