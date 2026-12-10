const CACHE = 'cestina-static-v18';
const ASSETS = ['./', './index.html', './favicon.svg?v=2', './style.css', './app.js', './sources.json', './grammar.json', './vocabulary.json', './unit1.json', './unit3.json', './unit4.json', './unit5.json', './unit6.json', './unit7.json', './unit8.json', './unit9.json', './unit10.json', './unit11.json', './unit12.json', './unit13.json', './unit14.json', './unit15.json', './unit16.json', './unit17.json', './unit18.json', './unit19.json', './unit20.json', './unit21.json', './unit22.json', './unit23.json', './unit24.json', './unit25.json', './unit26.json', './unit27.json', './unit28.json', './unit29.json', './unit30.json', './unit31.json', './unit32.json', './unit33.json', './unit34.json', './unit35.json', './unit36.json', './manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('cestina-static-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
    return response;
  }).catch(() => caches.match(event.request).then(response => response || (event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
