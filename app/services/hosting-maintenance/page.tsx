import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/hosting-maintenance";
const title = "Hosting & maintenance";
const description =
  "Reliable website hosting, updates, and technical support for contractors who want their site cared for after launch.";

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

export default function HostingMaintenancePage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        A finished website still needs somewhere stable to live and someone
        accountable when something breaks. EndlesslyGreene provides hosting and
        ongoing maintenance so contractor sites stay available, updated, and
        workable long after launch day.
      </p>

      <section className={styles.section}>
        <h2>What hosting &amp; maintenance typically include</h2>
        <ul>
          <li>Production hosting on a modern deployment platform</li>
          <li>HTTPS, uptime monitoring awareness, and routine health checks</li>
          <li>Dependency and platform updates when the stack requires them</li>
          <li>Small content or layout fixes that keep the site accurate</li>
          <li>A clear point of contact for technical issues</li>
        </ul>
        <p>
          For a plain-language overview aimed at owners, read{" "}
          <Link href="/resources/hosting-maintenance-explained">
            hosting and maintenance explained
          </Link>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2>What it is not</h2>
        <ul>
          <li>Not a substitute for paid advertising management</li>
          <li>Not unlimited redesign work under a maintenance label</li>
          <li>Not a promise of specific search rankings</li>
        </ul>
        <p>
          Larger design or feature expansions are scoped separately — usually
          through{" "}
          <Link href="/services/contractor-web-design">design</Link>,{" "}
          <Link href="/services/website-development">development</Link>, or{" "}
          <Link href="/services/website-redesign">redesign</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Built for owners who are busy</h2>
        <p>
          Most contractors should not have to become part-time web admins.
          Maintenance exists so the site remains a dependable business asset
          while you stay focused on projects.
        </p>
        <p>
          <Link href="/#contact">Ask about hosting and care</Link> for a new or
          existing EndlesslyGreene site.
        </p>
      </section>
    </ContentShell>
  );
}
