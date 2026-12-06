/**
 * Canonical production site configuration for metadata, robots, sitemap,
 * and structured data. Only verified business facts belong here.
 */
export const SITE_URL = "https://www.endlesslygreene.com";
export const SITE_NAME = "EndlesslyGreene";
export const SITE_TITLE = "EndlesslyGreene | Web Design for Contractors";
export const SITE_DESCRIPTION =
  "Professional website design, development, hosting and maintenance for contractors and home-service businesses. Explore our work.";
export const SITE_CONTACT_EMAIL = "info@endlesslygreene.com";

/**
 * Shown on Privacy and Terms until production publish, then replace with
 * the calendar date of that deploy.
 */
export const LEGAL_EFFECTIVE_DATE_DISPLAY = "December 6, 2026";

/**
 * Business posture for legal copy. EndlesslyGreene is an independently
 * operated, unregistered web design brand. Do not describe it as an LLC,
 * corporation, or registered DBA.
 */
export const LEGAL_ENTITY_DESCRIPTION =
  "an independently operated, unregistered web design brand";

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
