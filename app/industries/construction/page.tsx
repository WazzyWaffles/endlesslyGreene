import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/industries/construction";
const title = "Construction & architecture websites";
const description =
  "Website design for construction and architecture-led firms — structured services, premium project presentation, and credible digital presence.";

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

export default function ConstructionIndustryPage() {
  return (
    <ContentShell
      section="industries"
      kicker="Industries"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Construction and architecture websites have to carry authority. Project
        work is often complex, budgets are significant, and visitors compare
        professionalism as carefully as they compare portfolios.
      </p>

      <section className={styles.section}>
        <h2>What these sites should make clear</h2>
        <ul>
          <li>The type of projects you want next — not every job you have ever done</li>
          <li>How services are organized for homeowners or commercial clients</li>
          <li>Process and communication expectations at a high level</li>
          <li>Visual quality that matches the built work</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Design concept: Atelier</h2>
        <p>
          Our{" "}
          <Link href="/work/atelier">Atelier concept</Link> is an architectural
          website direction with premium photography, structured services, and a
          responsive layout also featured in the homepage hero. It is an
          independent design concept, not a live client engagement.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Related services</h2>
        <p>
          See{" "}
          <Link href="/services/contractor-web-design">contractor web design</Link>
          ,{" "}
          <Link href="/services/website-development">development</Link>, and{" "}
          <Link href="/services/website-redesign">redesign</Link>, or{" "}
          <Link href="/#contact">contact us</Link> to discuss a construction or
          architecture site.
        </p>
      </section>
    </ContentShell>
  );
}
