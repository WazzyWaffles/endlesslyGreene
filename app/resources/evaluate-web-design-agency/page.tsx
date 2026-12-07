import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/evaluate-web-design-agency";
const title = "How to evaluate a web design agency";
const description =
  "Practical criteria for contractors evaluating a web design agency — specialization, process clarity, ownership, and honest limits.";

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

export default function EvaluateAgencyPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Choosing a web partner is easier when you ignore buzzwords and look for
        fit, clarity, and accountability.
      </p>

      <section className={styles.section}>
        <h2>Questions worth asking</h2>
        <ul>
          <li>Do they understand home-service businesses, or only generic local SEO pitches?</li>
          <li>Can they show design quality you would be proud to send to a customer?</li>
          <li>Who owns the domain, codebase, and content after launch?</li>
          <li>What happens when you need a change six months later?</li>
          <li>Are rankings promised as a product, or treated as an outcome of useful work?</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Green flags</h2>
        <p>
          Clear scope, honest limits, readable process, and examples that look
          intentional. Specialization in contractors is a plus when it shows up in
          the work — not only in ads.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How EndlesslyGreene fits</h2>
        <p>
          We are an independent web design studio focused on contractors and
          home-service businesses. Review the{" "}
          <Link href="/#work">homepage concepts</Link>,{" "}
          <Link href="/services/contractor-web-design">services</Link>, and{" "}
          <Link href="/resources">resources</Link>, then{" "}
          <Link href="/#contact">reach out</Link> if the fit feels right.
        </p>
      </section>
    </ContentShell>
  );
}
