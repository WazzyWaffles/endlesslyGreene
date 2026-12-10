import { absoluteUrl, SITE_NAME, SITE_URL } from "../../lib/site";

type PageJsonLdProps = {
  path: string;
  name: string;
  description: string;
};

/**
 * WebPage + BreadcrumbList for interior routes.
 * Uses only the page title/description already shown to visitors.
 * Does not emit a competing homepage WebPage entity.
 */
export function PageJsonLd({ path, name, description }: PageJsonLdProps) {
  const url = absoluteUrl(path);

  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-US",
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: SITE_NAME,
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: url,
      },
    ],
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [webpage, breadcrumb],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
