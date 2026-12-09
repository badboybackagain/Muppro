/**
 * Resolves the deployment origin dynamically from environment variables
 * so no retreat domain is hardcoded in source files.
 *
 * Set NEXT_PUBLIC_SITE_URL (or SITE_URL) to the retreat's live HTTPS domain
 * before running a production build (do NOT use muppra.com, which is the
 * separate Ayurvedic hospital website).
 */
export function getSiteUrl(): string | null {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    process.env.URL ||
    process.env.CF_PAGES_URL ||
    "";

  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return null;

  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/**
 * Ensures production builds fail fast with a clear error if NEXT_PUBLIC_SITE_URL
 * is missing, rather than emitting invalid relative URLs in sitemap.xml or robots.txt.
 * Local development (`next dev`) continues working normally without it.
 */
export function requireProductionSiteUrl(): string | null {
  const siteUrl = getSiteUrl();
  if (!siteUrl && process.env.NODE_ENV === "production") {
    throw new Error(
      "Production build requires NEXT_PUBLIC_SITE_URL (e.g., https://retreat.yourdomain.com — not muppra.com) so sitemap.xml, robots.txt, canonical URLs, and schema markup use absolute URLs. Local development (`npm run dev`) works normally without it."
    );
  }
  return siteUrl;
}
