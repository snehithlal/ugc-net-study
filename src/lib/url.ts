// Links inside the site. The site can live in a sub-folder (GitHub Pages) or at the top (Cloudflare).
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const url = (path = '') => base + path;
