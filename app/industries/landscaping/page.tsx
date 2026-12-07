import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/industries/landscaping";
const title = "Landscaping website design";
const description =
  "Website design for landscaping and outdoor service businesses — atmosphere, project clarity, and responsive presentation of outdoor work.";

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

export default function LandscapingIndustryPage() {
  return (
    <ContentShell
      section="industries"
      kicker="Industries"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Landscaping sells through feeling and proof. Visitors should sense the
        quality of outdoor spaces you create, understand the services you offer,
        and trust that the team behind the site can deliver on a real property.
      </p>

      <section className={styles.section}>
        <h2>Priorities for landscape company sites</h2>
        <ul>
          <li>Photography that carries atmosphere without slowing the page</li>
          <li>Service clarity for design, maintenance, hardscape, or installs</li>
          <li>Seasonal or project storytelling that stays organized</li>
          <li>Mobile layouts that still showcase wide outdoor imagery</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Design concept: Groundwork</h2>
        <p>
          The{" "}
          <Link href="/work/groundwork">Groundwork concept</Link> focuses on
          atmosphere, clarity, and a responsive presentation of outdoor project
          work. It is an independent design concept created by EndlesslyGreene —
          not a commissioned client project.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Related services</h2>
        <p>
          Explore{" "}
          <Link href="/services/contractor-web-design">contractor web design</Link>{" "}
          and{" "}
          <Link href="/services/website-development">development</Link>, or{" "}
          <Link href="/#contact">get in touch</Link> about a landscaping site
          that matches the work you leave behind.
        </p>
      </section>
    </ContentShell>
  );
}
