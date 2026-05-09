/* Service Worker for Hourly Salary Calculator — caches the app for offline use */
var CACHE = 'hourly-salary-calc-v1';
var URLS = [
    './',
    './manifest.json',
    './icon-192.svg',
    './icon-512.svg',
    './og-image.svg'
];

self.addEventListener('install', function (e) {
    e.waitUntil(
        caches.open(CACHE).then(function (cache) {
            return cache.addAll(URLS);
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', function (e) {
    e.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(
                keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', function (e) {
    e.respondWith(
        caches.match(e.request).then(function (hit) {
            return hit || fetch(e.request);
        })
    );
});
