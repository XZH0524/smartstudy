// Change the version when the offline shell changes.
const prefix = 'EachVeya-shell-' + self.registration.scope + '-';
const cacheName = prefix + '14';
const home = new URL('./', self.registration.scope).href;
const index = new URL('index.html', home).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const response = await fetch(new Request(index, {cache: 'reload'}));
    if (!response.ok) throw new Error('Cannot load app');
    const html = await response.clone().text();
    const assets = Array.from(html.matchAll(/(?:src|href)="([^"#]+\.(?:js|css|png|webmanifest)(?:\?[^"]*)?)"/g), m => new URL(m[1], home).href);
    const cache = await caches.open(cacheName);
    await cache.addAll([...new Set([...assets, new URL('eachveya-512.png?v=2.37', home).href])].map(url => new Request(url, {cache:'reload'})));
    await cache.put(index, response);
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && !url.search && (url.href === home || url.href === index)) {
    event.respondWith(fetch(request).catch(async () => (await caches.open(cacheName)).match(index)));
  } else if (request.mode !== 'navigate' && /\.(js|css|png|webmanifest)$/.test(url.pathname)) {
    event.respondWith((async () => (await (await caches.open(cacheName)).match(request)) || fetch(request))());
  }
});
