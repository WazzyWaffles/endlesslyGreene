import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/hosting-maintenance-explained";
const title = "Website hosting and maintenance explained";
const description =
  "A plain explanation of website hosting and maintenance for contractors — what you are paying for, and what still sits outside a care plan.";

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

export default function HostingExplainedPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Hosting is where the site lives. Maintenance is the ongoing work that
        keeps it healthy. Contractors do not need to become system administrators
        — but it helps to know what those words cover.
      </p>

      <section className={styles.section}>
        <h2>Hosting</h2>
        <p>
          Hosting provides the servers, HTTPS, and deployment environment that
          make the public site reachable. Good hosting is boring on purpose:
          stable, secure, and fast enough that customers never think about it.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Maintenance</h2>
        <p>
          Maintenance covers updates, fixes, and technical attention after launch
          — the difference between a site that ages gracefully and one that
          quietly breaks. It is not unlimited redesign, ads management, or a
          ranking guarantee.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Ownership</h2>
        <p>
          You should understand who controls domains, DNS, and the production
          project. If email already runs on the same domain, hosting changes must
          respect that setup — including Google Workspace configurations.
        </p>
        <p>
          EndlesslyGreene offers{" "}
          <Link href="/services/hosting-maintenance">hosting &amp; maintenance</Link>{" "}
          alongside design and development.{" "}
          <Link href="/#contact">Ask what a care plan would include</Link> for
          your site.
        </p>
      </section>
    </ContentShell>
  );
}
