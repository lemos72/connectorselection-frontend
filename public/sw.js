// Connector Selection service worker.
// Pages: network first (always fresh when online), cached copy only if offline/slow.
// /_next/static/ files are hashed, so they are cache-first.
// Cross-origin requests (analytics, Strapi API, fonts) and non-GET are never touched.
const VERSION = 'cs-v1';
const PAGES = VERSION + '-pages';
const STATIC = VERSION + '-static';
const OFFLINE_URL = '/offline.html';
const NETWORK_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PAGES).then((cache) => cache.add(OFFLINE_URL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

function networkFirst(request) {
  return new Promise((resolve) => {
    let settled = false;
    const fallback = () =>
      caches.match(request).then((hit) => hit || caches.match(OFFLINE_URL));
    const timer = setTimeout(() => {
      fallback().then((res) => {
        if (!settled && res) { settled = true; resolve(res); }
      });
    }, NETWORK_TIMEOUT_MS);
    fetch(request)
      .then((res) => {
        clearTimeout(timer);
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(PAGES).then((c) => c.put(request, copy));
        }
        if (!settled) { settled = true; resolve(res); }
      })
      .catch(() => {
        clearTimeout(timer);
        if (!settled) fallback().then((r) => { settled = true; resolve(r); });
      });
  });
}

function cacheFirst(request) {
  return caches.match(request).then(
    (hit) =>
      hit ||
      fetch(request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(STATIC).then((c) => c.put(request, copy));
        }
        return res;
      })
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return;

  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
  } else if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(cacheFirst(req));
  }
});
