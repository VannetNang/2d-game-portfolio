export type WorldId = 'HOME' | 'ABOUT' | 'PROJECTS' | 'EXPERIENCES' | 'CONTACT';
export type WorldRoute = '/' | '/about' | '/projects' | '/experiences' | '/contact';
export type WorldDescKey =
	| 'worldDescHome'
	| 'worldDescAbout'
	| 'worldDescProjects'
	| 'worldDescExperiences'
	| 'worldDescContact';

export interface WorldEntry {
	id: WorldId;
	label: WorldId;
	route: WorldRoute;
	descKey: WorldDescKey;
}

export const AVAILABLE_WORLDS: ReadonlyArray<WorldEntry> = [
	{ id: 'HOME', label: 'HOME', route: '/', descKey: 'worldDescHome' },
	{ id: 'ABOUT', label: 'ABOUT', route: '/about', descKey: 'worldDescAbout' },
	{ id: 'PROJECTS', label: 'PROJECTS', route: '/projects', descKey: 'worldDescProjects' },
	{ id: 'EXPERIENCES', label: 'EXPERIENCES', route: '/experiences', descKey: 'worldDescExperiences' },
	{ id: 'CONTACT', label: 'CONTACT', route: '/contact', descKey: 'worldDescContact' }
];

function levenshteinDistance(a: string, b: string): number {
	const m = a.length;
	const n = b.length;

	if (m === 0) return n;
	if (n === 0) return m;

	let prev = Array.from({ length: n + 1 }, (_, j) => j);
	let curr = new Array<number>(n + 1);

	for (let i = 1; i <= m; i++) {
		curr[0] = i;
		for (let j = 1; j <= n; j++) {
			const cost = a[i - 1] === b[j - 1] ? 0 : 1;
			curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
		}
		[prev, curr] = [curr, prev];
	}

	return prev[n];
}

/**
 * Resolves a user-entered world name against AVAILABLE_WORLDS using exact match
 * and typo-tolerant Levenshtein similarity. Returns null for empty or unrelated input.
 */
export function resolveWorldInput(rawInput: string): WorldEntry | null {
	const query = rawInput.trim().toUpperCase();
	if (query.length === 0) return null;

	for (const world of AVAILABLE_WORLDS) {
		if (query === world.label) {
			return world;
		}
	}

	let bestMatch: WorldEntry | null = null;
	let bestSimilarity = 0;

	for (const world of AVAILABLE_WORLDS) {
		const dist = levenshteinDistance(query, world.label);
		const maxLen = Math.max(query.length, world.label.length);
		const similarity = 1 - dist / maxLen;

		const isMatch =
			similarity >= 0.85 || (world.label.length >= 8 && dist <= 2 && similarity >= 0.8);

		if (isMatch && similarity > bestSimilarity) {
			bestSimilarity = similarity;
			bestMatch = world;
		}
	}

	return bestMatch;
}
