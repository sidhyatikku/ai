#!/usr/bin/env node
// Serves dist/ locally the way GitHub Pages does (404.html for missing paths).
//   npm run preview        → serve the last build
//   npm run dev            → build, serve, and rebuild when src/, public/, photos/ or the config change
// PORT=5000 npm run dev    → pick a different port (default 4322; the photography site uses 4321)

import { spawn } from 'node:child_process';
import { createReadStream, watch } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT) || 4322;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

http
  .createServer(async (req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = path.join(dist, urlPath);
    if (file !== dist && !file.startsWith(dist + path.sep)) return send(res, 403, path.join(dist, '404.html'));
    try {
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      await stat(file);
      send(res, 200, file);
    } catch {
      send(res, 404, path.join(dist, '404.html'));
    }
  })
  .listen(port, '127.0.0.1', () => console.log(`Serving dist/ at http://localhost:${port}`));

function send(res, status, file) {
  res.writeHead(status, {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  createReadStream(file).on('error', () => res.end()).pipe(res);
}

if (process.argv.includes('--watch')) {
  let timer;
  let building = false;
  let again = false;
  const rebuild = () => {
    if (building) { again = true; return; }
    building = true;
    spawn(process.execPath, [path.join(root, 'scripts', 'build.mjs')], { stdio: 'inherit' }).on('exit', () => {
      building = false;
      if (again) { again = false; rebuild(); }
    });
  };
  for (const target of ['src', 'public', 'photos', 'photos.config.json']) {
    watch(path.join(root, target), { recursive: true }, (_, name) => {
      if (name?.endsWith('.DS_Store')) return;
      clearTimeout(timer);
      timer = setTimeout(rebuild, 300);
    });
  }
  console.log('Watching src/, public/, photos/ and photos.config.json for changes…');
}
