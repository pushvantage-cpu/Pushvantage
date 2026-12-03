// Push Vantage High-Speed Edge Image & Font Cache Service Worker
const CACHE_NAME = 'pv-cache-v5';
const STATIC_ASSETS = [
  '/images/hero_workwear_production_1792390994823.webp',
  '/images/product_reflective_overalls_1792390996791.webp',
  '/images/shop_hoodies_sweatshirts_1792391772659.webp',
  '/images/shop_branded_mugs_drinkware_1792391771954.webp',
  '/assets/aistudio/08527e78-a2b5-423d-afc0-5f4b3cb2ae2c-Photoroom_e38fd887.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Let HTML navigations and SEO endpoints go straight to network so updates always appear immediately
  if (
    request.method !== 'GET' ||
    request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    url.pathname === '/robots.txt' ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/manifest.webmanifest'
  ) {
    return;
  }

  // Cache-first for images, uploaded brand assets, and CDN fonts
  if (
    url.pathname.startsWith('/images/') ||
    url.pathname.startsWith('/assets/aistudio/') ||
    url.origin.includes('fonts.gstatic.com') ||
    url.origin.includes('fonts.googleapis.com')
  ) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) return cachedResponse;

        return fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, responseToCache);
              });
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);
      })
    );
  }
});
