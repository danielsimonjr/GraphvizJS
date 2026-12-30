// build-pwa.mjs prepends the content version and the exact list of editor assets.
const prefix = 'graphvizjs-editor-';
const cacheName = prefix + self.editorVersion;
const root = self.registration.scope;
const urls = new Set(self.editorFiles.map((path) => new URL(path, root).href));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) =>
        cache.addAll(Array.from(urls, (url) => new Request(url, { cache: 'reload' })))
      )
  );
});

// Wait for old clients to close before retiring their lazy chunks.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter((key) => key.startsWith(prefix) && key !== cacheName)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === root ? root + 'index.html' : url.href;
  if (!urls.has(key)) return;
  event.respondWith(
    caches.open(cacheName).then(async (cache) => (await cache.match(key)) ?? fetch(event.request))
  );
});
