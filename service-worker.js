const CACHE = 'cosc100-offline-v1';
const FILES = ['./', './index.html', './assets/style.css', './assets/data.js', './assets/app.js', './manifest.webmanifest', './icon.svg', './COSC-100-MODULE-FINAL-.docx.pdf', './COSC%20100%20MODULE%202025-2026.pdf'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('cosc100-offline-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request, {ignoreSearch: true}).then(response => response || fetch(event.request)));
});
