// Doodle Bells service worker: always try the network first (so updates show up),
// and fall back to the saved copy when the phone is offline or the connection stalls.
const CACHE = 'doodle-bells-v1';
const SHELL = ['./', 'words.js', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(networkFirst(req));
});

// A redirected response cannot answer a page navigation, so hand back a plain copy.
function plain(res) {
  if (!res.redirected) return res;
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
}

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(req, { ignoreSearch: true });
  const network = fetch(req.url, { cache: 'no-cache' }).then((res) => {
    if (res && res.ok) cache.put(req, plain(res.clone())).catch(() => {});
    return plain(res);
  });
  if (!saved) return network;
  const stalled = new Promise((resolve) => setTimeout(() => resolve(saved), 3500));
  return Promise.race([network.catch(() => saved), stalled]);
}
