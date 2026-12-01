/* Flash Store – guarda as logos no celular: ao recarregar a página elas aparecem na hora.
   Se trocar alguma logo, mude o número em CACHE (ex.: fs-logos-2) para todo mundo baixar de novo. */
var CACHE = 'fs-logos-1';
var LOGOS = ['vivo.png', 'claro.png', 'tim.png', 'netflix.png', 'netflix-branco.png', 'logodisney.png', 'primevideo.png', 'hbomax.png', 'spotify.svg', 'paramount-plus-logo.svg', 'logo.png']
  .map(function (n) { return '/img/' + n; });

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(LOGOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE && k.indexOf('fs-logos-') === 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin || LOGOS.indexOf(u.pathname) < 0) return;
  e.respondWith(caches.match(u.pathname).then(function (hit) { return hit || fetch(r); }));
});
