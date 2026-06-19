const CACHE_NAME = 'smart-kundalik-v1';
const urlsToCache = [
  '/smart-kundalik/',
  '/smart-kundalik/index.html',
  '/smart-kundalik/site.html',
  '/smart-kundalik/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
