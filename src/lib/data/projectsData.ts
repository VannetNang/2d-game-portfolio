import type { BilingualText } from './aboutData';

export interface ProjectSkillItem {
	id: string;
	name: string;
	iconKey: string;
}

export interface ProjectItem {
	id: string;
	title: BilingualText;
	summary: BilingualText;
	techStack: ReadonlyArray<ProjectSkillItem>;
	highlights: {
		en: ReadonlyArray<string>;
		ja: ReadonlyArray<string>;
	};
	previewImage?: string;
	liveUrl?: string;
	youtubeUrl?: string;
	repoUrl?: string;
}

export const PROJECTS_CHROME = {
	en: {
		techHeading: 'Tech Stack',
		builtHeading: 'What I Built',
		liveDemo: 'Live Demo',
		videoDemo: 'Video Demo',
		sourceCode: 'Source Code',
		comingSoon: 'Links Soon',
		previewLabel: 'First Page Preview',
		previewPending: 'Preview Coming Soon'
	},
	ja: {
		techHeading: '技術スタック',
		builtHeading: '主な実装内容',
		liveDemo: 'ライブデモ',
		videoDemo: 'デモ動画',
		sourceCode: 'ソースコード',
		comingSoon: '準備中',
		previewLabel: 'トップ画面プレビュー',
		previewPending: 'プレビュー準備中'
	}
} as const;

export const PROJECTS_NARRATOR_LINES = {
	en: [
		'Welcome to the Workshop! First up: an Online Shopping System with separate customer and admin domains.',
		'Next on the workbench: a single-domain POS System built for fast retail checkout and inventory tracking.',
		'Behold the Course Management System—engineered with Express, TypeScript, PostgreSQL, Redis, and Bakong KHQR.',
		'Step into culture with the Khmer Festival Digital Archive, built for browsing Cambodian festivals and stories.',
		'Finally, enter the 3D Developer Portfolio—an interactive WebGL room built for spatial exploration.',
		'Here is the complete Project Registry—all five personal builds with tech stacks, demos, and source links.'
	],
	ja: [
		'工房へ ようこそ！最初は 顧客用と 管理者用の ドメインを 分離した オンラインショップシステムです。',
		'次は 単一ドメインで 管理者と スタッフの ログインを 備えた POSシステムです。',
		'こちらは コース管理システムです。Express、TypeScript、PostgreSQL、Redis、Bakong KHQRを 統合しています。',
		'カンボジアの 伝統的な 祭りを 検索・閲覧できる クメール祭りデジタルアーカイブです。',
		'最後は 3D開発者ポートフォリオです。カメラ操作で 探索できる 立体ルームを 構築しました。',
		'全5作品の プロジェクト一覧です。技術スタック、デモ、ソースコードを確認できます。'
	]
} as const;

export const PROJECTS_PAGE_TITLES = {
	en: [
		'ONLINE SHOPPING SYSTEM',
		'POS SYSTEM',
		'COURSE MANAGEMENT SYSTEM',
		'KHMER FESTIVAL ARCHIVE',
		'3D DEVELOPER PORTFOLIO',
		'PROJECTS SUMMARY'
	],
	ja: [
		'オンラインショップシステム',
		'POSシステム',
		'コース管理システム',
		'クメール祭りアーカイブ',
		'3D開発者ポートフォリオ',
		'プロジェクトまとめ'
	]
} as const;

