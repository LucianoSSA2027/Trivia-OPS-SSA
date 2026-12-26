// IMPORTANTE: subir este número cada vez que se publique un cambio importante
// de index.html/JS, para que los teléfonos que ya instalaron la app como PWA
// no se queden pegados mostrando una versión vieja en caché.
const CACHE_NAME = 'ops-trivia-v2';
const ASSETS = [
  './',
  './index.html',
  './data.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
// Para estos tipos de archivo priorizamos SIEMPRE la red (network-first):
// el código de la app y las imágenes nuevas (como los logos de las reglas)
// tienen que verse apenas se publica un cambio, no recién en la segunda visita.
const NETWORK_FIRST = /\.(html|js|json|png|jpg|jpeg)$/;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isNavigation = event.request.mode === 'navigate';

  if (isNavigation || NETWORK_FIRST.test(url.pathname)) {
    // Red primero: si hay conexión, siempre lo último publicado. Si falla
    // (sin conexión), recién ahí se usa lo que haya en caché.
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Para el resto (fuentes, assets externos) caché primero, con
  // actualización en segundo plano.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()));
          }
          return networkResponse;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
