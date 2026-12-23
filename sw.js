const SCOPE = self.registration.scope;
const PREFIX = "knit-designer:" + new URL(SCOPE).pathname + ":";
const CACHE = PREFIX + "fef441eb63e371b3b848";
const FILES = ["./","./index.html","./icon.svg","./manifest.webmanifest","./punchcard.html","./assets/designer-CQtIsPbV.css","./assets/punchcard-BdTtNNml.css","./assets/designer-BUJf4ZIG.js","./assets/punchcard-CVYdE-P9.js","./assets/download-MKUaTigM.js"];
const KNOWN = new Map(FILES.map(file => {
  const url = new URL(file, SCOPE);
  return [url.pathname, url.href];
}));
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([...new Set(KNOWN.values())])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== new URL(SCOPE).origin || !url.pathname.startsWith(new URL(SCOPE).pathname)) return;
  const key = KNOWN.get(url.pathname);
  if (!key) return; // unrelated resources: let browser handle them; never serve HTML as an asset.
  event.respondWith(caches.open(CACHE).then(async cache => {
    // Serve one internally consistent release while a newer shell installs.
    // Known navigation routes ignore a cache-buster query, other routes aren't intercepted.
    const hit = await cache.match(key);
    if (hit) return hit;
    return fetch(request);
  }));
});
