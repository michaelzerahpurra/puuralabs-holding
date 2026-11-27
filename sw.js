// Nov 27, 2026: kill switch. An older build of the store registered a
// Workbox service worker at /sw.js, and returning visitors' browsers kept
// serving its saved pages (including the takedown holding page) instead of
// the live site. This replacement clears those saved pages, removes itself,
// and reloads any open tabs so they load the real site from the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
