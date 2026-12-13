import type { Lang } from '#lib/stores/i18n.svelte.ts';

export interface DialogChromeLabels {
	npcName: string;
	worldLabel: string;
	back: string;
	skip: string;
	next: string;
	restart: string;
	done: string;
}

export interface LanguageProficiency {
	id: 'khmer' | 'english' | 'japanese';
	name: Record<Lang, string>;
	levelLabel: Record<Lang, string>;
	percent: number;
}

export interface EducationEntry {
	id: string;
	school: Record<Lang, string>;
	period: string;
	degree: Record<Lang, string>;
	description: Record<Lang, string>;
}

export interface CourseEntry {
	id: string;
	title: Record<Lang, string>;
	provider: string;
	date: Record<Lang, string>;
}

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'tools';

export interface SkillItem {
	id: string;
	name: string;
	iconKey: string;
	percent: number;
}

export interface SkillCategory {
	id: SkillCategoryId;
	label: Record<Lang, string>;
	skills: ReadonlyArray<SkillItem>;
}

export const DIALOG_CHROME: Record<Lang, DialogChromeLabels> = {
	en: {
		npcName: 'NPC Guide',
		worldLabel: 'ABOUT',
		back: 'Back',
		skip: 'Skip',
		next: 'Next',
		restart: 'Restart',
		done: 'Done'
	},
	ja: {
		npcName: '案内人NPC',
		worldLabel: '自己紹介',
		back: 'もどる',
		skip: 'スキップ',
		next: '次へ',
		restart: '最初へ',
		done: '完了'
	}
};

export const ABOUT_NARRATOR_LINES: Record<Lang, readonly [string, string, string, string, string]> =
	{
		en: [
			"Welcome to the About World! Step inside the developer's study room. Click Next to explore who I am, my education, my core tech stack, and an at-a-glance summary.",
			"Hello, I'm Nang Vannet—a Full-Stack Web & Systems Developer based in Phnom Penh, Cambodia, turning ideas into usable digital products with thoughtful UX/UI.",
			'Here is my academic background and certified training path.',
			'Explore my core engineering toolkit by category below.',
			'Here is a quick summary of my profile, languages, and core tech stack.'
		],
		ja: [
			'ABOUTワールドへ ようこそ！ここは 私の 部屋です。『次へ』を 押して、私の こと、学校、使える 技術を 見てください。',
			'初めまして、ナン・ヴァンネット (Nang Vannet) です。カンボジアの プノンペンで Webや システムを 作っています。使いやすい デザイン (UX/UI)で アイデアを 形に します。',
			'私の 学校と オンラインコースの 勉強です。',
			'カテゴリごとに 私の 使える 技術を 見てください。',
			'私の 自己紹介、言語、得意な 技術の まとめです。'
		]
	};

export const ABOUT_PAGE_TITLES: Record<Lang, readonly [string, string, string, string, string]> = {
	en: ['Welcome', 'Profile & Languages', 'Education & Courses', 'Tech Skills', 'Summary'],
	ja: ['ようこそ', '私について', '学校・勉強', '使える 技術', 'まとめ']
};

export const ABOUT_LANGUAGES: ReadonlyArray<LanguageProficiency> = [
	{
		id: 'khmer',
		name: { en: 'Khmer', ja: 'クメール語' },
		levelLabel: { en: 'Native', ja: '母国語' },
		percent: 100
	},
	{
		id: 'english',
		name: { en: 'English', ja: '英語' },
		levelLabel: { en: 'Fluent', ja: '上手' },
		percent: 80
	},
	{
		id: 'japanese',
		name: { en: 'Japanese', ja: '日本語' },
		levelLabel: { en: 'JLPT N4 Level — Active Learning', ja: 'N4レベル・勉強中' },
		percent: 50
	}
];

export const ABOUT_EDUCATION: ReadonlyArray<EducationEntry> = [
	{
		id: 'aupp',
		school: {
			en: 'American University of Phnom Penh (AUPP)',
			ja: 'American University of Phnom Penh (AUPP)'
		},
		period: '2023 - 2026',
		degree: {
			en: 'Bachelor of Science in Software Development',
			ja: 'ソフトウェアかいはつ (Bachelor of Science in Software Development)'
		},
		description: {
			en: 'Majoring in full-stack modern web and mobile development.',
			ja: 'Webや アプリの 作り方を 勉強しました。'
		}
	},
	{
		id: 'beltei',
		school: {
			en: 'BELTEI International School',
			ja: 'BELTEI International School'
		},
		period: '2017 - 2022',
		degree: {
			en: 'High School Diploma',
			ja: '高校 卒業'
		},
		description: {
			en: 'Completed secondary studies.',
			ja: '高校の 勉強を 終わりました。'
		}
	}
];

