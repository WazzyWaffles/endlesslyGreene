import type { Metadata } from "next";

/**
 * Canonical production site configuration for metadata, robots, sitemap,
 * and structured data. Only verified business facts belong here.
 */
export const SITE_URL = "https://www.endlesslygreene.com";
export const SITE_NAME = "EndlesslyGreene";
/** Homepage primary title — contractor website design cluster (KEYWORD_MAPPING v2). */
export const SITE_TITLE = "Premium Contractor Website Design | EndlesslyGreene";
/** Homepage meta description — trimmed to preferred 140–155 character range. */
export const SITE_DESCRIPTION =
  "EndlesslyGreene designs custom websites for contractors, roofing, HVAC and remodeling businesses. Build credibility with professional web design.";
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

/**
 * Absolute URL for a site path.
 * Matches Next.js metadata canonical resolution (no trailing slash).
 */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

/** Path-only canonical form used in Metadata.alternates.canonical. */
export function canonicalPath(path = "/"): string {
  if (!path || path === "/") return "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.replace(/\/+$/, "") || "/";
}

type PageSocialInput = {
  title: string;
  description: string;
  path?: string;
};

/** Shared social image alt (matches app/opengraph-image.alt.txt). */
export const SITE_OG_IMAGE_ALT =
  "EndlesslyGreene — web design for contractors, with desktop and mobile website artwork";

/**
 * Page-level Open Graph + Twitter overrides so interior routes do not inherit
 * the homepage social title/URL. Images are set explicitly because defining
 * openGraph on a page can drop App Router file-convention images.
 */
export function pageSocialMetadata({
  title,
  description,
  path = "/",
}: PageSocialInput): Pick<Metadata, "openGraph" | "twitter"> {
  const url = canonicalPath(path);
  const images = [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: SITE_OG_IMAGE_ALT,
    },
  ];
  return {
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/twitter-image.png"],
    },
  };
}
