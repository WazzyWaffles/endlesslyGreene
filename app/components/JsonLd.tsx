import { HOME_SERVICES } from "../../lib/home-content";
import {
  absoluteUrl,
  SITE_CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_URL,
} from "../../lib/site";

/**
 * Sitewide Organization + WebSite + Service graph.
 * Homepage WebPage / FAQPage live only on `/` via HomeJsonLd.
 * No fabricated address, ratings, awards, or client relationships.
 */
export function JsonLd() {
  const logoUrl = absoluteUrl(SITE_LOGO_PATH);

  const services = HOME_SERVICES.map((service) => ({
    "@type": "Service" as const,
    "@id": `${SITE_URL}/#service-${service.id}`,
    name: service.name,
    description: service.description,
    url: absoluteUrl(service.path),
    provider: { "@id": `${SITE_URL}/#organization` },
    audience: {
      "@type": "Audience" as const,
      audienceType: "Contractors and home-service businesses",
    },
  }));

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
    email: SITE_CONTACT_EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONTACT_EMAIL,
      contactType: "customer support",
      availableLanguage: ["English"],
    },
    // Verified social entry from the previous live site audit (BRAND_AUDIT.md).
    sameAs: ["https://linktr.ee/endlesslygreene"],
    knowsAbout: [
      "Contractor website design",
      "Custom website design for contractors",
      "Website development for home-service businesses",
      "Website redesign services",
      "Website hosting and maintenance",
    ],
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@id": service["@id"] },
    })),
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
    "@graph": [organization, website, ...services],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
