import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/industries/plumbing";
const title = "Plumbing website design";
const description =
  "Website design direction for plumbing companies — clear services, trustworthy presentation, and mobile-ready layouts for home-service customers.";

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

export default function PlumbingIndustryPage() {
  return (
    <ContentShell
      section="industries"
      kicker="Industries"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Plumbing customers need to know you are licensed, reachable, and capable
        of the job in front of them. A plumbing website should make service
        categories obvious, show craftsmanship without clutter, and work cleanly
        on a phone when a pipe will not wait.
      </p>

      <section className={styles.section}>
        <h2>What plumbing sites need to communicate</h2>
        <ul>
          <li>Residential vs commercial focus, when both apply</li>
          <li>Service lines that match how people describe problems</li>
          <li>Proof of quality through project imagery and clear writing</li>
          <li>Contact and service-area expectations without burying the form</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Design concept: Hart &amp; Copper</h2>
        <p>
          Our{" "}
          <Link href="/work/hart-copper">Hart &amp; Copper concept</Link> explores
          a refined plumbing brand with considered typography and a polished
          mobile presentation. It is an independent design concept — not a live
          client case study — created to show how a plumbing company can look
          premium without feeling cold.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Related services</h2>
        <p>
          Start with{" "}
          <Link href="/services/contractor-web-design">contractor web design</Link>
          , continue through{" "}
          <Link href="/services/website-development">development</Link>, or{" "}
          <Link href="/services/website-redesign">redesign</Link> an existing
          plumbing site.{" "}
          <Link href="/#contact">Contact EndlesslyGreene</Link> to talk through
          your trade and goals.
        </p>
      </section>
    </ContentShell>
  );
}
