// Prefix a site-absolute path ("/articles") with the configured `base`, so links work
// when the site is served from a subpath such as GitHub Pages project sites.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export function url(path: string): string {
	return base + (path.startsWith('/') ? path : '/' + path);
}

// Inverse of url(): strip the base from a pathname ("/personal-website/articles" -> "/articles").
export function stripBase(pathname: string): string {
	const rest = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
	return rest === '' ? '/' : rest;
}
