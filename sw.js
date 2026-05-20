const CACHE_NAME = 'coksu-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/style.css',
  '/main.js',
  '/assets/images/coksu-about.avif',
  '/assets/images/gallery-1.avif',
  '/assets/images/gallery-2.avif',
  '/assets/images/gallery-3.avif',
  '/assets/images/gallery-4.avif'
];

// Install event – cache aset penting
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache).catch(err => {
        console.warn('Gagal cache:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate – hapus cache lama
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(key => {
        if (key !== CACHE_NAME) return caches.delete(key);
      })
    )).then(() => self.clients.claim())
  );
});

// Fetch – strategi cache first, fallback ke network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, responseClone);
          });
        }
        return networkResponse;
      });
    }).catch(() => {
      // Offline fallback (opsional)
      return new Response('Offline – COKSU siap menyala', { status: 200 });
    })
  );
});