export const ABOUT_COURSES: ReadonlyArray<CourseEntry> = [
	{
		id: 'meta-rn',
		title: {
			en: 'React Native Programming',
			ja: 'React Native Programming'
		},
		provider: 'Meta',
		date: { en: 'July 2025', ja: '2025年 7月' }
	},
	{
		id: 'google-ux',
		title: {
			en: 'Google UX/UI Design Certificate',
			ja: 'Google UX/UI Design Certificate'
		},
		provider: 'Google',
		date: { en: 'April 2025', ja: '2025年 4月' }
	},
	{
		id: 'meta-react',
		title: {
			en: 'Frontend Programming with React',
			ja: 'React Programming with React'
		},
		provider: 'Meta',
		date: { en: 'January 2025', ja: '2025年 1月' }
	}
];

export const ABOUT_SKILL_CATEGORIES: ReadonlyArray<SkillCategory> = [
	{
		id: 'frontend',
		label: { en: 'Frontend', ja: 'フロントエンド' },
		skills: [
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript', percent: 90 },
			{ id: 'sveltekit', name: 'SvelteKit', iconKey: 'sveltekit', percent: 80 },
			{ id: 'react', name: 'React', iconKey: 'react', percent: 80 },
			{ id: 'nextjs', name: 'Next.js', iconKey: 'nextjs', percent: 80 },
			{ id: 'vue3', name: 'Vue 3', iconKey: 'vue', percent: 80 },
			{ id: 'uxui', name: 'UX/UI Design', iconKey: 'uxui', percent: 80 },
			{ id: 'react-native', name: 'React Native', iconKey: 'reactnative', percent: 50 }
		]
	},
	{
		id: 'backend',
		label: { en: 'Backend', ja: 'バックエンド' },
		skills: [
			{ id: 'laravel', name: 'Laravel (PHP)', iconKey: 'laravel', percent: 80 },
			{ id: 'express', name: 'Express.js', iconKey: 'express', percent: 80 },
			{ id: 'fastapi', name: 'FastAPI', iconKey: 'fastapi', percent: 80 }
		]
	},
	{
		id: 'database',
		label: { en: 'Database', ja: 'データベース' },
		skills: [
			{ id: 'postgresql', name: 'PostgreSQL', iconKey: 'postgresql', percent: 80 },
			{ id: 'mysql', name: 'MySQL', iconKey: 'mysql', percent: 80 },
			{ id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb', percent: 80 },
			{ id: 'neon', name: 'Neon', iconKey: 'neon', percent: 80 },
			{ id: 'supabase', name: 'Supabase', iconKey: 'supabase', percent: 60 }
		]
	},
	{
		id: 'tools',
		label: { en: 'Tools & AI', ja: 'ツール・AI' },
		skills: [
			{ id: 'github', name: 'GitHub', iconKey: 'github', percent: 90 },
			{ id: 'vercel', name: 'Vercel', iconKey: 'vercel', percent: 90 },
			{ id: 'ai-agent', name: 'AI Agent', iconKey: 'ai', percent: 90 },
			{ id: 'render', name: 'Render', iconKey: 'render', percent: 80 },
			{ id: 'cloudflare', name: 'Cloudflare', iconKey: 'cloudflare', percent: 70 }
		]
	}
];

export const ABOUT_SUMMARY = {
	name: {
		en: 'Nang Vannet',
		ja: 'ナン・ヴァンネット (Nang Vannet)'
	},
	role: {
		en: 'Full-Stack Web & Systems Developer',
		ja: 'フルスタックWeb開発者'
	},
	education: {
		en: 'B.S. in Software Development — American University of Phnom Penh (AUPP)',
		ja: 'AUPPだいがく ソフトウェア開発 卒業'
	},
	coreStack: [
		{ id: 'sum-ts', name: 'TypeScript', iconKey: 'typescript', percent: 90 },
		{ id: 'sum-sveltekit', name: 'SvelteKit', iconKey: 'sveltekit', percent: 80 },
		{ id: 'sum-react', name: 'React', iconKey: 'react', percent: 80 },
		{ id: 'sum-nextjs', name: 'Next.js', iconKey: 'nextjs', percent: 80 },
		{ id: 'sum-vue3', name: 'Vue 3', iconKey: 'vue', percent: 80 },
		{ id: 'sum-laravel', name: 'Laravel', iconKey: 'laravel', percent: 80 },
		{ id: 'sum-express', name: 'Express.js', iconKey: 'express', percent: 80 },
		{ id: 'sum-fastapi', name: 'FastAPI', iconKey: 'fastapi', percent: 80 },
		{ id: 'sum-postgresql', name: 'PostgreSQL', iconKey: 'postgresql', percent: 80 },
		{ id: 'sum-mysql', name: 'MySQL', iconKey: 'mysql', percent: 80 },
		{ id: 'sum-mongodb', name: 'MongoDB', iconKey: 'mongodb', percent: 80 },
		{ id: 'sum-github', name: 'GitHub', iconKey: 'github', percent: 90 },
		{ id: 'sum-vercel', name: 'Vercel', iconKey: 'vercel', percent: 90 },
		{ id: 'sum-ai', name: 'AI Agent', iconKey: 'ai', percent: 90 }
	] as ReadonlyArray<SkillItem>
} as const;