export const PERSONAL_PROJECTS: ReadonlyArray<ProjectItem> = [
	{
		id: '3d-portfolio',
		title: {
			en: '3D Developer Portfolio',
			ja: '3D開発者ポートフォリオ'
		},
		summary: {
			en: 'An interactive 3D web room where visitors explore my work through camera navigation.',
			ja: 'カメラ操作で空間を移動しながら作品を探索できるインタラクティブ3Dポートフォリオです。'
		},
		techStack: [
			{ id: 'react', name: 'React', iconKey: 'react' },
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript' }
		],
		highlights: {
			en: [
				'Built an interactive 3D room scene with Three.js to showcase my work',
				'Added smooth camera controls and clickable 3D objects',
				'Optimized 3D models and lighting for smooth browser performance'
			],
			ja: [
				'Three.jsを用いて作品を展示するインタラクティブ3Dルームを構築',
				'滑らかなカメラ操作とクリック可能な3Dオブジェクトを実装',
				'ブラウザで快適に動作するよう3Dモデルとライティングを最適化'
			]
		},
		previewImage: '/thumbnails/3d-portfolio.webp',
		liveUrl: 'https://3d-portfolio-beige-theta.vercel.app/',
		repoUrl: 'https://github.com/VannetNang/3d-portfolio.git'
	},
	{
		id: 'pos-system',
		title: {
			en: 'POS Mini Mart',
			ja: 'POSミニマート'
		},
		summary: {
			en: 'A single-domain retail checkout and inventory system built for fast counter operations.',
			ja: '単一ドメインで店舗レジ会計と在庫管理を素早く行えるPOSシステムです。'
		},
		techStack: [
			{ id: 'laravel', name: 'Laravel', iconKey: 'laravel' },
			{ id: 'nextjs', name: 'Next.js', iconKey: 'nextjs' },
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript' },
			{ id: 'mysql', name: 'MySQL', iconKey: 'mysql' }
		],
		highlights: {
			en: [
				'Hosted both admin and staff portals on a single domain',
				'Set up a static admin account and normal staff login accounts',
				'Integrated Bakong KHQR payment method',
				'Built sales tracking, stock updates, and receipt records'
			],
			ja: [
				'単一ドメイン上に管理者とスタッフのログイン画面を統合',
				'固定の管理者アカウントと一般スタッフアカウントを設定',
				'Bakong KHQR決済を連携し即時QR決済に対応',
				'売上集計・在庫自動更新・レシート履歴機能を構築'
			]
		},
		previewImage: '/thumbnails/pos-mini-mart.webp',
		liveUrl: 'https://pos-system-one-umber.vercel.app/',
		repoUrl: 'https://github.com/VannetNang/pos-mini-mart-system.git'
	},
	{
		id: 'online-shopping',
		title: {
			en: 'Online Shopping System',
			ja: 'オンラインショップシステム'
		},
		summary: {
			en: 'An e-commerce platform with separate storefront and admin management domains.',
			ja: '顧客向けストアと管理者ダッシュボードを別ドメインで構築したECプラットフォームです。'
		},
		techStack: [
			{ id: 'react', name: 'React', iconKey: 'react' },
			{ id: 'express', name: 'Express.js', iconKey: 'express' },
			{ id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb' }
		],
		highlights: {
			en: [
				'Built an admin dashboard to track store products and orders',
				'Connected Stripe to process online payments',
				'Separated customer and admin login accounts',
				'Built RESTful APIs'
			],
			ja: [
				'商品と注文を管理する管理者ダッシュボードを構築',
				'Stripe決済を連携しオンライン決済を実装',
				'顧客アカウントと管理者アカウントのログインを分離',
				'RESTful APIを設計・実装'
			]
		},
		previewImage: '/thumbnails/online-shopping.webp',
		liveUrl: 'https://online-shopping-eta-nine.vercel.app/',
		repoUrl: 'https://github.com/VannetNang/online-shopping.git'
	},
	{
		id: 'course-management',
		title: {
			en: 'Course Management System (CMS)',
			ja: 'コース管理システム（CMS）'
		},
		summary: {
			en: 'A platform for managing online courses, video lessons, and student enrollments.',
			ja: 'オンライン講座・動画レッスン・受講登録を管理するプラットフォームです。'
		},
		techStack: [
			{ id: 'express', name: 'Express.js', iconKey: 'express' },
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript' },
			{ id: 'postgresql', name: 'PostgreSQL', iconKey: 'postgresql' }
		],
		highlights: {
			en: [
				'Built a RESTful Express API with TypeScript',
				'Used JWT auth and Zod validation',
				'Implemented Redis caching',
				'Integrated Bakong KHQR payment method',
				'Used R2 and Cloudinary storage'
			],
			ja: [
				'TypeScriptとExpressでRESTful APIを構築',
				'JWT認証とZodバリデーションを実装',
				'Redisキャッシュを導入し応答速度を向上',
				'Bakong KHQR決済を統合',
				'R2とCloudinaryで動画・ファイルストレージを連携'
			]
		},
		previewImage: '/thumbnails/course-management.webp',
		youtubeUrl: 'https://youtu.be/6AT3ktaC1zk?si=_CgBXt1z21jYOkpM',
		repoUrl: 'https://github.com/VannetNang/course-management-system.git'
	},
	{
		id: 'khmer-festival-archive',
		title: {
			en: 'Khmer Festival Digital Archive',
			ja: 'クメール祭りデジタルアーカイブ'
		},
		summary: {
			en: 'An interactive cultural web archive showcasing traditional Cambodian festivals and heritage.',
			ja: 'カンボジアの伝統的な祭りと文化遺産を紹介するインタラクティブWebアーカイブです。'
		},
		techStack: [
			{ id: 'nextjs', name: 'Next.js', iconKey: 'nextjs' },
			{ id: 'typescript', name: 'TypeScript', iconKey: 'typescript' },
			{ id: 'supabase', name: 'Supabase', iconKey: 'supabase' }
		],
		highlights: {
			en: [
				'Built search and category filters for Khmer and English festival posts',
				'Added user post submissions and reviewer approval with Supabase RLS',
				'Organized festival stories, dates, and photo galleries'
			],
			ja: [
				'クメール語と英語の祭り記事を検索・カテゴリー絞り込みできる機能を作成',
				'Supabase RLSでユーザー投稿とレビュアー承認機能を実装',
				'祭りのストーリー・日程・写真ギャラリーを分かりやすく整理'
			]
		},
		previewImage: '/thumbnails/khmer-festival.webp',
		liveUrl: 'https://khmer-festival-beta.vercel.app/',
		repoUrl: 'https://github.com/VannetNang/khmer-festival.git'
	}
];
