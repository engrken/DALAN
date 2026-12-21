const CACHE = "roxasgo-offline-v2";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add("/offline.html")));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("dalan-offline-") || key.startsWith("roxasgo-offline-"))
      .filter(key => key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || event.request.mode !== "navigate") return;
  const path = new URL(event.request.url).pathname;
  if (path.startsWith("/admin") || path.startsWith("/share") || path.startsWith("/api")) return;
  event.respondWith(fetch(event.request).catch(() => caches.match("/offline.html")));
});
