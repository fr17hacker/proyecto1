/**
 * Serveur statique minimal pour Chimie Interactive (aucune dépendance externe).
 *
 * - sert le build Vite du dossier `dist/` ;
 * - repli sur `index.html` pour les routes de l'application (SPA) ;
 * - cache long pour les ressources fingerprintées, cache court pour le service worker.
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = resolve(fileURLToPath(new URL('./dist', import.meta.url)));
const PORT = Number.parseInt(process.env.PORT ?? '3000', 10);
const HOST = '0.0.0.0';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.traineddata': 'application/octet-stream',
  '.wasm': 'application/wasm',
  '.gz': 'application/gzip',
};

function cacheControl(pathname) {
  if (pathname === '/sw.js' || pathname === '/manifest.webmanifest' || pathname.endsWith('.html')) {
    return 'no-cache';
  }
  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=3600';
}

function sendFile(res, filePath, statusCode = 200) {
  const ext = extname(filePath).toLowerCase();
  const headers = {
    'Content-Type': MIME[ext] ?? 'application/octet-stream',
    'Cache-Control': cacheControl(filePath.slice(DIST.length).replaceAll(sep, '/')),
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };
  res.writeHead(statusCode, headers);
  createReadStream(filePath).pipe(res);
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end('Méthode non autorisée');
    return;
  }

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end('ok');
    return;
  }

  const candidate = normalize(join(DIST, pathname));
  if (candidate.startsWith(DIST) && existsSync(candidate) && statSync(candidate).isFile()) {
    sendFile(res, candidate);
    return;
  }

  // Routes de l'application (React Router) : on renvoie la coquille.
  const indexFile = join(DIST, 'index.html');
  if (existsSync(indexFile)) {
    sendFile(res, indexFile, 200);
    return;
  }

  res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end("Le build est introuvable : lancez « npm run build ».");
});

server.listen(PORT, HOST, () => {
  console.log(`Chimie Interactive disponible sur http://${HOST}:${PORT}`);
});
