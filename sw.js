// Guarda el juego entero en el dispositivo. `vite.config.ts` rellena la versión y la lista de archivos.
// Una versión nueva se descarga en segundo plano y entra al cerrar y volver a abrir, nunca a media partida.
const PREFIX = 'libreria-gloria-';
const CACHE = PREFIX + "34f83add4421";
const FILES = ["./alegreya-latin-500-italic-ff_-Z4Wn.woff2","./alegreya-latin-500-normal-BUskTZZP.woff2","./alegreya-latin-700-normal-C-Z_-r8Y.woff2","./icon-192.png","./icon-512.png","./index-9cSNxR5U.js","./index-DtKD3rEO.css","./","./jersey-15-latin-400-normal-aNWaXnCO.woff2","./manifest.webmanifest"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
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
