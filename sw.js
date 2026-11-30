// TripHub service worker: l'app si apre anche offline.
// Pagine: prima la rete (aggiornamenti subito), poi la copia salvata.
// File statici: copia salvata subito, aggiornata in background.
// API e Supabase: sempre rete (dati vivi, mai serviti vecchi).
const CACHE = "triphub-v3";
const SHELL = [
  "/", "/swap/", "/flightscan/",
  "/theme.css", "/auth.js", "/manifest.json",
  "/icon-192.png", "/icon-512.png", "/apple-touch-icon.png",
  "/assets/fonts/archivo-latin.woff2", "/assets/fonts/archivo-narrow-latin.woff2"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || url.pathname.startsWith("/api/")) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match("/")))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
