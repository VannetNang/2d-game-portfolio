import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

// Pass a target folder via CLI (e.g. `node scripts/convert-to-webp.mjs public`)
// Defaults to "static" if no argument is provided
const TARGET_DIR = path.resolve(process.argv[2] || 'static');
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png']);
const SKIP_DIRS = new Set(['node_modules', '.git', '.svelte-kit', '.next', 'dist', 'build']);

// Files whose path includes any of these keywords stay lossless
const LOSSLESS_KEYWORDS = ['sprite', 'pixel', 'icon', 'logo'];
const SKIP_KEYWORDS = ['favicon', 'og-image']; // Skip files that should stay .png/.ico

const QUALITY = 82;

/**
 * @param {string} dir
 * @returns {Promise<string[]>}
 */
async function walk(dir) {
	const entries = await fs.readdir(dir, { withFileTypes: true });
	/** @type {string[]} */
	const files = [];

	for (const entry of entries) {
		if (SKIP_DIRS.has(entry.name)) continue;
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...(await walk(fullPath)));
		} else {
			files.push(fullPath);
		}
	}

	return files;
}

function formatKB(bytes) {
	return `${(bytes / 1024).toFixed(1)} KB`;
}

async function run() {
	let files;
	try {
		files = await walk(TARGET_DIR);
	} catch {
		console.error(`Directory not found: ${TARGET_DIR}`);
		process.exit(1);
	}

	const targets = files.filter((file) => {
		const ext = path.extname(file).toLowerCase();
		const lowerRel = path.relative(TARGET_DIR, file).toLowerCase();
		return EXTENSIONS.has(ext) && !SKIP_KEYWORDS.some((kw) => lowerRel.includes(kw));
	});

	if (targets.length === 0) {
		console.log(`No .jpg, .jpeg, or .png files found in ${TARGET_DIR}.`);
		return;
	}

	let totalBefore = 0;
	let totalAfter = 0;

	for (const file of targets) {
		const ext = path.extname(file);
		const outPath = file.slice(0, -ext.length) + '.webp';
		const lowerRel = path.relative(TARGET_DIR, file).toLowerCase();
		const isLossless = LOSSLESS_KEYWORDS.some((kw) => lowerRel.includes(kw));

		const beforeStat = await fs.stat(file);
		await sharp(file)
			.webp(isLossless ? { lossless: true } : { quality: QUALITY, effort: 5 })
			.toFile(outPath);
		const afterStat = await fs.stat(outPath);

		totalBefore += beforeStat.size;
		totalAfter += afterStat.size;

		const saved = (((beforeStat.size - afterStat.size) / beforeStat.size) * 100).toFixed(1);
		console.log(
			`${isLossless ? '[lossless]' : '[lossy]   '} ${path.relative(process.cwd(), outPath)}: ${formatKB(beforeStat.size)} -> ${formatKB(afterStat.size)} (${saved}% saved)`
		);
	}

	const totalSaved = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1);
	console.log(
		`\nDone! ${targets.length} files converted: ${formatKB(totalBefore)} -> ${formatKB(totalAfter)} (${totalSaved}% total saved).`
	);
}

run().catch((err) => {
	console.error(err);
	process.exit(1);
});
