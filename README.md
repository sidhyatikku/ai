# AI by Sidhya Tikku

> A curated gallery of AI-generated imagery by Sidhya Tikku — live at [ai.sidhyatikku.com](https://ai.sidhyatikku.com)

---

## About the Project

**AI by Sidhya Tikku** is a personal AI art gallery — a living, evolving collection of images generated through AI tools, shaped by Sidhya's eye for composition, culture, and visual storytelling.

The site is intentionally minimal. No clutter, no distractions — just the work. Images are presented in a full-screen slideshow that auto-advances every six seconds, letting the gallery breathe at its own pace. A grid view is available for browsing the full collection at a glance, and any image in it opens in an expanded full view.

The header doubles as a functional object: it displays live local times across five cities — New York, Delhi, Paris, Dubai, and Tokyo — a quiet nod to the global lens that runs through the work itself.

Every interaction on the site is measured. Page views, gallery navigation, scroll depth, time on page, and tab visibility are all tracked via Google Analytics 4 and Microsoft Clarity, capturing the full picture of how people move through the collection.

---

## About Sidhya Tikku

Sidhya Tikku is an award-winning Creative Technologist based in New York City. He graduated from **Parsons School of Design** with a degree in Communication Design and also attended **Cornell Tech** for Product Strategy and Management. He works at the intersection of design, product, AI, data, strategy, and marketing — bridging the technical and the creative.

Outside of work, Sidhya runs, shoots film, cooks, follows Formula 1, and plays soccer.

---

## Links

| | |
|---|---|
| Website | [sidhyatikku.com](https://sidhyatikku.com) |
| AI Gallery | [ai.sidhyatikku.com](https://ai.sidhyatikku.com) |
| LinkedIn | [linkedin.com/in/sidhyatikku](https://www.linkedin.com/in/sidhyatikku) |
| X (Twitter) | [x.com/sidhyatikku](https://x.com/sidhyatikku) |
| Email | [mail@sidhyatikku.com](mailto:mail@sidhyatikku.com) |

---

## Adding or removing images

1. Drop the image into `photos/` (PNG, JPEG, WebP, AVIF or TIFF; any size). Full-resolution originals are best: each image is published up to its own width, capped at 3072px.
2. Commit and push to `main`.

GitHub Actions resizes and compresses it, then publishes the site. No code changes needed.
To take an image down without deleting it, add its filename to `hidden` in `photos.config.json`.

## `photos.config.json`

| Key | What it does |
| --- | --- |
| `first` | Image shown first on every visit (rendered into the page so it loads immediately). Remove it to pick a random opener on each deploy. |
| `shuffle` | Shuffle the remaining images on each visit (`true`) or keep them in filename order (`false`). |
| `hidden` | Filenames in `photos/` that are not published. |
| `images.widths` | Widths (px) generated for every image. Each image also gets its own full width, up to the largest of these. |
| `images.avif` / `images.webp` | Encoder settings: quality (0–100), effort (0–9 / 0–6), and for AVIF `bitdepth` (10-bit keeps dark gradients smooth). Changing these re-encodes every image on the next build. |

The build fails if `dist/` would exceed 950 MB (GitHub Pages sites must stay under 1 GB). It's 462 MB today.

## How it stays fast

- **Right size per screen.** Each image is published as AVIF (WebP fallback) at 320px up to its full width (2048–3072px for most). The browser downloads only the one that fits the screen: ~41 KB on a phone, ~306 KB at full size on a retina laptop, versus 6.2 MB for the original PNGs (the old site sent 1280px PNGs of 2.8 MB each).
- **Phones.** Density is capped at ~2x on 3x phones (the extra pixels aren't visible but double the bytes). On Save-Data or 2G/3G connections images drop to 1–1.5x and only the next slide is preloaded.
- **First image first.** It's rendered into the HTML with high priority and a blurred ~200-byte preview, and nothing else competes with it: the next/previous images and Microsoft Clarity load after it finishes.
- **No half-drawn slides.** Each image is downloaded and decoded before it's swapped in; only the current image and its neighbours stay in memory.
- **Lazy grid.** Thumbnails (~8 KB) load as they scroll into view, over a placeholder in each image's average colour. The old grid downloaded every full-size PNG at once.
- **Tiny page.** CSS is inlined, JavaScript is one ~7 KB file (3 KB gzipped), and fonts are self-hosted subsets (Plex Mono 300 + just the ↗ and ‹ icons).
- **Dark-tuned encoding.** AVIF is 10-bit at quality 60, chosen by comparing crops of the darkest gradients: it bands less than 8-bit at quality 70 and is ~30% smaller.
- **Clean files.** The PNGs' embedded text (author, description, XMP) is stripped from every published image.

**Lighthouse** (mobile, median of 3 runs, December 2026; old live site → new build served locally): Performance 74 → 100, Largest Contentful Paint 10.9 s → 1.2 s, page weight 6.2 MB → 0.3–0.5 MB (the old site loaded a 4 MB icon font and a 1.9 MB PNG for the first image). Accessibility 96, SEO 100 and Best Practices 77 are unchanged; the last is held back by Microsoft Clarity's third-party cookies.

## Gallery full view

Tapping a thumbnail shows it enlarged instantly (from the thumbnail already on screen), then swaps in the full-size image. ←/→ (or tapping the left/right half) step through the collection, and ‹, Esc or the phone's back gesture return to the grid exactly where you left it, scrolled to the last image viewed. The Slideshow link resumes the slideshow. Arrow keys also work in the slideshow.

Old links to `/img/export/img_N.png` (the previous image URLs) land on the 404 page, which forwards them to that image in the full view.

## Analytics events

All events go to GA4 (`G-K698KSCEP1`); `image_src` keeps the old `img/export/<file>.png` form so per-image reports stay continuous.

| Event | Params |
| --- | --- |
| `gallery_auto_advance` | `image_index`, `image_src` |
| `gallery_navigate` | `direction` (`previous`/`next`), `image_index`, `image_src`, `method` (`click`/`keyboard`), `context` (`slideshow`/`photo`) |
| `grid_image_click` | `image_index`, `image_src` (opens the full view) |
| `photo_view_close` | `image_index`, `image_src`, `method` (`back_button`/`escape`/`browser_back`) |
| `view_mode_change` | `mode` (`grid`/`slideshow`) |
| `grid_scroll_depth` | `percent` (25/50/75/100), once each per grid opening |
| `time_on_page` | `seconds` (30/60/120) |
| `page_visibility_change` | `state` |
| `outbound_link_click` | `link_url`, `link_text` |

### Adding an icon

`src/fonts/material-symbols-subset.woff2` holds only the icons the site uses. To add one, list every icon name alphabetically and re-download:

```bash
curl -s -A "Mozilla/5.0 Chrome/131" "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,200,0,-25&icon_names=chevron_left,north_east&display=block"
```

then download the `.woff2` URL in the response over that file.

## Local development

Requires Node 20.9+.

```bash
npm install
npm run dev       # build, serve at http://localhost:4322, rebuild on changes
npm run build     # build into dist/
npm run preview   # serve the last build
```

The first build encodes every image (about 6 minutes on a 14-core Mac; roughly 35–50 minutes on GitHub's runner); results are cached in `.cache/images`, so later builds take seconds.

## Layout

```
photos/               original images — the only thing you need to touch
photos.config.json    first image, shuffle, hidden images, image sizes/quality
src/                  index.html template, CSS, JS, fonts
public/               copied as-is (CNAME, 404, robots.txt, llms.txt, sitemap, favicon, social image)
scripts/build.mjs     image pipeline + page build → dist/
scripts/serve.mjs     local server for dist/ (port 4322)
.github/workflows/    builds and deploys to GitHub Pages on every push to main
```

---

*Built and maintained by Sidhya Tikku. All AI-generated images are synthetic works.*
