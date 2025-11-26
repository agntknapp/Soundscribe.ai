/**
 * Soundscribe AI Service Worker
 * Provides offline support and intelligent caching for hosted mode
 */

const CACHE_VERSION = 'soundscribe-v1';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const DYNAMIC_CACHE = `${CACHE_VERSION}-dynamic`;

// Assets to cache on install (essential for offline)
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
];

/**
 * Install Event - Cache essential assets
 */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {
        // Graceful failure: offline support not critical on install
        console.log('Some assets could not be cached on install');
      });
    })
  );
  self.skipWaiting();
});

/**
 * Activate Event - Clean up old cache versions
 */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name.startsWith('soundscribe-') && name !== STATIC_CACHE && name !== DYNAMIC_CACHE)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

/**
 * Fetch Event - Intelligent caching strategy
 *
 * Strategy:
 * - Network first for API calls and dynamic content
 * - Cache first for static assets (CSS, JS, images)
 * - Fallback to offline page if network fails
 */
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip cross-origin requests
  if (url.origin !== location.origin) {
    return;
  }

  // Skip POST/PUT/DELETE requests
  if (request.method !== 'GET') {
    return;
  }

  // API calls - network first, fallback to cache
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            // Clone and cache successful responses
            const cache = caches.open(DYNAMIC_CACHE);
            cache.then((c) => c.put(request, response.clone()));
          }
          return response;
        })
        .catch(() => {
          // Fall back to cached response
          return caches.match(request).then((cached) => {
            return cached || new Response('Offline - API unavailable', { status: 503 });
          });
        })
    );
    return;
  }

  // Static assets (CSS, JS, images) - cache first
  if (
    request.url.includes('.css') ||
    request.url.includes('.js') ||
    request.url.includes('/image') ||
    request.url.includes('.png') ||
    request.url.includes('.jpg') ||
    request.url.includes('.svg') ||
    request.url.includes('.woff')
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          return cached;
        }

        return fetch(request)
          .then((response) => {
            if (response.ok) {
              caches.open(DYNAMIC_CACHE).then((cache) => {
                cache.put(request, response.clone());
              });
            }
            return response;
          })
          .catch(() => {
            return new Response('Asset unavailable', { status: 404 });
          });
      })
    );
    return;
  }

  // Default - network first for HTML pages
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, response.clone());
          });
        }
        return response;
      })
      .catch(() => {
        return caches.match(request).then((cached) => {
          return cached || new Response('Offline - Page unavailable', { status: 503 });
        });
      })
  );
});
