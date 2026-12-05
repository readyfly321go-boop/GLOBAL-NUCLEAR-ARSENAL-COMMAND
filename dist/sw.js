const CACHE_VERSION = 'nuclear-arsenal-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './textures/earth_albedo.jpg',
  './textures/earth_bump.jpg',
  './textures/earth_roughness.jpg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icbm-thumb.webp',
  './assets/slbm-thumb.webp',
  './assets/stealth_bomber-thumb.webp',
  './assets/supersonic_bomber-thumb.webp',
  './assets/alcm-thumb.webp',
  './assets/gravity_bomb-thumb.webp',
  './assets/mirv-thumb.webp',
  './assets/uuv-thumb.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
