import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals, cookies }) => {
	const raw = cookies.get('voki_eye_toggle');
	const topbarOpen = raw === undefined ? true : raw !== '0';

	return {
		lang: locals.lang,
		soundEnabled: locals.soundEnabled,
		topbarOpen
	};
};
