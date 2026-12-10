/**
 * Public content routes for sitemap, footer, and section navigation.
 * Keep in sync with pages under app/services, app/industries, app/resources, app/work.
 */

export type ContentLink = {
  href: string;
  label: string;
};

export const SERVICE_LINKS: ContentLink[] = [
  {
    href: "/services/contractor-web-design",
    label: "Contractor web design",
  },
  {
    href: "/services/website-development",
    label: "Website development",
  },
  {
    href: "/services/website-redesign",
    label: "Website redesign",
  },
  {
    href: "/services/hosting-maintenance",
    label: "Hosting & maintenance",
  },
];

export const INDUSTRY_LINKS: ContentLink[] = [
  { href: "/industries/roofing", label: "Roofing" },
  { href: "/industries/hvac", label: "HVAC" },
  { href: "/industries/remodeling", label: "Remodeling" },
  { href: "/industries/plumbing", label: "Plumbing" },
  { href: "/industries/landscaping", label: "Landscaping" },
  { href: "/industries/construction", label: "Construction & architecture" },
];

/** Short labels for section nav; page H1s stay descriptive. */
export const RESOURCE_LINKS: ContentLink[] = [
  {
    href: "/resources/best-contractor-websites",
    label: "Best contractor websites",
  },
  {
    href: "/resources/website-redesign-cost",
    label: "Redesign cost",
  },
  {
    href: "/resources/website-maintenance-cost",
    label: "Maintenance cost",
  },
  {
    href: "/resources/custom-vs-template",
    label: "Custom vs template",
  },
  {
    href: "/resources/professional-contractor-website",
    label: "Professional sites",
  },
  {
    href: "/resources/common-contractor-website-mistakes",
    label: "Common mistakes",
  },
  {
    href: "/resources/redesign-vs-rebuild",
    label: "Redesign vs rebuild",
  },
  {
    href: "/resources/hosting-maintenance-explained",
    label: "Hosting explained",
  },
  {
    href: "/resources/evaluate-web-design-agency",
    label: "Evaluate an agency",
  },
];

export const WORK_LINKS: ContentLink[] = [
  { href: "/work/atelier", label: "Atelier (concept)" },
  { href: "/work/hart-copper", label: "Hart & Copper (concept)" },
  { href: "/work/groundwork", label: "Groundwork (concept)" },
];

/** All indexable content URLs excluding legal + homepage. */
export const INDEXABLE_CONTENT_PATHS: string[] = [
  ...SERVICE_LINKS.map((l) => l.href),
  ...INDUSTRY_LINKS.map((l) => l.href),
  "/resources",
  ...RESOURCE_LINKS.map((l) => l.href),
  ...WORK_LINKS.map((l) => l.href),
];
