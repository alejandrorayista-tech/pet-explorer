// Pet Explorer service worker: makes the app installable and lets it open without a connection.
// Only works when the site is served over HTTPS (not when the file is opened directly).
// Bump CACHE and the ?v= numbers (here and in index.html) when a file changes, so phones pick up the new version.
const CACHE = "pet-explorer-v46";
// Park drawings, kept across versions. A changed drawing needs a new file name.
const IMAGES = "pe-img-v1";
const SHELL = [
  "./", "./data.js?v=46", "./logo.js?v=46", "./noticias.json", "./hero-art.svg", "./logo-word.svg", "./logo-icon.svg", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png", "./icons/favicon-32.png"
];
const SLOW_MS = 2500;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== IMAGES).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Saving must never spoil an answer that did arrive (phone storage can be full).
const keep = (cache, key, res) => cache.put(key, res).catch(() => {});

// Drawings and files with a ?v= number never change under the same address: saved copy first.
// Without signal, a file of another version is better than none.
async function fixed(e, name){
  const cache = await caches.open(name);
  const hit = await cache.match(e.request);
  if (hit) return hit;
  try {
    const res = await fetch(e.request);
    if (res.ok) e.waitUntil(keep(cache, e.request, res.clone()));
    return res;
  } catch (err) {
    const other = await cache.match(e.request, { ignoreSearch: true });
    if (other) return other;
    throw err;
  }
}

// Everything else: network first (fresh data), but with a weak signal the saved copy is shown after SLOW_MS.
// The page itself is saved once under "./", whatever comes after the "?" in a shared link.
async function fresh(e){
  const isPage = e.request.mode === "navigate" && /\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  const key = isPage ? "./" : e.request;
  const cache = await caches.open(CACHE);
  const net = fetch(e.request, { cache: "no-cache" }).then(res => { if (res.ok) e.waitUntil(keep(cache, key, res.clone())); return res; });
  e.waitUntil(net.catch(() => {}));
  const saved = await cache.match(key);
  if (!saved) return net;
  const slow = new Promise(r => setTimeout(r, SLOW_MS, saved));
  return Promise.race([net.catch(() => saved), slow]);
}

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(url.pathname.includes("/mapas/") ? fixed(e, IMAGES) : url.searchParams.has("v") ? fixed(e, CACHE) : fresh(e));
});
