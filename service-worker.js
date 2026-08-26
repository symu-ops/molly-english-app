const CACHE_NAME = "molly-english-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./data.js",
  "./data_beginner.js",
  "./data_intermediate_extra.js",
  "./data_advanced.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const freshRequest = new Request(event.request.url, {
    method: "GET",
    headers: event.request.headers,
    mode: event.request.mode === "navigate" ? "same-origin" : event.request.mode,
    credentials: event.request.credentials,
    redirect: event.request.redirect,
    cache: "no-store"
  });
  event.respondWith(
    fetch(freshRequest)
      .then((networkResponse) => {
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse.clone()));
        return networkResponse;
      })
      .catch(() => caches.match(event.request))
  );
});
