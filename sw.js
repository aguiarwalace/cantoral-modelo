// Service Worker del cantoral (modelo reutilizable). Hecho por Muse.
// IMPORTANTE: sube la versión de CACHE_NAME en cada cambio de código o cantos.
const CACHE_NAME = 'cantoral-modelo-v2';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './celebraciones.html',
    './repertorio.html',
    './aportar.html',
    './style.css',
    './config.js',
    './lista_canciones.js',
    './salmo.js',
    './calendario.js',
    './script.js'
];
self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(caches.open(CACHE_NAME).then((cache) =>
        Promise.allSettled(ASSETS_TO_CACHE.map((a) => cache.add(a)))));
});
self.addEventListener('activate', (event) => {
    event.waitUntil(caches.keys().then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
    self.clients.claim();
});
self.addEventListener('fetch', (event) => {
    event.respondWith(
        fetch(event.request).then((resp) => {
            const copia = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copia));
            return resp;
        }).catch(() => caches.match(event.request))
    );
});
