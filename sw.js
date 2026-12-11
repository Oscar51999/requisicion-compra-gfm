// Service worker mínimo: permite instalar la app. No guarda nada en caché (siempre usa la red).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
