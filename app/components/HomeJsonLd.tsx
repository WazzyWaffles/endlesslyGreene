import { HOME_FAQS } from "../../lib/home-content";
import {
  absoluteUrl,
  SITE_DESCRIPTION,
  SITE_LOGO_PATH,
  SITE_TITLE,
  SITE_URL,
} from "../../lib/site";

/**
 * Homepage-only WebPage + FAQPage.
 * FAQ answers must match visible homepage FAQ copy exactly.
 */
export function HomeJsonLd() {
  const logoUrl = absoluteUrl(SITE_LOGO_PATH);

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    url: absoluteUrl("/"),
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: absoluteUrl("/"),
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    mainEntity: { "@id": `${SITE_URL}/#faq` },
    inLanguage: "en-US",
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [webpage, faqPage],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
