// Responsive-image helpers shared by the build script (which renders the first
// photo straight into index.html) and the browser (which renders the rest).
// Keeping one copy guarantees both pick the exact same file, so nothing is
// downloaded twice.

export const IMG_DIR = 'img/photos/';

// Phones are 2.6–3x pixel density, but past ~2x the extra detail is invisible
// at arm's length while costing ~2x the bytes. On those screens we tell the
// browser the image is drawn 30% smaller, which caps the effective density at
// ~2x. (-webkit-min-device-pixel-ratio is understood by every modern browser.)
const DENSE_SCREEN = '(-webkit-min-device-pixel-ratio: 2.5)';
const DENSE_SCALE = 0.7;

// Every configured width below the photo's largest size, plus that size.
export function tiers(photo, widths) {
  return widths.filter((w) => w < photo.w).concat(photo.w);
}

export function variantUrl(photo, width, format) {
  return `${IMG_DIR}${photo.n}-${width}.${format}`;
}

export function srcset(photo, widths, format) {
  return tiers(photo, widths)
    .map((w) => `${variantUrl(photo, w, format)} ${w}w`)
    .join(', ');
}

// The slideshow box is at most 92vw wide and 90vh tall (see main.css), and the
// photo is fitted inside it, so it is drawn min(92vw, 90vh × aspect) wide.
// `scale` < 1 is used on slow / data-saver connections to cap density further.
export function slideSizes(photo, scale = 1) {
  const aspect = photo.w / photo.h;
  const drawn = `min(92vw, ${Math.round(90 * aspect)}vh)`;
  if (scale < 1) return `calc(${drawn} * ${scale.toFixed(3)})`;
  return `${DENSE_SCREEN} calc(${drawn} * ${DENSE_SCALE}), ${drawn}`;
}

// Grid columns come out at roughly 20–22vw on every screen size.
export function gridSizes(scale = 1) {
  if (scale < 1) return `calc(22vw * ${scale.toFixed(3)})`;
  return `${DENSE_SCREEN} ${Math.round(22 * DENSE_SCALE)}vw, 22vw`;
}
