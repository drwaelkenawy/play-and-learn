const CACHE = 'play-learn-pages-5';
const ASSETS = [
    "./",
    "./index.html",
    "./activities.js",
    "./manifest.webmanifest",
    "./icon-512.png",
    "./icon-maskable-512.png",
    "./clips-01.js",
    "./clips-02.js",
    "./clips-03.js",
    "./clips-04.js",
    "./clips-05.js",
    "./clips-06.js",
    "./clips-07.js",
    "./clips-08.js",
    "./clips-09.js"
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    event.respondWith(
        caches.match(request).then((hit) => {
            if (hit) return hit;
            return fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
                    return response;
                })
                .catch(() => caches.match('./index.html'));
        })
    );
});
