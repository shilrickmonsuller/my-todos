// Change the number when you upload a new version, so installed copies update.
const CACHE = "my-todos-v11";
const ASSETS = ["./", "index.html", "config.js", "manifest.webmanifest", "privacy.html",
  "vendor/firebase-app-compat.js", "vendor/firebase-auth-compat.js", "vendor/firebase-firestore-compat.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  // Other apps on this web address keep their own caches, so only this app's old ones are removed.
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("my-todos-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  const fixed = /\/(vendor|icons)\//.test(url.pathname);
  const save = (res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };
  const stored = () => caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true }));
  // Libraries and icons come from the cache first; the app itself comes from the network when there is one.
  e.respondWith(fixed ? stored().then((hit) => hit || fetch(req).then(save)) : fetch(req).then(save).catch(() => stored().then((hit) => hit || Response.error())));
});
