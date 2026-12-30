/* Service worker : l'application fonctionne 100 % hors ligne.
   À l'installation, tous les fichiers de l'application sont mis en cache. Ensuite : cache d'abord (démarrage instantané,
   même sans réseau ou avec un réseau très lent), et mise à jour silencieuse en arrière-plan quand une connexion existe. */
const CACHE = 'potager-web-v3';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'version.json'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    let urls = BASE.slice();
    try {
      const html = await (await fetch('index.html', { cache: 'reload' })).text();
      for (const m of html.matchAll(/(?:src|href)="([^"#:]+\.(?:js|css|png|svg|webmanifest|json))"/g)) urls.push(m[1]);
    } catch (err) { /* hors ligne à l'installation : on retentera à la prochaine visite */ }
    await Promise.all([...new Set(urls)].map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
  })());
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(new Request(r, { cache: 'no-cache' })).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; });
    if (hit) { net.catch(() => {}); return hit; }
    try { return await net; } catch (err) { return (await c.match('index.html')) || (await c.match('./')) || Response.error(); }
  })());
});
