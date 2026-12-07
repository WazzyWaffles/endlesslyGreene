import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/contractor-web-design";
const title = "Contractor web design";
const description =
  "Website design for contractors and home-service businesses — clear structure, credible presentation, and layouts built for real service work.";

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

export default function ContractorWebDesignPage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        EndlesslyGreene designs websites exclusively for contractors and
        home-service businesses. The goal is simple: help owners look as
        capable online as they are on the job — without clutter, gimmicks, or
        generic templates that could belong to any trade.
      </p>

      <section className={styles.section}>
        <h2>What “contractor-ready” means</h2>
        <p>
          A contractor website has to do more than look polished. It should make
          services easy to understand, show the quality of the work, and give a
          homeowner a clear next step. That usually means:
        </p>
        <ul>
          <li>A focused homepage that states who you serve and what you do</li>
          <li>Service pages or sections that match how customers search</li>
          <li>Project photography and proof presented with restraint</li>
          <li>Mobile layouts that stay readable on a jobsite or a couch</li>
          <li>Contact paths that are obvious without shouting</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>How we approach design</h2>
        <p>
          We start from your business — trade, service area language, and the
          kind of jobs you want more of — then build a visual system and page
          structure around that. Custom design, not a swapped logo on a stock
          theme.
        </p>
        <p>
          Deliverables typically include the visual direction, homepage and key
          interior layouts, and the assets needed for development. Development,
          hosting, and maintenance can continue under the same partnership when
          you want a single owner for the full site lifecycle.
        </p>
      </section>

      <section className={styles.section}>
        <h2>See the direction</h2>
        <p>
          Browse our{" "}
          <Link href="/#work">homepage design concepts</Link> for architecture,
          plumbing, and landscape examples, or read related notes on{" "}
          <Link href="/services/website-development">development</Link> and{" "}
          <Link href="/services/website-redesign">redesign</Link>.
        </p>
        <p>
          <Link href="/#contact">Get in touch</Link> when you want a site that
          represents your business with the same care you put into the work.
        </p>
      </section>
    </ContentShell>
  );
}
