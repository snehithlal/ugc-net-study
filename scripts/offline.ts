// Runs after the build and writes dist/sw.js, so that the site opens without internet after the first visit.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const files = fs
  .readdirSync(DIST, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name !== 'sw.js')
  .map((entry) => path.join(entry.parentPath, entry.name))
  .sort();

/** The name of the saved copy changes only when a file changes. */
const hash = crypto.createHash('sha1');
for (const file of files) hash.update(fs.readFileSync(file));
const version = hash.digest('hex').slice(0, 10);

const addressOf = (file: string) =>
  path
    .relative(DIST, file)
    .split(path.sep)
    .join('/')
    .replace(/index\.html$/, '');
const saved = files.filter((file) => !/404\.html$|\.(woff|ttf)$/.test(file)); // browsers use the woff2 fonts

const worker = `// Written by scripts/offline.ts
const CACHE = 'esg-${version}';
const FILES = ${JSON.stringify(saved.map(addressOf))};
const scope = self.registration.scope;

async function saveAll() {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((file) => new Request(new URL(file, scope), { cache: 'reload' })));
  await self.skipWaiting();
}
async function removeOldCopies() {
  const names = await caches.keys();
  const old = names.filter((name) => name.startsWith('esg-') && name !== CACHE);
  await Promise.all(old.map((name) => caches.delete(name)));
  await self.clients.claim();
}
async function savedCopy(request) {
  const cache = await caches.open(CACHE);
  return cache.match(request, { ignoreSearch: true });
}
/** Pages and data: the newest first, the saved copy without internet. */
async function newestFirst(request) {
  try {
    return await fetch(request, { cache: 'no-cache' });
  } catch {
    return (await savedCopy(request)) || Response.error();
  }
}
/** Styles, scripts and fonts have a new name after every change, so the saved copy is always right. */
async function savedFirst(request) {
  return (await savedCopy(request)) || fetch(request);
}

self.addEventListener('install', (event) => event.waitUntil(saveAll()));
self.addEventListener('activate', (event) => event.waitUntil(removeOldCopies()));
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const isPageOrData = request.mode === 'navigate' || new URL(request.url).pathname.endsWith('.json');
  event.respondWith(isPageOrData ? newestFirst(request) : savedFirst(request));
});
`;
fs.writeFileSync(path.join(DIST, 'sw.js'), worker);

const size = saved.reduce((total, file) => total + fs.statSync(file).size, 0);
console.log(`Offline copy: ${saved.length} files, ${(size / 1e6).toFixed(1)} MB.`);
