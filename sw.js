
const CACHE_NAME = 'oraklick-v1';
const ASSETS = [ './', './index.html', './logob2b.jpg' ];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('supabase')) return;
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
