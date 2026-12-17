/* Service Worker: macht die App installierbar und startfähig ohne Netz.
   App-Dateien und Bibliotheken: erst Netz, bei Ausfall die gespeicherte Kopie.
   Kursdaten (Binance, Coinbase) laufen nie über diesen Speicher. */
const CACHE = 'ew-v3';
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), own = u.origin === self.location.origin;
  if (!own && !LIB_HOSTS.includes(u.hostname)) return;
  e.respondWith(fetch(e.request, own ? { cache: 'no-cache' } : undefined).then(r => {
    if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: own })));
});
