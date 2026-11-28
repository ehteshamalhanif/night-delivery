const STATIC = 'nd-static-v10-1-parcelpilot';
const MAP = 'nd-map-v1';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-512.png', 'apple-touch-icon.png'];
const LIBS = [
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.js',
  'https://cdn.jsdelivr.net/npm/maplibre-gl@4.7.1/dist/maplibre-gl.css'
];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(STATIC);
    await Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
    await Promise.all(LIBS.map(async function (u) {
      try { const r = await fetch(u, { mode: 'no-cors' }); await c.put(u, r); } catch (err) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k.startsWith('nd-static-') && k !== STATIC; })
      .map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

async function trim(name, max) {
  const c = await caches.open(name);
  const keys = await c.keys();
  if (keys.length > max) {
    await Promise.all(keys.slice(0, keys.length - max).map(function (k) { return c.delete(k); }));
  }
}

async function cacheFirst(req, name) {
  const c = await caches.open(name);
  const m = await c.match(req, { ignoreVary: true });
  if (m) return m;
  const r = await fetch(req);
  if (r && (r.ok || r.type === 'opaque')) {
    c.put(req, r.clone());
    if (name === MAP && Math.random() < 0.04) trim(MAP, 3000);
  }
  return r;
}

async function networkFirst(req, name) {
  const c = await caches.open(name);
  try {
    const r = await fetch(req);
    if (r && r.ok) c.put(req, r.clone());
    return r;
  } catch (err) {
    const m = await c.match(req, { ignoreVary: true, ignoreSearch: true });
    if (m) return m;
    if (req.mode === 'navigate') {
      const home = await c.match('index.html', { ignoreSearch: true });
      if (home) return home;
    }
    throw err;
  }
}

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'tiles.openfreemap.org') {
    if (/\.pbf$/.test(url.pathname)) e.respondWith(cacheFirst(req, MAP));
    else e.respondWith(networkFirst(req, MAP));
    return;
  }
  if (url.hostname === 'cdn.jsdelivr.net') { e.respondWith(cacheFirst(req, STATIC)); return; }
  if (url.origin === self.location.origin) e.respondWith(networkFirst(req, STATIC));
});
