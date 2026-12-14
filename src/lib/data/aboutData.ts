export type DialogViewMode = 'story' | 'summary';

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'tools';

export interface BilingualText {
	en: string;
	ja: string;
}

export interface LanguageSkill {
	id: string;
	flagKey: 'kh' | 'en' | 'ja';
	name: BilingualText;
	levelLabel: BilingualText;
}

export interface InterestItem {
	id: string;
	icon: string;
	label: BilingualText;
}

export interface EducationItem {
	id: string;
	school: BilingualText;
	program: BilingualText;
	period: string;
}

export interface TechSkillItem {
	id: string;
	name: string;
	iconKey: string;
	percent: number;
}

export interface SkillCategory {
	id: SkillCategoryId;
	label: BilingualText;
	skills: ReadonlyArray<TechSkillItem>;
}

export const DIALOG_CHROME = {
	en: {
		npcName: 'NPC Guide',
		worldLabel: 'ABOUT',
		storyTab: 'Story',
		summaryTab: 'Summary',
		back: 'Back',
		next: 'Next',
		restart: 'Restart',
		done: 'Done',
		tapToContinue: 'Tap or click anywhere to continue ▼',
		tapToSkip: 'Tap or click anywhere to skip ▸'
	},
	ja: {
		npcName: '案内人NPC',
		worldLabel: '自己紹介',
		storyTab: 'ストーリー',
		summaryTab: 'まとめ',
		back: 'もどる',
		next: '次へ',
		restart: '最初へ',
		done: '完了',
		tapToContinue: '画面をタップ・クリックで次へ ▼',
		tapToSkip: '画面をタップ・クリックでスキップ ▸'
	}
} as const;

export const ABOUT_NARRATOR_LINES = {
	en: [
		"Welcome to Vannet's study, traveler! Step closer—this scroll reveals who he is, what drives him, and his life beyond code.",
		'Every builder needs a training ground. Behold the academies and pathways where his engineering craft was forged.',
		'Now open the armory—inspect the languages, frameworks, and tools he wields to bring worlds to life.',
		'The full adventurer dossier, condensed onto a single parchment for quick inspection.'
	],
	ja: [
		'ようこそ 旅人さん！ヴァンネットの 研究室へ 案内しましょう。この 巻物には 彼の 人柄と コード以外の 興味が 記されています。',
		'すべての 作り手には 鍛錬の場が あります。彼が 技術を 磨いた 学び舎と パスウェイを ご覧ください。',
		'武器庫を 開きましょう。彼が 世界を 形にするために 使いこなす 言語と フレームワークの 数々です。',
		'冒険者の すべてを 一枚の 羊皮紙に まとめた クイック・ドシエです。'
	]
} as const;

export const ABOUT_PAGE_TITLES = {
	en: ['PROFILE & BACKGROUND', 'EDUCATION & PATHWAY', 'TECH ARSENAL', 'ADVENTURER SUMMARY'],
	ja: ['プロフィール・背景', '学歴・ITパスウェイ', '技術スタック', '冒険者まとめ']
} as const;

export const ABOUT_PROFILE = {
	name: { en: 'Nang Vannet', ja: 'ナン・ヴァンネット（Nang Vannet）' },
	role: { en: 'Software Developer', ja: 'ソフトウェア開発者' },
	bio: {
		en: 'Loves turning ideas into real products people can actually use—crafting clean interfaces, dependable APIs, and interactive experiences from scratch.',
		ja: 'アイデアを「実際に使えるプロダクト」へと形にすることが好きです。洗練されたUI、堅牢なAPI、そして遊び心ある体験をゼロから作り上げます。'
	},
	location: { en: 'Phnom Penh, Cambodia', ja: 'プノンペン・カンボジア' },
	interestsHeading: { en: 'Outside of Coding', ja: 'コード以外の趣味・興味' },
	languagesHeading: { en: 'Languages', ja: '言語スキル' }
} as const;

export const ABOUT_INTERESTS: ReadonlyArray<InterestItem> = [
	{
		id: 'gaming',
		icon: '🎮',
		label: { en: 'Gaming', ja: 'ゲーム' }
	},
	{
		id: 'hangout',
		icon: '☕',
		label: { en: 'Hanging Out', ja: '友人との時間' }
	},
	{
		id: 'building',
		icon: '🛠️',
		label: { en: 'Building Projects', ja: '個人開発・プロジェクト制作' }
	},
	{
		id: 'discover',
		icon: '🧭',
		label: { en: 'Discovering New Tech', ja: '新しい技術の発見' }
	}
];

