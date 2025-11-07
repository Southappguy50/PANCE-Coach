
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('pance-coach-v1').then((cache) => cache.addAll([
      './pance_coach_pwa.html',
      './manifest.webmanifest'
    ]))
  );
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
