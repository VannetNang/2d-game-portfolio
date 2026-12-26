export interface BilingualText {
	en: string;
	ja: string;
}

export interface ExperienceTechItem {
	id: string;
	name: string;
	iconKey: string;
}

export interface ExperienceItem {
	id: string;
	logo: string;
	role: BilingualText;
	company: BilingualText;
	period: BilingualText;
	summary: BilingualText;
	techStack: ReadonlyArray<ExperienceTechItem>;
	responsibilities: {
		en: ReadonlyArray<string>;
		ja: ReadonlyArray<string>;
	};
}

export const EXPERIENCES_CHROME = {
	en: {
		responsibilitiesHeading: 'Responsibilities & Impact',
		summaryResponsibilitiesLabel: 'Responsibilities'
	},
	ja: {
		responsibilitiesHeading: '担当業務・成果',
		summaryResponsibilitiesLabel: '担当業務'
	}
} as const;

export const EXPERIENCES_NARRATOR_LINES = {
	en: [
		'Welcome to the Guild Hall of Experience! Here is Vannet’s internship at One More Limited, building real-time delivery tracking and POS integrations.',
		'Before that, he volunteered at One More Restaurant—architecting role-based access, OTP verification, and automated Telegram alerts.',
		'Behold the full Career Timeline—both engineering roles connected chronologically with key responsibilities.'
	],
	ja: [
		'経験のギルドホールへようこそ！ここでは One More Limited でのリアルタイム配送追跡と POS連携の開発インターンを紹介します。',
		'その前には One More Restaurant のボランティア開発者として、RBAC権限管理や OTP認証、Telegram通知を構築しました。',
		'これまでのキャリアタイムラインです。2つの開発経験と主な担当業務を時系列で一覧できます。'
	]
} as const;

export const EXPERIENCES_PAGE_TITLES = {
	en: ['ONE MORE LIMITED', 'ONE MORE RESTAURANT', 'EXPERIENCE TIMELINE'],
	ja: ['ONE MORE LIMITED', 'ONE MORE RESTAURANT', '職務経歴タイムライン']
} as const;

export const WORK_EXPERIENCES: ReadonlyArray<ExperienceItem> = [
	{
		id: 'one-more-limited',
		logo: '/images/one-more-limited-logo.webp',
		role: {
			en: 'Developer, Application Development (Intern)',
			ja: 'フルスタック開発 (インターン)'
		},
		company: {
			en: 'One More Limited',
			ja: 'One More Limited'
		},
		period: {
			en: 'May 2026 - Aug 2026',
			ja: '2026年5月 - 2026年8月'
		},
		summary: {
			en: 'Built OMR Smart Order & Delivery, a live GPS tracking PWA for delivery drivers and customers, and upgraded the main POS system so cashiers can assign drivers and share tracking links.',
			ja: 'ドライバーのリアルタイムGPS追跡ができる配送Webアプリ「OMR Smart Order & Delivery」を開発し、レジ担当者がドライバーの割り当てや追跡リンクの発行を行えるよう既存POSシステムを拡張しました。'
		},
		techStack: [
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript' },
			{ id: 'react', name: 'React', iconKey: 'react' },
			{ id: 'fastapi', name: 'fastapi', iconKey: 'fastapi' },
			{ id: 'websocket', name: 'WebSocket', iconKey: 'websocket' },
			{ id: 'restapi', name: 'REST API', iconKey: 'restapi' }
		],
		responsibilities: {
			en: [
				'Drafted UIs in Figma and wrote Product & Technical Requirement Documents (PRD, TRD).',
				'Developed a Driver Delivery Tracking PWA with driver accounts and a customer live-location tracking page.',
				'Implemented real-time GPS tracking between customers and drivers using WebSockets.',
				'Integrated Google Maps UI & OSRM for delivery route optimization.',
				'Implemented new features in the existing POS system and connected them with the PWA.'
			],
			ja: [
				'FigmaでUIデザインを作成し、製品要件定義書 (PRD) および技術仕様書 (TRD) を執筆。',
				'ドライバー専用アカウントと顧客向けリアルタイム位置追跡ページを備えた配送追跡PWAを開発。',
				'WebSocketを活用し、ドライバーと顧客間のリアルタイムGPS位置情報通信を実装。',
				'Google Maps UIとOSRMを統合し、配送ルートの可視化と経路最適化を実現。',
				'既存POSシステムに新機能を追加し、配送追跡PWAとのデータ連携を構築。'
			]
		}
	},
	{
		id: 'one-more-restaurant',
		logo: '/images/one-more-restaurant-logo.webp',
		role: {
			en: 'Full-Stack Developer (Volunteer)',
			ja: 'フルスタック開発 (ボランティア)'
		},
		company: {
			en: 'One More Restaurant',
			ja: 'One More Restaurant'
		},
		period: {
			en: 'Jan 2026 - Apr 2026',
			ja: '2026年1月 - 2026年4月'
		},
		summary: {
			en: 'As a Full-Stack Developer (Volunteer), built OMR Web App, a Telegram Mini App where customers scan a QR code to order food directly, with automatic account creation upon Telegram login.',
			ja: 'フルスタック開発（ボランティア）として、QRコードを読み取るだけでTelegramミニアプリから直接注文でき、Telegramログイン時に自動でアカウントが作成される「OMR Web App」を開発しました。'
		},
		techStack: [
			{ id: 'vue', name: 'Vue 3', iconKey: 'vue' },
			{ id: 'laravel', name: 'Laravel', iconKey: 'laravel' },
			{ id: 'mysql', name: 'MySQL', iconKey: 'mysql' },
			{ id: 'restapi', name: 'REST API', iconKey: 'restapi' }
		],
		responsibilities: {
			en: [
				'Drafted UIs in Figma and developed a responsive frontend accordingly.',
				'Built multi-tier authentication with Role-Based Access Control (RBAC) for varied customer permission levels.',
				'Developed a Telegram bot for real-time information updates.',
				'Implemented OTP verification for secure user onboarding and authentication.'
			],
			ja: [
				'FigmaでUIデザインを作成し、モバイル対応のレスポンシブなフロントエンドを実装。',
				'顧客の権限レベルに応じたロールベースアクセス制御（RBAC）付き多段階認証を構築。',
				'リアルタイムで最新情報を配信するTelegramボットを開発・連携。',
				'ユーザー認証の安全性を高めるワンタイムパスワード（OTP）検証機能を実装。'
			]
		}
	}
];
