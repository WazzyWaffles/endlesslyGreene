/**
 * Canonical production site configuration for metadata, robots, sitemap,
 * and structured data. Only verified business facts belong here.
 */
export const SITE_URL = "https://www.endlesslygreene.com";
export const SITE_NAME = "EndlesslyGreene";
export const SITE_TITLE = "EndlesslyGreene | Web Design for Contractors";
export const SITE_DESCRIPTION =
  "Professional website design, development, hosting and maintenance for contractors and home-service businesses. Explore our work.";

/** Absolute logo URL used in Organization JSON-LD. */
export const SITE_LOGO_PATH = "/brand/logo-dark.png";

/**
 * Index only on the production Vercel deployment.
 * Preview, development, and non-Vercel local production builds stay noindex.
 */
export function isProductionIndexingEnabled(): boolean {
  return process.env.VERCEL_ENV === "production";
}

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
