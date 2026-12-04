const CACHE_NAME = 'llanteria-pwa-v6';
const APP_DOCUMENT = './llanter_a_control_de_ingresos_y_cierre.html';
const APP_ASSETS = [
    APP_DOCUMENT,
    './manifest.webmanifest',
    './icon.svg',
    './icon-180.png',
    './icon-192.png',
    './icon-512.png',
    './tailwind-3.4.17.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(key => key.startsWith('llanteria-pwa-') && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;

            return fetch(request).then(response => {
                if (!response.ok) return response;
                const copy = response.clone();
                return caches.open(CACHE_NAME)
                    .then(cache => cache.put(request, copy))
                    .then(() => response);
            }).catch(() => {
                if (request.mode === 'navigate') return caches.match(APP_DOCUMENT);
                return Response.error();
            });
        })
    );
});
