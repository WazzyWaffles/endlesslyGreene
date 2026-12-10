import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../components/content/ContentShell";
import { PageJsonLd } from "../components/PageJsonLd";
import { RESOURCE_LINKS } from "../../lib/content-routes";
import { pageSocialMetadata } from "../../lib/site";

const path = "/resources";
const title = "Resources for contractors";
const description =
  "Practical guides on contractor websites — what makes a strong site, common mistakes, redesign choices, hosting, and how to evaluate an agency.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  ...pageSocialMetadata({
    title: `${title} | EndlesslyGreene`,
    description,
    path,
  }),
};

const RESOURCE_TITLES: Record<string, string> = {
  "/resources/best-contractor-websites":
    "What makes the best contractor websites",
  "/resources/website-redesign-cost":
    "Website redesign cost: what drives the price",
  "/resources/website-maintenance-cost":
    "How much does website maintenance cost?",
  "/resources/custom-vs-template":
    "Custom website vs template: a practical comparison",
  "/resources/professional-contractor-website":
    "What makes a professional contractor website",
  "/resources/common-contractor-website-mistakes":
    "Common contractor website mistakes",
  "/resources/redesign-vs-rebuild": "Website redesign versus building from scratch",
  "/resources/hosting-maintenance-explained":
    "Website hosting and maintenance explained",
  "/resources/evaluate-web-design-agency":
    "How to evaluate a web design agency",
};

export default function ResourcesIndexPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Short, practical reading for contractors and home-service owners who want
        a clearer website — written by EndlesslyGreene without ranking promises or
        generic filler.
      </p>

      <section className={styles.section}>
        <h2>Guides</h2>
        <ul>
          {RESOURCE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                {RESOURCE_TITLES[item.href] ?? item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Services</h2>
        <p>
          When you are ready for hands-on help, see{" "}
          <Link href="/services/contractor-web-design">web design</Link>,{" "}
          <Link href="/services/website-development">development</Link>,{" "}
          <Link href="/services/website-redesign">redesign</Link>, and{" "}
          <Link href="/services/hosting-maintenance">hosting &amp; maintenance</Link>
          .
        </p>
      </section>
    </ContentShell>
  );
}
