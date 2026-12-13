const TOPBAR_COOKIE_NAME = 'voki_eye_toggle';
const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

export function readTopbarOpenCookie(): boolean {
	if (typeof document === 'undefined') return true;
	const match = document.cookie.split('; ').find((row) => row.startsWith(`${TOPBAR_COOKIE_NAME}=`));
	if (!match) return true;
	return match.split('=')[1] !== '0';
}

export function writeTopbarOpenCookie(open: boolean): void {
	if (typeof document === 'undefined') return;
	document.cookie = `${TOPBAR_COOKIE_NAME}=${open ? '1' : '0'}; path=/; max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax`;
}