export const ABOUT_LANGUAGES: ReadonlyArray<LanguageSkill> = [
	{
		id: 'khmer',
		flagKey: 'kh',
		name: { en: 'Khmer', ja: 'クメール語' },
		levelLabel: { en: 'Native', ja: 'Native' }
	},
	{
		id: 'english',
		flagKey: 'en',
		name: { en: 'English', ja: '英語' },
		levelLabel: { en: 'Fluent', ja: 'Fluent' }
	},
	{
		id: 'japanese',
		flagKey: 'ja',
		name: { en: 'Japanese', ja: '日本語' },
		levelLabel: { en: 'N4 Level', ja: 'N4レベル' }
	}
];

export const ABOUT_EDUCATION: ReadonlyArray<EducationItem> = [
	{
		id: 'google-ux',
		school: {
			en: 'Google UX / UI Design Certificate (Coursera)',
			ja: 'Google UX / UI デザイン認定コース（Coursera）'
		},
		program: {
			en: 'User Experience & Interface Design Specialization',
			ja: 'ユーザー体験・インターフェース設計専門課程'
		},
		period: 'Completed'
	},
	{
		id: 'aupp',
		school: {
			en: 'American University of Phnom Penh (AUPP)',
			ja: 'American University of Phnom Penh（AUPP）'
		},
		program: {
			en: 'Bachelor of Science in Software Development',
			ja: 'ソフトウェア開発学士課程'
		},
		period: 'Sep 2023 – Dec 2026'
	},
	{
		id: 'nextmake',
		school: {
			en: 'Japanese IT Pathway Program (NEXTMAKE)',
			ja: '日本ITパスウェイプログラム（NEXTMAKE）'
		},
		program: {
			en: 'Japan Software Engineering Career Track',
			ja: '日本向けソフトウェアエンジニア育成コース'
		},
		period: 'Sep 2025 – Ongoing'
	}
];

export const ABOUT_SKILL_CATEGORIES: ReadonlyArray<SkillCategory> = [
	{
		id: 'frontend',
		label: { en: 'Frontend', ja: 'フロントエンド' },
		skills: [
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript', percent: 85 },
			{ id: 'react', name: 'React', iconKey: 'react', percent: 85 },
			{ id: 'nextjs', name: 'Next.js', iconKey: 'nextjs', percent: 85 },
			{ id: 'sveltekit', name: 'SvelteKit', iconKey: 'sveltekit', percent: 80 },
			{ id: 'vue', name: 'Vue 3', iconKey: 'vue', percent: 80 },
			{ id: 'uxui', name: 'UX / UI', iconKey: 'uxui', percent: 80 }
		]
	},
	{
		id: 'backend',
		label: { en: 'Backend', ja: 'バックエンド' },
		skills: [
			{ id: 'express', name: 'Express.js', iconKey: 'express', percent: 80 },
			{ id: 'laravel', name: 'Laravel', iconKey: 'laravel', percent: 80 },
			{ id: 'fastapi', name: 'FastAPI', iconKey: 'fastapi', percent: 80 },
			{ id: 'restapi', name: 'REST API', iconKey: 'restapi', percent: 90 },
			{ id: 'websocket', name: 'WebSocket', iconKey: 'websocket', percent: 80 }
		]
	},
	{
		id: 'database',
		label: { en: 'Database', ja: 'データベース' },
		skills: [
			{ id: 'mysql', name: 'MySQL', iconKey: 'mysql', percent: 80 },
			{ id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb', percent: 80 },
			{ id: 'postgresql', name: 'PostgreSQL', iconKey: 'postgresql', percent: 80 },
			{ id: 'neon', name: 'Neon', iconKey: 'neon', percent: 80 },
			{ id: 'supabase', name: 'Supabase', iconKey: 'supabase', percent: 70 }
		]
	},
	{
		id: 'tools',
		label: { en: 'Deployment', ja: 'デプロイ・ツール' },
		skills: [
			{ id: 'github', name: 'Git / GitHub', iconKey: 'github', percent: 85 },
			{ id: 'vercel', name: 'Vercel', iconKey: 'vercel', percent: 80 },
			{ id: 'render', name: 'Render', iconKey: 'render', percent: 80 },
			{ id: 'cloudflare', name: 'Cloudflare', iconKey: 'cloudflare', percent: 70 },
			{ id: 'keycloak', name: 'Keycloak', iconKey: 'keycloak', percent: 40 },
			{ id: 'ai', name: 'AI Agents', iconKey: 'ai', percent: 80 }
		]
	}
];
