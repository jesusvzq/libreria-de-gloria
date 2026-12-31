// Guarda el juego entero en el dispositivo. `vite.config.ts` rellena la versión y la lista de archivos.
// Una versión nueva se descarga en segundo plano y toma el control; `src/update.ts` recarga cuando no molesta.
const PREFIX = 'libreria-gloria-';
const VERSION = "fb6b89a98ecd";
const CACHE = PREFIX + VERSION;
const FILES = ["./alegreya-latin-500-italic-ff_-Z4Wn.woff2","./alegreya-latin-500-normal-BUskTZZP.woff2","./alegreya-latin-700-normal-C-Z_-r8Y.woff2","./icon-192.png","./icon-512.png","./index-CD3gnyuW.js","./index-PhLktlnz.css","./","./jersey-15-latin-400-normal-aNWaXnCO.woff2","./manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // Con la versión en la dirección, el servidor no puede responder con una copia antigua que tuviera guardada.
    await Promise.all(FILES.map(async (f) => {
      const r = await fetch(`${f}?v=${VERSION}`, { cache: 'reload' });
      if (!r.ok) throw new Error(`${f}: ${r.status}`);
      await c.put(f, r);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)))));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = (await c.match(e.request, { ignoreSearch: true, ignoreVary: true })) ?? (e.request.mode === 'navigate' ? await c.match('./') : undefined);
    return hit ?? fetch(e.request);
  })());
});
