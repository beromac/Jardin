/* Service worker : l'application fonctionne hors ligne. Stratégie « réseau d'abord » : on charge toujours la dernière version
   si on est en ligne (mise à jour automatique), sinon la copie en cache. */
const CACHE = 'potager-web-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(new Request(r, { cache: 'no-cache' })).then(res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(ch => ch.put(r, c)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
