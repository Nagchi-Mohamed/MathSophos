const DEFAULT_SITE_URL = "https://nagchimath.vercel.app";

/**
 * Returns the canonical public origin for SEO metadata, sitemaps, and links.
 * Automatically upgrades legacy MathSophos / Cloud Run placeholder URLs to
 * the active Nagchi Math Academy domain while still honoring future custom domains.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!raw || /math-sophos|run\.app|localhost/i.test(raw)) {
    return DEFAULT_SITE_URL;
  }
  return raw.replace(/\/+$/, "");
}
