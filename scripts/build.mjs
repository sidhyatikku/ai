#!/usr/bin/env node
// Builds the site into dist/:
//   1. every image in photos/ → AVIF + WebP at several widths (cached in .cache/images)
//   2. src/index.html → dist/index.html with the first image, inline CSS and the image list
//   3. src/js → one minified bundle, public/ and src/fonts copied as-is
//
// Adding an image = drop it in photos/ and push. Options live in photos.config.json.

import './threadpool.mjs'; // must stay first: sizes the pool sharp encodes on
import { createHash } from 'node:crypto';
import { cp, copyFile, link, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import sharp from 'sharp';
import { slideSizes, srcset, tiers, variantUrl } from '../src/js/responsive.js';

// Bump to force every photo to be re-encoded (e.g. after changing how encode() works).
const PIPELINE_VERSION = 1;
const SOURCE_EXT = /\.(jpe?g|png|webp|avif|tiff?)$/i;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => path.join(root, ...p);
const DIST = at('dist');
const CACHE = at('.cache', 'images');
const PHOTOS_OUT = path.join(DIST, 'img', 'photos');
// GitHub Pages sites must stay under 1 GB; fail well before that.
const DIST_LIMIT = 950e6;

const started = Date.now();
const config = JSON.parse(await readFile(at('photos.config.json'), 'utf8'));
const { widths } = config.images;
const settingsKey = JSON.stringify({ v: PIPELINE_VERSION, ...config.images });

// One photo per worker thread is faster than many threads per photo.
sharp.concurrency(1);
sharp.cache(false);

await rm(DIST, { recursive: true, force: true });
await mkdir(PHOTOS_OUT, { recursive: true });
await mkdir(CACHE, { recursive: true });

// ── Photos ───────────────────────────────────────────────────────────────────
const hidden = new Set(config.hidden ?? []);
const allFiles = (await readdir(at('photos'))).filter((f) => SOURCE_EXT.test(f));
for (const f of hidden) if (!allFiles.includes(f)) warn(`hidden image "${f}" is not in photos/`);

const files = allFiles
  .filter((f) => !hidden.has(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (!files.length) fail('photos/ has no images to publish');

// The opening photo is rendered straight into the HTML so it starts loading
// before any JavaScript runs. Without "first", each build picks one at random.
let firstIndex = config.first ? files.indexOf(config.first) : -1;
if (config.first && firstIndex === -1) warn(`"first" image "${config.first}" is missing or hidden; picking a random one`);
if (firstIndex === -1) firstIndex = Math.floor(Math.random() * files.length);
files.unshift(...files.splice(firstIndex, 1));

const slugs = new Map();
for (const f of files) {
  const s = slugify(f);
  if (slugs.has(s)) fail(`"${f}" and "${slugs.get(s)}" would publish under the same name; rename one`);
  slugs.set(s, f);
}

const counts = { encoded: 0, cached: 0 };
const photos = await mapPool(files, os.availableParallelism(), processPhoto);
await pruneCache(photos);

// ── Page ─────────────────────────────────────────────────────────────────────
await cp(at('public'), DIST, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });
await cp(at('src', 'fonts'), path.join(DIST, 'fonts'), { recursive: true });

const css = (await esbuild.transform(await readFile(at('src', 'css', 'main.css'), 'utf8'), {
  loader: 'css',
  minify: true,
})).code.trim();

const bundle = await esbuild.build({
  entryPoints: [at('src', 'js', 'main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2020', // Safari/iOS 14+, Chrome/Edge 80+, Firefox 78+
  write: false,
});
const js = bundle.outputFiles[0].contents;
const jsName = `js/app.${hash(js).slice(0, 8)}.js`;
await mkdir(path.join(DIST, 'js'), { recursive: true });
await writeFile(path.join(DIST, jsName), js);

const data = {
  widths,
  shuffle: config.shuffle !== false,
  photos: photos.map(({ f, n, w, h, c }) => ({ f, n, w, h, c })),
};

let html = await readFile(at('src', 'index.html'), 'utf8');
html = fill(html, 'css', `<style>${css}</style>`);
html = fill(html, 'hero', heroHtml(photos[0]));
html = fill(html, 'data', `<script type="application/json" id="photo-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
html = fill(html, 'js', `<script defer src="${jsName}"></script>`);
await writeFile(path.join(DIST, 'index.html'), html);

// ── Report ───────────────────────────────────────────────────────────────────
// Average size of one image as a visitor actually receives it.
// Sizes are decimal (1 MB = 1,000,000 bytes), the unit GitHub's Pages limit uses.
const avgOf = async (pick) => (await totalSize(photos.map((p) => path.join(CACHE, pick(p))))) / photos.length;
const avgOriginal = (await totalSize(files.map((f) => at('photos', f)))) / photos.length;
const avgLaptop = await avgOf((p) => `${p.n}-${p.w}.avif`);
const avgPhone = await avgOf((p) => `${p.n}-${tiers(p, widths).find((x) => x >= 800) ?? p.w}.avif`);
const avgThumb = await avgOf((p) => `${p.n}-${tiers(p, widths)[0]}.avif`);
const stored = await totalSize(photos.flatMap((p) => p.outputs.map((o) => path.join(CACHE, o))));
const distBytes = await dirSize(DIST);
console.log(
  `✓ ${photos.length} images (${counts.encoded} encoded, ${counts.cached} from cache)` +
    `${hidden.size ? `, ${hidden.size} hidden` : ''}\n` +
    `  avg image: original ${kb(avgOriginal)} → laptop ${kb(avgLaptop)}, phone ${kb(avgPhone)}, grid thumb ${kb(avgThumb)} (AVIF)\n` +
    `  dist/ ready in ${((Date.now() - started) / 1000).toFixed(1)}s — ${mb(stored)} of images across all sizes and formats\n` +
    `  dist/ total ${mb(distBytes)} (limit ${mb(DIST_LIMIT)}; GitHub Pages allows 1 GB)`,
);
if (distBytes > DIST_LIMIT) {
  fail(
    `dist/ is ${mb(distBytes)}, over the ${mb(DIST_LIMIT)} limit (GitHub Pages sites must stay under 1 GB).\n` +
      '  Lower images.widths or the avif/webp quality in photos.config.json, or hide some images.',
  );
}

// ─────────────────────────────────────────────────────────────────────────────

async function processPhoto(file) {
  const input = await readFile(at('photos', file));
  const n = `${slugify(file)}-${hash(input, settingsKey).slice(0, 10)}`;
  const metaFile = path.join(CACHE, `${n}.json`);

  let meta = await readJson(metaFile);
  if (meta && (await allExist(meta.outputs.map((o) => path.join(CACHE, o))))) {
    counts.cached++;
  } else {
    meta = await encode(input, n, file);
    await writeFile(metaFile, JSON.stringify(meta));
    counts.encoded++;
  }

  for (const o of meta.outputs) await place(path.join(CACHE, o), path.join(PHOTOS_OUT, o));
  return { f: file, n, ...meta };
}

async function encode(input, n, file) {
  const info = await sharp(input).metadata();
  const rotated = (info.orientation ?? 1) >= 5;
  const srcW = rotated ? info.height : info.width;
  const srcH = rotated ? info.width : info.height;
  const w = Math.min(srcW, Math.max(...widths));
  const h = Math.round((w * srcH) / srcW);
  // sRGB photos are served without metadata (strips camera/GPS EXIF). Wide-gamut
  // photos (e.g. Display P3) keep their colour profile so colours stay true.
  const keepProfile = Boolean(info.icc) && !isSrgb(info.icc);
  // AI PNGs often carry an alpha channel with nothing transparent in it: drop
  // it. Real transparency is flattened onto the page's black background.
  let alpha = 'none';
  if (info.hasAlpha) {
    alpha = (await sharp(input).stats()).isOpaque ? 'opaque' : 'transparent';
    if (alpha === 'transparent') warn(`${file} has transparent pixels; flattening onto #000000`);
  }
  const opaque = (img) =>
    alpha === 'opaque' ? img.removeAlpha() : alpha === 'transparent' ? img.flatten({ background: '#000000' }) : img;
  const base = (width) => {
    const img = opaque(sharp(input, { failOn: 'error' }).rotate().resize({ width }));
    return keepProfile ? img.keepIccProfile() : img;
  };

  const outputs = [];
  for (const width of tiers({ w }, widths)) {
    const avif = `${n}-${width}.avif`;
    const webp = `${n}-${width}.webp`;
    await Promise.all([
      base(width).avif(config.images.avif).toFile(path.join(CACHE, avif)),
      base(width).webp(config.images.webp).toFile(path.join(CACHE, webp)),
    ]);
    outputs.push(avif, webp);
  }

  // Average colour (grid placeholder) and a ~200-byte blurry preview (first image).
  const tiny = opaque(sharp(input).rotate().resize({ width: 20 }));
  const { channels } = await tiny.clone().stats();
  const c = '#' + channels.slice(0, 3).map((ch) => Math.round(ch.mean).toString(16).padStart(2, '0')).join('');
  const lqip = (await tiny.webp({ quality: 50 }).toBuffer()).toString('base64');

  console.log(`  encoded ${file}${keepProfile ? ' (wide-gamut profile kept)' : ''}`);
  return { w, h, c, lqip, outputs };
}

function heroHtml(p) {
  const sizes = slideSizes(p);
  const fallback = variantUrl(p, tiers(p, widths).find((x) => x >= 1200) ?? p.w, 'webp');
  return `<picture>
        <source type="image/avif" sizes="${sizes}" srcset="${srcset(p, widths, 'avif')}">
        <img class="gallery" id="galleryImage" alt="AI Images Gallery" width="${p.w}" height="${p.h}" fetchpriority="high"
          sizes="${sizes}" srcset="${srcset(p, widths, 'webp')}" src="${fallback}"
          style="background-image:url(data:image/webp;base64,${p.lqip})">
      </picture>`;
}

// Deletes cached files no current image uses, so the CI cache doesn't grow forever.
async function pruneCache(list) {
  const keep = new Set(list.flatMap((p) => [...p.outputs, `${p.n}.json`]));
  const stale = (await readdir(CACHE)).filter((f) => !keep.has(f));
  await Promise.all(stale.map((f) => rm(path.join(CACHE, f), { force: true })));
}

function fill(html, marker, content) {
  const tag = `<!-- build:${marker} -->`;
  if (!html.includes(tag)) fail(`src/index.html is missing ${tag}`);
  return html.replace(tag, () => content);
}

function slugify(file) {
  return path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'photo';
}

function isSrgb(icc) {
  const text = icc.toString('latin1');
  return text.includes('sRGB') || text.includes('\0s\0R\0G\0B');
}

function hash(...parts) {
  const h = createHash('sha256');
  for (const p of parts) h.update(p);
  return h.digest('hex');
}

async function place(from, to) {
  try { await link(from, to); } catch { await copyFile(from, to); }
}

async function readJson(file) {
  try { return JSON.parse(await readFile(file, 'utf8')); } catch { return null; }
}

async function allExist(paths) {
  try { await Promise.all(paths.map((p) => stat(p))); return true; } catch { return false; }
}

// Every file in dir, recursively (hardlinked files count in full, as they do in
// the Pages artifact).
async function dirSize(dir) {
  let bytes = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    bytes += entry.isDirectory() ? await dirSize(p) : (await stat(p)).size;
  }
  return bytes;
}

async function totalSize(paths) {
  const sizes = await Promise.all(paths.map(async (p) => (await stat(p)).size));
  return sizes.reduce((a, b) => a + b, 0);
}

async function mapPool(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) { const i = next++; out[i] = await fn(items[i]); }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

function mb(bytes) { return `${(bytes / 1e6).toFixed(1)} MB`; }
function kb(bytes) { return `${Math.round(bytes / 1e3)} KB`; }
function warn(msg) { console.warn(`⚠ ${msg}`); }
function fail(msg) { console.error(`✗ ${msg}`); process.exit(1); }
