import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_URL,
} from "../../lib/site";

/**
 * Organization + WebSite JSON-LD using only verified fields.
 * Contact points, addresses, ratings, and unverified social profiles omitted.
 */
export function JsonLd() {
  const logoUrl = absoluteUrl(SITE_LOGO_PATH);

  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    description: SITE_DESCRIPTION,
    // Verified social entry from the previous live site audit (BRAND_AUDIT.md).
    sameAs: ["https://linktr.ee/endlesslygreene"],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    inLanguage: "en-US",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
