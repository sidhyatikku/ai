<div align="center">

# AI by Sidhya Tikku

**A curated gallery of 195 AI-generated images (a full-screen slideshow, a grid and an expanded view) with a small build pipeline that sends every screen the right-sized AVIF or WebP and nothing more.**

![Node.js](https://img.shields.io/badge/Node.js-20.9%2B-5FA04E?logo=nodedotjs&logoColor=white)
![sharp](https://img.shields.io/badge/sharp-0.35-99CC00)
![esbuild](https://img.shields.io/badge/esbuild-0.28-FFCF00?logo=esbuild&logoColor=black)
![Images](https://img.shields.io/badge/images-195-555555)
![Formats](https://img.shields.io/badge/formats-AVIF_%C2%B7_WebP-8A2BE2)
![Analytics](https://img.shields.io/badge/analytics-GA4_%C2%B7_Clarity-E37400?logo=googleanalytics&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub_Pages-222222?logo=github&logoColor=white)

![The slideshow on a 1920 × 1080 screen](docs/images/slideshow.webp)

🌐 **[ai.sidhyatikku.com](https://ai.sidhyatikku.com)** · 👨‍💻 [sidhyatikku.com](https://sidhyatikku.com) · 📷 [photography.sidhyatikku.com](https://photography.sidhyatikku.com) · 🐦 [@sidhyatikku](https://x.com/sidhyatikku)

</div>

---

## Contents

- [About the Project](#about-the-project)
- [What it does](#what-it-does)
- [Screenshots](#screenshots)
- [Performance](#performance)
- [How it stays fast](#how-it-stays-fast)
- [Choosing the image quality](#choosing-the-image-quality)
- [How it works](#how-it-works)
- [By the numbers](#by-the-numbers)
- [Quick start](#quick-start)
- [Adding or removing images](#adding-or-removing-images)
- [Configuration](#configuration)
- [Deploy](#deploy)
- [Analytics events](#analytics-events)
- [How it was tested](#how-it-was-tested)
- [Project structure](#project-structure)
- [About Sidhya Tikku](#about-sidhya-tikku)
- [Links](#links)

## About the Project

**AI by Sidhya Tikku** is a personal AI art gallery — a living, evolving collection of images generated through AI tools, shaped by Sidhya's eye for composition, culture, and visual storytelling.

The site is intentionally minimal. No clutter, no distractions — just the work. Images are presented in a full-screen slideshow that auto-advances every six seconds, letting the gallery breathe at its own pace. A grid view is available for browsing the full collection at a glance, and any image in it opens in an expanded full view.

The header doubles as a functional object: it displays live local times across five cities — New York, Delhi, Paris, Dubai, and Tokyo — a quiet nod to the global lens that runs through the work itself.

Every interaction on the site is measured. Page views, gallery navigation, scroll depth, time on page, and tab visibility are all tracked via Google Analytics 4 and Microsoft Clarity, capturing the full picture of how people move through the collection.

## What it does

| Feature | Description |
| --- | --- |
| **Slideshow** | Full screen, advancing every six seconds. Tap or click the left or right half of the image, or press ← / →, to step through. |
| **Grid** | The whole collection at a glance. Thumbnails load as they scroll into view, over a placeholder in each image's average colour. |
| **Expanded view** | Any thumbnail opens enlarged at once (from the thumbnail already on screen), then sharpens to the full-size image. ← / → step through; ‹, Esc or the phone's back gesture return to the grid where you left it, scrolled to the last image viewed. |
| **Links to one image** | `https://ai.sidhyatikku.com/#photo=img_12` opens that image in the expanded view. Old links to `/img/export/img_N.png` (the previous image URLs) land on the 404 page, which forwards them there too. |
| **Five clocks** | Live local time in New York, Delhi, Paris, Dubai and Tokyo. |
| **Dark everywhere** | A black page, dark browser chrome on phones, and a matching dark 404 page. |
| **The right file for every screen** | Each image is published as AVIF (with a WebP fallback) in up to eight widths. A phone downloads ~41 KB per image, not the 6.2 MB original. |
| **Readable by AI assistants** | [`llms.txt`](public/llms.txt) describes the site in the [llms.txt](https://llmstxt.org/) format, and [`robots.txt`](public/robots.txt) welcomes search and AI crawlers. |
| **Static, no server** | Plain files on GitHub Pages, built and deployed by GitHub Actions on every push. |

## Screenshots

| Grid | Expanded view |
| :---: | :---: |
| ![The grid on a 1920 × 1080 screen](docs/images/grid.webp) | ![An image in the expanded view, with ‹ to return to the grid](docs/images/full-view.webp) |

<details open>
<summary><strong>On a phone</strong></summary>

<p align="center">
  <img src="docs/images/phone-slideshow.webp" width="240" alt="The slideshow on an iPhone 15" />
  &nbsp;
  <img src="docs/images/phone-grid.webp" width="240" alt="The grid on an iPhone 15" />
  &nbsp;
  <img src="docs/images/phone-full-view.webp" width="240" alt="An image in the expanded view on an iPhone 15" />
</p>

</details>

<details>
<summary><strong>On a slow connection</strong></summary>

Until the first image arrives, the page shows a blurred preview of it that is built into the HTML (a 20px-wide image, under 200 bytes), so there's never a blank frame.

<p align="center">
  <img src="docs/images/phone-preview.webp" width="240" alt="The blurred preview shown while the first image loads" />
  &nbsp;
  <img src="docs/images/phone-slideshow.webp" width="240" alt="The first image once it has loaded" />
</p>

</details>

## Performance

Lighthouse 13.7, mobile (a mid-range phone on a throttled 4G connection), before and after the rebuild:

| | Old site | This site |
| --- | ---: | ---: |
| **Performance** | 74 | **100** |
| First Contentful Paint | 1.7 s | **0.9 s** |
| Largest Contentful Paint (the first image) | 10.9 s | **1.1 s** |
| Cumulative Layout Shift | 0.001 | **0** |
| Page weight | 6.17 MB | **0.32 MB** |
| Requests | 17 | 16 |
| **Accessibility** | 96 | **100** |
| **Agentic Browsing** (llms.txt) | – | **3/3** |
| SEO | 100 | 100 |

| One file | Old site | This site |
| --- | ---: | ---: |
| First image, on a phone | 1.9 MB PNG | **28 KB** AVIF |
| A typical image, on a phone | 2.8 MB PNG | **~41 KB** AVIF |
| A grid thumbnail | 2.8 MB PNG | **~8 KB** AVIF |
| Icon font (↗ and ‹) | 4.0 MB, from Google Fonts | **1.5 KB**, self-hosted subset |

<sub>December 9, 2026. Old site: median of 3 runs before the rebuild. This site: ai.sidhyatikku.com after the rebuild, with Accessibility, Agentic Browsing and layout shift from the build that adds the main landmark, the llms.txt links and the clock fix. Agentic Browsing wasn't measured on the old site. Best Practices is 77 locally because of Microsoft Clarity's third-party cookies (PageSpeed Insights scores it 100). PageSpeed Insights, which simulates the load on Google's servers, gives Performance 93–94: its estimate counts the Google Analytics script, which starts downloading alongside the first image, against the first paint.</sub>

## How it stays fast

| Optimization | What it does |
| --- | --- |
| **Right size per screen** | Every image is published at 320px up to its own width (capped at 3072px), and `srcset`/`sizes` let the browser pick the one that fits. |
| **AVIF first, WebP fallback** | 10-bit AVIF at quality 60 is 45% smaller than the WebP fallback across the site (163 MB vs 298 MB) and closer to the originals; browsers without AVIF get WebP. See [Choosing the image quality](#choosing-the-image-quality). |
| **Density cap on 3x phones** | Phones with 3x screens get ~2x images: the extra pixels aren't visible at arm's length but would double the bytes. |
| **Network-aware** | On Save-Data or 2G/3G connections, images drop to 1–1.5x and only the next slide is preloaded (next and previous otherwise). |
| **First image first** | It's rendered into the HTML with `fetchpriority="high"` and a blurred preview, and nothing competes with it: the neighbouring slides and Microsoft Clarity load after it. |
| **No half-drawn slides** | Each image is downloaded and decoded before it's swapped in; only the current image and its neighbours stay in memory. |
| **Lazy grid** | Thumbnails (~8 KB) load as they scroll into view, over each image's average colour. The old grid downloaded every full-size PNG at once. |
| **Tiny page** | CSS is inlined; the JavaScript is one 7 KB file (3 KB gzipped); fonts are self-hosted (IBM Plex Mono 300, 10 KB, and a 1.5 KB icon subset with just ↗ and ‹). |
| **No layout shift** | Image boxes have their sizes before they load, and the clocks' width is reserved before the script fills them in. |
| **Content-hashed file names** | Image and script names include a hash of their content, so a changed file always gets a new URL and nobody sees a stale mix after a deploy. |
| **Clean files** | The PNGs' embedded text (author, description, XMP) is stripped from every published image. |
| **Fast rebuilds** | Encoded images are cached between builds and keyed by content, so a push re-encodes only new or changed images. |

## Choosing the image quality

The settings weren't guessed. A sample of 25 images was encoded nine ways and compared with the original PNGs, at 1:1, paying most attention to smooth dark gradients, where AVIF and WebP band or block first.

![1:1 crops of three images as PNG, AVIF at quality 55, 60, 65 and 70, 10-bit AVIF at 60, and WebP at 80 and 85](docs/images/avif-quality-crops.webp)

| Setting | All 195 images, every width | Error in dark gradients ¹ | PSNR ² |
| --- | ---: | ---: | ---: |
| AVIF q55 | 130 MB | 0.958 | 42.0 dB |
| AVIF q60 | 161 MB | 0.929 | 42.9 dB |
| AVIF q65 | 182 MB | 0.900 | 43.3 dB |
| AVIF q70 | 226 MB | 0.871 | 44.3 dB |
| AVIF q55, 10-bit | 127 MB | 0.865 | 42.1 dB |
| **AVIF q60, 10-bit** ✅ | **158 MB** | **0.808** | **43.0 dB** |
| AVIF q65, 10-bit | 180 MB | 0.778 | 43.6 dB |
| WebP q80 | 215 MB | 1.030 | 41.7 dB |
| **WebP q85** ✅ (fallback) | **267 MB** | **0.968** | **42.4 dB** |

<sub>¹ Mean difference from the PNG in smooth dark areas, in 8-bit levels (lower is smoother), across the six test images that have them. ² Closeness to the PNG over the whole image (higher is closer). Sizes are projected from the 25-image sample.</sub>

- **10-bit AVIF at quality 60** has less banding in dark gradients than 8-bit AVIF at quality 70 while being ~30% smaller, so every image ships as 10-bit AVIF (checked in Chrome and with Safari's image decoder).
- **WebP at quality 85** for older browsers: at quality 80, dark skies showed visible blocks.
- Quality 55 started to smear fine texture, such as hair and fabric.

<details>
<summary><strong>Dark gradients, brightened to make banding visible</strong></summary>

The darkest crops of four images, brightened (×4.7 to ×7.7) so that banding and blocking show. Compare img_89's sky across the columns.

![Dark gradient crops, brightened, for each encoder setting](docs/images/avif-dark-gradients.webp)

</details>

## How it works

```mermaid
flowchart LR
  subgraph build["npm run build (locally or in GitHub Actions)"]
    PH["photos/<br/>195 originals, 1.1 GB"] --> SH["sharp<br/>AVIF + WebP × up to 8 widths<br/>blurred preview · average colour<br/>metadata stripped"]
    SH <--> CACHE[(".cache/images<br/>reused between builds")]
    SRC["src/<br/>HTML · CSS · JS · fonts"] --> ES["esbuild<br/>one 7 KB script<br/>CSS inlined"]
    PUB["public/<br/>404 · robots · llms · sitemap"]
  end
  SH --> DIST["dist/<br/>462 MB"]
  ES --> DIST
  PUB --> DIST
  DIST -->|deploy| PAGES[("GitHub Pages<br/>ai.sidhyatikku.com")]
  subgraph browser["In the browser"]
    HTML["index.html<br/>first image + image list"] --> PICK["responsive.js<br/>width for screen, density, network"]
    PICK --> SLIDE["Slideshow"]
    PICK --> GRID["Grid"]
    PICK --> FULL["Expanded view"]
  end
  PAGES --> HTML
```

1. **Originals.** `photos/` holds the full-resolution images. That folder and `photos.config.json` are all you edit to change the gallery.
2. **Encoding.** [`scripts/build.mjs`](scripts/build.mjs) uses [sharp](https://sharp.pixelplumbing.com/) to write every image as AVIF and WebP at each width up to its own, named by a hash of its content, along with a tiny blurred preview and its average colour. Embedded metadata is dropped.
3. **Caching.** Results go to `.cache/images`, keyed by the image and its settings, so later builds reuse them. Files that are no longer needed are pruned.
4. **The page.** The build inlines the CSS, bundles the JavaScript with [esbuild](https://esbuild.github.io/), writes the first image straight into the HTML, and adds the list of images (sizes, preview, colour) as JSON. `public/` is copied as-is.
5. **In the browser.** [`src/js/responsive.js`](src/js/responsive.js) works out which width each screen needs from its size, pixel density and connection, and [`src/js/main.js`](src/js/main.js) runs the slideshow, grid and expanded view.
6. **Deploy.** GitHub Actions restores the image cache, builds, saves the cache straight away (even if a later step fails) and publishes `dist/` to GitHub Pages.

## By the numbers

```mermaid
xychart-beta
  title "Average size of one image (KB)"
  x-axis ["Original PNG", "Old site PNG", "Retina laptop", "Phone", "Grid thumbnail"]
  y-axis "KB" 0 --> 6500
  bar [6206, 2830, 306, 41, 8]
```

```mermaid
pie showData
  title Image shapes
  "Landscape" : 118
  "Square" : 40
  "Portrait" : 37
```

```mermaid
pie showData
  title What's in dist/ (MB)
  "WebP fallbacks" : 298.2
  "AVIF" : 163.1
  "Page, fonts and icons" : 1.1
```

| | |
| --- | --- |
| Images | 195 |
| Published image files | 2,714 (1,357 AVIF + 1,357 WebP) |
| Most common original widths | 2912px (48), 2048px (39), 2464px (31), 2848px (23) |
| Site size | 462 MB, under the 950 MB limit the build enforces (GitHub Pages allows 1 GB) |
| First build | ~6 minutes on a 14-core Mac; 38½ minutes on GitHub's runner |
| Later builds | seconds, unless images change |

## Quick start

### Prerequisites

- **Node.js 20.9+**
- **npm**

### Run locally

```bash
git clone https://github.com/sidhyatikku/ai.git
cd ai
npm install
npm run dev
```

Open [http://localhost:4322](http://localhost:4322). The first build encodes every image (about 6 minutes on a 14-core Mac); later builds take seconds.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Build, serve at http://localhost:4322, and rebuild on changes |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the last build |

### Environment variables

| Variable | Default | Used for |
| --- | --- | --- |
| `PORT` | `4322` | The local server's port (the photography site uses 4321) |

Nothing else is needed: there are no API keys, and the analytics IDs are in [`src/index.html`](src/index.html).

## Adding or removing images

1. Drop the image into `photos/` (PNG, JPEG, WebP, AVIF or TIFF; any size). Full-resolution originals are best: each image is published up to its own width, capped at 3072px.
2. Commit and push to `main`.

GitHub Actions resizes and compresses it, then publishes the site. No code changes needed.
To take an image down without deleting it, add its filename to `hidden` in `photos.config.json`.

## Configuration

[`photos.config.json`](photos.config.json):

| Key | What it does |
| --- | --- |
| `first` | Image shown first on every visit (rendered into the page so it loads immediately). Remove it to pick a random opener on each deploy. |
| `shuffle` | Shuffle the remaining images on each visit (`true`) or keep them in filename order (`false`). |
| `hidden` | Filenames in `photos/` that are not published. |
| `images.widths` | Widths (px) generated for every image. Each image also gets its own full width, up to the largest of these. |
| `images.avif` / `images.webp` | Encoder settings: quality (0–100), effort (0–9 / 0–6), and for AVIF `bitdepth` (10-bit keeps dark gradients smooth). Changing these re-encodes every image on the next build. |

The build fails if `dist/` would exceed 950 MB (GitHub Pages sites must stay under 1 GB). It's 462 MB today.

### Adding an icon

`src/fonts/material-symbols-subset.woff2` holds only the icons the site uses. To add one, list every icon name alphabetically and re-download:

```bash
curl -s -A "Mozilla/5.0 Chrome/131" "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,200,0,-25&icon_names=chevron_left,north_east&display=block"
```

then download the `.woff2` URL in the response over that file.

## Deploy

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push to `main` (or by hand from the **Actions** tab): `npm ci`, restore the image cache, `npm run build`, save the cache, and publish `dist/` to GitHub Pages at [ai.sidhyatikku.com](https://ai.sidhyatikku.com).

The first build encoded every image in 38½ minutes. Later pushes reuse the cached images, so the build takes seconds unless images change (checking out the 1.1 GB of originals takes about 1½ minutes). The cache is saved right after the build, even if a later step fails, so a long encode is never lost.

One-time setup, in the repo's **Settings → Pages**:

1. Set **Source** to **GitHub Actions**. (With "Deploy from a branch", Pages would publish the repo root, which shows this README and drops the custom domain.)
2. Set **Custom domain** to `ai.sidhyatikku.com` and turn on **Enforce HTTPS**.

GitHub Pages caches files for 10 minutes. To check a new deploy, open a URL that has never been requested, such as the new `js/app.<hash>.js`, rather than adding `?nocache` to the page.

## Analytics events

All events go to GA4 (`G-K698KSCEP1`); `image_src` keeps the old `img/export/<file>.png` form so per-image reports stay continuous. Microsoft Clarity records sessions and loads after the page.

| Event | Params |
| --- | --- |
| `gallery_auto_advance` | `image_index`, `image_src` |
| `gallery_navigate` | `direction` (`previous`/`next`), `image_index`, `image_src`, `method` (`click`/`keyboard`), `context` (`slideshow`/`photo`) |
| `grid_image_click` | `image_index`, `image_src` (opens the expanded view) |
| `photo_view_close` | `image_index`, `image_src`, `method` (`back_button`/`escape`/`browser_back`) |
| `view_mode_change` | `mode` (`grid`/`slideshow`) |
| `grid_scroll_depth` | `percent` (25/50/75/100), once each per grid opening |
| `time_on_page` | `seconds` (30/60/120) |
| `page_visibility_change` | `state` |
| `outbound_link_click` | `link_url`, `link_text` |

## How it was tested

Before launch, the new site was checked against the old one with a Puppeteer harness (kept outside this repo):

- **19 devices**: 9 phone screens (6 phones, 3 of them also in landscape), 4 iPad screens, 5 laptops and desktops, and a portrait monitor. On each: the image width downloaded vs the size drawn, ‹ and images clear of the text, no horizontal scroll, grid scroll position and focus restored after the expanded view, and no console or network errors.
- **41 screen sizes** with the tallest (3:5) and widest images: at least 12px between any image and the nav text in the slideshow and the expanded view.
- **Slow networks** on an iPhone 15: Slow 3G and Fast 3G get 640px images with only the next one preloaded; an unthrottled connection gets 800px with both neighbours.
- **Every published image** (all 2,714) scanned for leftover metadata (EXIF, XMP, IPTC, comments): none.

## Project structure

```text
.
├── .github/workflows/
│   └── deploy.yml          # Build (with cached images) and deploy to GitHub Pages
├── docs/images/            # README screenshots and the image-quality comparison
├── photos/                 # The 195 originals: the only thing you need to touch
├── photos.config.json      # First image, shuffle, hidden images, widths and quality
├── public/                 # Copied as-is: CNAME, 404 (forwards old image links),
│                           #   robots.txt, llms.txt, sitemap.xml, favicons, share image
├── scripts/
│   ├── build.mjs           # Image pipeline and page build → dist/
│   ├── serve.mjs           # Local server for dist/ (port 4322)
│   └── threadpool.mjs      # Sizes Node's thread pool to the CPU so sharp uses every core
├── src/
│   ├── index.html          # Page template (the build fills in CSS, first image, data and JS)
│   ├── css/main.css        # Styles, inlined into the page
│   ├── fonts/              # IBM Plex Mono 300 and the two-icon Material Symbols subset
│   └── js/
│       ├── main.js         # Slideshow, grid, expanded view and analytics
│       ├── responsive.js   # Picks image widths for each screen and connection
│       └── time.js         # The five clocks
└── package.json
```

## About Sidhya Tikku

Sidhya Tikku is an award-winning Creative Technologist based in New York City. He graduated from **Parsons School of Design** with a degree in Communication Design and also attended **Cornell Tech** for Product Strategy and Management. He works at the intersection of design, product, AI, data, strategy, and marketing — bridging the technical and the creative.

Outside of work, Sidhya runs, shoots film, cooks, follows Formula 1, and plays soccer.

## Links

| | |
|---|---|
| Website | [sidhyatikku.com](https://sidhyatikku.com) |
| AI Gallery | [ai.sidhyatikku.com](https://ai.sidhyatikku.com) |
| LinkedIn | [linkedin.com/in/sidhyatikku](https://www.linkedin.com/in/sidhyatikku) |
| X (Twitter) | [x.com/sidhyatikku](https://x.com/sidhyatikku) |
| Email | [mail@sidhyatikku.com](mailto:mail@sidhyatikku.com) |

---

<div align="center">
<sub>Built and maintained by Sidhya Tikku. All AI-generated images are synthetic works.</sub>
</div>
