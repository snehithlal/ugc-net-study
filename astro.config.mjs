import { defineConfig } from 'astro/config';

// Plain static output: every page becomes an HTML file, so no server is needed.
// BASE_PATH is "/ugc-net-study" on GitHub Pages (set by the workflow) and "/" on Cloudflare or locally.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
