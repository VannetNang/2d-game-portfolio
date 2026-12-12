import type { Handle } from '@sveltejs/kit/hooks';
import type { Lang } from '#lib/stores/i18n.svelte.ts';

export const handle: Handle = async ({ event, resolve }) => {
	const cookieLang = event.cookies.get('voki_lang');
	const lang: Lang = cookieLang === 'ja' ? 'ja' : 'en';
	event.locals.lang = lang;
	event.locals.soundEnabled = event.cookies.get('voki_sfx') === 'true';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="en">', `<html lang="${lang}">`)
	});
};
