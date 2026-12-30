// After a build: write the service worker, so the site opens without internet after the first visit.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const dist = 'dist', files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else files.push(p); } })(dist);
const want = files.filter((f) => !/sw\.js$|404\.html$|\.(woff|ttf)$/.test(f)).map((f) => path.relative(dist, f).split(path.sep).join('/').replace(/index\.html$/, ''));
const hash = crypto.createHash('sha1'); for (const f of files.sort()) if (!f.endsWith('sw.js')) hash.update(fs.readFileSync(f)); const v = hash.digest('hex').slice(0, 10);
fs.writeFileSync(path.join(dist, 'sw.js'), `const C = 'esg-${v}', FILES = ${JSON.stringify(want)};
const scope = self.registration.scope;
self.addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(new URL(f, scope), { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('esg-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || !e.request.url.startsWith(scope)) return;
  const saved = () => caches.open(C).then((c) => c.match(e.request, { ignoreSearch: true }));
  // Pages: newest first, saved copy when offline. Hashed files: saved copy first.
  if (e.request.mode === 'navigate' || u.pathname.endsWith('.json')) e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => saved().then((r) => r || Response.error())));
  else e.respondWith(saved().then((r) => r || fetch(e.request))); });
`);
const size = want.reduce((n, f) => n + fs.statSync(path.join(dist, f.endsWith('/') || f === '' ? f + 'index.html' : f)).size, 0);
console.log(`Offline copy: ${want.length} files, ${(size / 1e6).toFixed(1)} MB.`);
