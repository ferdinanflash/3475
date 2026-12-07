// ================= SERVICE WORKER =================
// Same strategy as the Reservation Portal's sw.js. Primary purpose here is
// enabling OS-level notifications (registration.showNotification() is
// required for notifications to work on Android Chrome — the plain
// Notification() constructor alone does not). Offline/installable support
// comes along as a side benefit.
//   - navigations (the HTML page): network first, cached copy as fallback
//   - same-origin static assets (js/css/images/icons): cache first
//   - everything else (Supabase, CDN): never touched, always straight to network
//
// >>> Bump CACHE_VERSION on every deploy so old files are dropped. <<<
const CACHE_VERSION = '2026-12-07-11';
const CACHE_NAME = `transfer3475-${CACHE_VERSION}`;
const PRECACHE = [
    './',
    './index.html',
    './portal.css?v=28',
    './power-badge.webp',
    './banner-3475-poster.webp',
    './common.js?v=3',
    './script.js?v=26',
    './notifications.js?v=7',
    './opening-animation.js?v=8',
    './lang.js?v=18',
    './portal.js?v=7',
    './site.webmanifest',
    './android-chrome-192x192.png',
    './android-chrome-512x512.png',
    './furnace/fc-1.webp',
    './furnace/fc-2.webp',
    './furnace/fc-3.webp',
    './furnace/fc-4.webp',
    './furnace/fc-5.webp',
    './furnace/fc-6.webp',
    './furnace/fc-7.webp',
    './furnace/fc-8.webp',
    './furnace/fc-9.webp',
    './furnace/fc-10.webp'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(PRECACHE))
            .catch(() => undefined)
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return; // Supabase / CDN: untouched

    if (request.headers.has('range') || /\.(mp4|webm)$/i.test(url.pathname)) return; // video: let the browser stream it (206 can't be cached)

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    return response;
                })
                .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => cached || fetch(request).then((response) => {
            if (response.ok) {
                const copy = response.clone();
                caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
        }))
    );
});

// ================= NOTIFICATION HANDLING =================
// notifications.js (the page) decides WHEN a notification should be shown
// via registration.showNotification(). This worker only displays it and
// focuses/opens the app when the user taps it.
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const applicationId = event.notification?.data?.application_id;
    event.waitUntil(
        clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) {
                    client.focus();
                    try { client.postMessage({ type: 'OPEN_APPLICATION_STATUS', applicationId }); } catch (_) {}
                    return;
                }
            }
            if (clients.openWindow) {
                const target = applicationId ? `./?application_id=${encodeURIComponent(applicationId)}` : './';
                return clients.openWindow(target);
            }
        })
    );
});
