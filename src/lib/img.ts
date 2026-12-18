// Serve images through Next.js image optimization (resized WebP, cached on the CDN),
// so big uploads (2–3 MB PNGs) reach the browser as ~50–200 KB files.

const SUPABASE_HOST = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").host;
  } catch {
    return "";
  }
})();

// Must be one of Next's default image widths.
const WIDTHS = [128, 256, 384, 640, 828, 1080, 1200, 1920] as const;
type Width = (typeof WIDTHS)[number];

function optimizable(url: string) {
  if (url.startsWith("/") && !url.startsWith("//")) return !url.endsWith(".svg");
  try {
    return SUPABASE_HOST !== "" && new URL(url).host === SUPABASE_HOST;
  } catch {
    return false;
  }
}

/** URL of the image resized to `w` pixels wide (unchanged for blob:, data: and other hosts). */
export function imgUrl(url: string | null | undefined, w: Width, q = 75): string {
  if (!url) return "";
  if (!optimizable(url)) return url;
  return `/_next/image?url=${encodeURIComponent(url)}&w=${w}&q=${q}`;
}

/** srcSet for responsive images, from `min` up to `max` width. */
export function imgSrcSet(url: string | null | undefined, max: Width, min: Width = 256): string | undefined {
  if (!url || !optimizable(url)) return undefined;
  return WIDTHS.filter((w) => w >= min && w <= max)
    .map((w) => `${imgUrl(url, w)} ${w}w`)
    .join(", ");
}
