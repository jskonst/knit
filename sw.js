const CACHE = "vykroyki-1798029444018";
const FILES = ["./","./index.html","./icon.svg","./manifest.webmanifest","./punchcard.html","./assets/designer-CQtIsPbV.css","./assets/punchcard-BdTtNNml.css","./assets/designer-43td-CE9.js","./assets/punchcard-CNT3AFCl.js","./assets/download-MKUaTigM.js"];
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.filter((file) => file !== "./sw.js"))));
  self.skipWaiting();
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))),
  );
  self.clients.claim();
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((hit) => hit || caches.match("./index.html").then((page) => page || caches.match("./"))),
      ),
  );
});
