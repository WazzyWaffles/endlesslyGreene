import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/professional-contractor-website";
const title = "What makes a professional contractor website";
const description =
  "The traits of a professional contractor website: clarity, proof, mobile usability, and a contact path that matches how homeowners decide.";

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

export default function ProfessionalContractorWebsitePage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        A professional contractor website does not need to be loud. It needs to
        answer the questions a careful homeowner asks before they call: who you
        are, what you do well, what the work looks like, and how to reach you.
      </p>

      <section className={styles.section}>
        <h2>Clarity first</h2>
        <p>
          Lead with the trade and the customers you serve. Avoid vague slogans
          that could sit on any local business site. Name services the way
          customers describe them, and keep the first screen useful on a phone.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Proof without clutter</h2>
        <p>
          Project photography, tidy service explanations, and honest process notes
          beat dense testimonial walls or unverifiable claims. Show the quality of
          the work; do not invent metrics.
        </p>
      </section>

      <section className={styles.section}>
        <h2>A usable next step</h2>
        <p>
          Contact should be obvious: phone, form, or both — without trapping
          visitors in pop-ups. If you also care about long-term care of the site,
          read{" "}
          <Link href="/resources/hosting-maintenance-explained">
            hosting and maintenance explained
          </Link>
          .
        </p>
        <p>
          EndlesslyGreene builds toward this standard through{" "}
          <Link href="/services/contractor-web-design">contractor web design</Link>
          . <Link href="/#contact">Get in touch</Link> if you want help applying
          it to your business.
        </p>
      </section>
    </ContentShell>
  );
}
