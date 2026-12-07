import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/website-redesign";
const title = "Website redesign";
const description =
  "Contractor website redesign when an existing site looks dated, confuses visitors, or no longer matches the quality of your work.";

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

export default function WebsiteRedesignPage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Many contractors already have a website — just not one they are proud to
        send. Redesign is for businesses that need a clearer story, stronger
        visuals, and a modern build without pretending the past never existed.
      </p>

      <section className={styles.section}>
        <h2>When redesign is the right move</h2>
        <ul>
          <li>The site looks older than your recent projects</li>
          <li>Services are hard to find or written for an old offer mix</li>
          <li>Mobile experience feels broken or cramped</li>
          <li>You cannot update content without calling a stranger</li>
          <li>Branding on the site no longer matches trucks, uniforms, or print</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Redesign vs rebuild</h2>
        <p>
          Sometimes the visual layer can be renewed while keeping useful URLs and
          content. Other times the underlying structure is too fragile, and a
          clean rebuild is faster and safer. We recommend based on the site you
          have — not a one-size slogan. For a deeper comparison, see{" "}
          <Link href="/resources/redesign-vs-rebuild">redesign vs rebuild</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Migration concerns we plan for</h2>
        <ul>
          <li>Redirects so old links do not dead-end</li>
          <li>Preserving pages that still earn attention, when they deserve it</li>
          <li>Replacing thin or misleading copy with accurate service language</li>
          <li>Launch timing that fits your busy season when possible</li>
        </ul>
        <p>
          Redesign work usually includes{" "}
          <Link href="/services/contractor-web-design">design</Link> and{" "}
          <Link href="/services/website-development">development</Link>, with
          optional{" "}
          <Link href="/services/hosting-maintenance">hosting and maintenance</Link>{" "}
          afterward.
        </p>
        <p>
          <Link href="/#contact">Start a redesign conversation</Link> when you
          are ready for a site that keeps up with the business.
        </p>
      </section>
    </ContentShell>
  );
}
