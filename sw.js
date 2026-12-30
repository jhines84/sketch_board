// Offline support. Raise the version number below whenever a picture in thumbs/ changes.
// The page is fetched fresh when online and served from the cache when not.
const CACHE = 'sketch-board-v4', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const THUMBS = 'apple balloon bedroom books box butterfly car castle cat caterpillar clock dino eye face feelings figure fish forms glass hand house icecream key ladybug lake lamp leaf mug mug-light nose-mouth pear pencil phase1 phase2 phase3 phase4 phase5 phase6 phase7 phase8 phase9 portrait pumpkin puppy road robin rocket sea sneaker sphere street sun turtle values warmup'.split(' ').map(n => `thumbs/${n}.webp`);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FILES), ...THUMBS.map(t => c.add(t).catch(() => {}))])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sketch-board-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // pictures never change within a version, so use the saved copy straight away
  if (e.request.url.includes('/thumbs/')) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); return; }
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
