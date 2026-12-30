/* Service Worker GOI - strategi cache untuk situs liturgi.
   HTML/JS/CSS/PDF: cache-first, diperbarui saat pengguna online.
   API Orthodox Atlas: network-first, fallback ke cache.
   data/tr/*.json: cache-first, versi otomatis (di-refresh saat workflow commit).
   Ayat Alkitab (bolls.life): cache-first 30 hari. */
const CACHE = 'goi-v1';
const ALKITAB_CACHE = 'goi-alkitab-v1';
const TR_CACHE = 'goi-tr-v1';
const OA_CACHE = 'goi-oa-v1';

const PRECACHE = [
  '/GOI/',
  '/GOI/index.html',
  '/GOI/liturgi.html',
  '/GOI/kalender.html',
  '/GOI/perayaan.html',
  '/GOI/pustaka.html',
  '/GOI/santo.html',
  '/GOI/tentang.html',
  '/GOI/assets/style.css',
  '/GOI/assets/app.js',
  '/GOI/assets/tr.js',
  '/GOI/assets/ayat.js',
  '/GOI/assets/tema.js',
  '/GOI/assets/pwa.js',
  '/GOI/assets/logo-goi.jpg',
  '/GOI/data/kidung-id.js',
  '/GOI/data/terjemahan-id.js',
  '/GOI/data/alkitab-id.js',
  '/GOI/data/teks-krisostomos.js',
  '/GOI/data/teks-basilius.js',
  '/GOI/data/teks-tipika.js',
  '/GOI/data/teks-paraklisis.js',
  '/GOI/data/teks-akathist.js',
  '/GOI/data/teks-akathist-2.js',
  '/GOI/data/teks-natal.js',
  '/GOI/data/teks-natal-2.js',
  '/GOI/data/teks-id.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(PRECACHE).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE && k !== ALKITAB_CACHE && k !== TR_CACHE && k !== OA_CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function fromCache(req) { return caches.match(req); }
async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.status === 200) cache.put(req, fresh.clone());
    return fresh;
  } catch (e) {
    const hit = await cache.match(req);
    return hit || new Response('Offline', { status: 503, statusText: 'Offline' });
  }
}
async function cacheFirst(req, cacheName, maxAgeMs) {
  const hit = await caches.match(req);
  if (hit) {
    if (maxAgeMs) {
      const cachedAt = Number(hit.headers.get('x-cached-at') || 0);
      if (Date.now() - cachedAt < maxAgeMs) return hit;
    } else return hit;
  }
  try {
    const fresh = await fetch(req);
    if (fresh && fresh.status === 200) {
      const cache = await caches.open(cacheName);
      const copy = fresh.clone();
      const headers = new Headers(copy.headers);
      headers.set('x-cached-at', String(Date.now()));
      const body = await copy.arrayBuffer();
      cache.put(req, new Response(body, { status: copy.status, statusText: copy.statusText, headers }));
      return fresh;
    }
    return fresh;
  } catch (e) { return hit || new Response('Offline', { status: 503, statusText: 'Offline' }); }
}

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET') return;

  if (url.origin === location.origin) {
    if (url.pathname.startsWith('/GOI/data/tr/')) {
      event.respondWith(cacheFirst(req, TR_CACHE)); return;
    }
    if (url.pathname.endsWith('.pdf') || url.pathname.endsWith('.jpg') || url.pathname.endsWith('.png')) {
      event.respondWith(cacheFirst(req, CACHE)); return;
    }
    event.respondWith((async () => {
      const cached = await fromCache(req);
      const fresh = fetch(req).then(r => {
        if (r && r.status === 200) caches.open(CACHE).then(c => c.put(req, r.clone()));
        return r;
      }).catch(() => cached);
      return cached || fresh;
    })());
    return;
  }

  if (url.host === 'bolls.life' || url.host === 'bible.helloao.org') {
    event.respondWith(cacheFirst(req, ALKITAB_CACHE, 30 * 864e5)); return;
  }
  if (url.host === 'api.orthodoxatlas.org') {
    event.respondWith(networkFirst(req, OA_CACHE)); return;
  }
  if (url.host === 'images.orthodoxatlas.org') {
    event.respondWith(cacheFirst(req, CACHE)); return;
  }
});
