export interface BilingualText {
	en: string;
	ja: string;
}

export type SocialPlatformId = 'telegram' | 'github' | 'email' | 'linkedin';

export interface SocialLinkItem {
	id: SocialPlatformId;
	label: BilingualText;
	handle: string;
	href: string;
	accentClass: string;
	iconColorClass: string;
}

export const CONTACT_CHROME = {
	en: {
		heading: 'Get In Touch',
		availabilityBadge: 'Open to Software Developer Roles',
		subtitle:
			'Feel free to reach out directly via Telegram, GitHub, Email, or LinkedIn—or grab a copy of my latest resume below.',
		resumeTitle: 'Download Resume (PDF)',
		resumeSubtitle: 'Nang Vannet — Full-Stack & Software Developer'
	},
	ja: {
		heading: 'お問い合わせ',
		availabilityBadge: 'ソフトウェア開発職の採用募集中',
		subtitle:
			'Telegram・GitHub・メール・LinkedInからお気軽にご連絡ください。最新の履歴書（PDF）も以下からダウンロードできます。',
		resumeTitle: '履歴書をダウンロード (PDF)',
		resumeSubtitle: 'Nang Vannet — フルスタック・ソフトウェア開発者'
	}
} as const;

export const CONTACT_NARRATOR_LINES = {
	en: [
		'You have reached the Messenger’s Keep! Connect directly with Vannet through Telegram, GitHub, Email, or LinkedIn—or download his PDF resume.'
	],
	ja: [
		'通信の砦へようこそ！Telegram・GitHub・メール・LinkedInから直接連絡するか、PDF版の履歴書をダウンロードできます。'
	]
} as const;

export const CONTACT_PAGE_TITLES = {
	en: ['CONTACT & RESUME'],
	ja: ['連絡先・履歴書']
} as const;

export const SOCIAL_LINKS: ReadonlyArray<SocialLinkItem> = [
	{
		id: 'telegram',
		label: { en: 'Telegram', ja: 'Telegram（テレグラム）' },
		handle: '@VannetNang',
		href: 'https://t.me/VannetNang',
		accentClass: 'hover:border-sky-400/70 hover:bg-sky-950/40',
		iconColorClass: 'text-sky-300'
	},
	{
		id: 'github',
		label: { en: 'GitHub', ja: 'GitHub（ギットハブ）' },
		handle: 'github.com/VannetNang',
		href: 'https://github.com/VannetNang',
		accentClass: 'hover:border-slate-300/70 hover:bg-slate-800/70',
		iconColorClass: 'text-slate-100'
	},
	{
		id: 'email',
		label: { en: 'Email', ja: 'メール' },
		handle: 'vannetnang59@gmail.com',
		href: 'mailto:vannetnang59@gmail.com',
		accentClass: 'hover:border-amber-400/70 hover:bg-amber-950/35',
		iconColorClass: 'text-[#F5D08A]'
	},
	{
		id: 'linkedin',
		label: { en: 'LinkedIn', ja: 'LinkedIn（リンクトイン）' },
		handle: 'in/vannetnang',
		href: 'https://www.linkedin.com/in/vannetnang/',
		accentClass: 'hover:border-blue-400/70 hover:bg-blue-950/40',
		iconColorClass: 'text-blue-300'
	}
];

export const RESUME_DOWNLOAD = {
	href: 'resume/developer-resume.pdf',
	filename: 'Nang_Vannet_Software_Developer_Resume.pdf'
} as const;
