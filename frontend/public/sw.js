// Project Eagle Service Worker — v2.0 (Aggressive Caching + Audio Precache)
const CACHE_NAME = 'eagle-v4';
const AUDIO_CACHE = 'eagle-audio-v3';
const STATIC_ASSETS = [
  '/',
  '/app',
  '/index.html',
  '/manifest.json',
  '/logo192.png',
  '/logo512.png',
  '/favicon.ico',
];

// Install — cache static shell
self.addEventListener('install', (event) => {
  console.log('[SW] Installing v2...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate — clean old caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activating v2...');
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME && key !== AUDIO_CACHE).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Listen for messages from the app (e.g., audio prefetch requests)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PREFETCH_AUDIO') {
    const urls = event.data.urls || [];
    console.log(`[SW] Prefetching ${urls.length} audio files...`);
    event.waitUntil(
      caches.open(AUDIO_CACHE).then(async (cache) => {
        for (const url of urls) {
          try {
            const cached = await cache.match(url);
            if (!cached) {
              await cache.add(url);
              console.log(`[SW] Cached: ${url}`);
            }
          } catch (e) {
            console.warn(`[SW] Failed to cache: ${url}`, e);
          }
        }
        // Notify the client that prefetch is complete
        const clients = await self.clients.matchAll();
        clients.forEach(client => client.postMessage({ type: 'PREFETCH_COMPLETE', count: urls.length }));
      })
    );
  }
});

// Fetch — Network first, fallback to cache (SPA strategy)
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Skip non-GET and cross-origin requests
  if (request.method !== 'GET') return;
  if (!request.url.startsWith(self.location.origin)) return;
  
  // Skip API calls, Firebase, analytics, ads
  const skipPatterns = [
    'firestore.googleapis.com',
    'firebase',
    'googleapis.com',
    'googlesyndication',
    'ezoic',
    'gatekeeper',
    'analytics',
    'chrome-extension',
  ];
  if (skipPatterns.some(p => request.url.includes(p))) return;

  // Audio files: Bypassed in SW to allow native browser Range (206) requests to work perfectly
  if (request.url.includes('/assets/audio/')) {
    return; // Let the browser handle audio requests natively
  }

  // JS/CSS chunks: Cache-first for hashed bundles (they're immutable)
  if (request.url.includes('/static/js/') || request.url.includes('/static/css/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      }).catch(() => caches.match(request))
    );
    return;
  }

  // Everything else: Network first, cache fallback
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && (STATIC_ASSETS.some(a => request.url.endsWith(a)))) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // Offline fallback
        return caches.match(request).then((cached) => {
          if (cached) return cached;
          // For navigation requests, return the cached index.html (SPA)
          if (request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        });
      })
  );
});
