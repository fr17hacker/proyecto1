/*
 * Service Worker de Chimie Interactive.
 *
 * Stratégies :
 *  - Navigation : réseau d'abord, repli sur la coquille mise en cache (fonctionnement hors ligne).
 *  - Ressources statiques (JS/CSS/icônes/polices) : cache d'abord, mise à jour en arrière-plan.
 *  - Moteur de reconnaissance d'image (fichiers .traineddata / worker Tesseract) : cache d'abord,
 *    afin de rester utilisable hors ligne après le premier téléchargement.
 */

const VERSION = 'chimie-interactive-v1';
const SHELL_CACHE = `${VERSION}-shell`;
const ASSET_CACHE = `${VERSION}-assets`;

const SHELL_FILES = ['/', '/index.html', '/manifest.webmanifest', '/icons/favicon.svg'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !key.startsWith(VERSION))
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

function isOcrAsset(url) {
  return /tesseract|traineddata|tesseract-core|lang-data/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin && !isOcrAsset(url)) return;

  // Navigation : réseau puis repli hors ligne.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put('/index.html', copy));
          return response;
        })
        .catch(() =>
          caches
            .match('/index.html')
            .then((cached) => cached || caches.match('/'))
            .then(
              (cached) =>
                cached ||
                new Response(
                  '<!doctype html><html lang="fr"><meta charset="utf-8"><title>Hors ligne</title><body style="font-family:system-ui;padding:2rem"><h1>Chimie Interactive</h1><p>La page demandée n’est pas encore disponible hors ligne. Reconnectez-vous une fois pour la mettre en cache.</p></body></html>',
                  { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 200 },
                ),
            ),
        ),
    );
    return;
  }

  // Ressources statiques : cache d'abord.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type !== 'opaque') {
            const copy = response.clone();
            caches.open(ASSET_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});
