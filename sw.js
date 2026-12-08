// OLASI ana ekran kısayolu: yalnız kısayol sayfasını önbelleğe alır (program verisi burada tutulmaz).
const AD = 'olasi-kisayol-v1';
self.addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
