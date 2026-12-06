const CACHE_NAME = 'daily-biblical-dig-v6-2026.12.06a';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './bda-seasonal-theme.js',
  './bda-logos-scholarly-bar.js',
  './data/dig-teachings.js',
  './data/verses-bsb.json',
  './manifest.json',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (key) {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  var url;
  try {
    url = new URL(event.request.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(function (res) {
        if (res && res.ok) {
          caches.open(CACHE_NAME).then(function (c) {
            c.put(event.request, res.clone());
          });
        }
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (m) {
          return m || caches.match(event.request).then(function (m2) {
            return m2 || caches.match(event.request, { ignoreSearch: true });
          });
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request).then(function (res) {
      if (res && res.ok) {
        caches.open(CACHE_NAME).then(function (c) {
          c.put(event.request, res.clone());
        });
      }
      return res;
    }).catch(function () {
      return caches.match(event.request).then(function (m) {
        return m || caches.match(event.request, { ignoreSearch: true });
      });
    })
  );
});
