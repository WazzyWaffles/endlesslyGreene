import {
  absoluteUrl,
  SITE_CONTACT_EMAIL,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_URL,
} from "../../lib/site";

/**
 * Organization + WebSite JSON-LD using only verified, visitor-visible facts.
 * No fabricated address, ratings, awards, or client relationships.
 */
export function JsonLd() {
  const logoUrl = absoluteUrl(SITE_LOGO_PATH);

  // Names and descriptions match the homepage Services section verbatim.
  const services = [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-website-design`,
      name: "Website design",
      description:
        "Custom designs that reflect your business, your brand, and the quality of your work.",
      provider: { "@id": `${SITE_URL}/#organization` },
      audience: {
        "@type": "Audience",
        audienceType: "Contractors and home-service businesses",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-website-development`,
      name: "Website development",
      description:
        "Fast, responsive websites built to perform across every device.",
      provider: { "@id": `${SITE_URL}/#organization` },
      audience: {
        "@type": "Audience",
        audienceType: "Contractors and home-service businesses",
      },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-hosting-maintenance`,
      name: "Hosting & maintenance",
      description:
        "Reliable hosting, ongoing updates, and technical support to keep your website running smoothly.",
      provider: { "@id": `${SITE_URL}/#organization` },
      audience: {
        "@type": "Audience",
        audienceType: "Contractors and home-service businesses",
      },
    },
  ];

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
      "Website design for contractors",
      "Website development for home-service businesses",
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

  const webpage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: absoluteUrl("/"),
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    inLanguage: "en-US",
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [organization, website, webpage, ...services],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
