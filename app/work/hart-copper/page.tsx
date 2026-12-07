import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/work/hart-copper";
const title = "Hart & Copper — plumbing website concept";
const description =
  "Hart & Copper is an independent plumbing website concept by EndlesslyGreene — refined identity, typography, and mobile-ready presentation.";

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

export default function HartCopperWorkPage() {
  return (
    <ContentShell section="work" kicker="Work" title={title} currentPath={path}>
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.meta}>Independent design concept — not a client project</p>
      <p className={styles.lede}>
        Hart &amp; Copper demonstrates how a plumbing brand can feel refined and
        trustworthy: disciplined typography, warm material cues, and a layout that
        stays polished on mobile.
      </p>

      <section className={styles.section}>
        <h2>Concept notes</h2>
        <ul>
          <li>Industry: Plumbing</li>
          <li>Classification: Website design concept</li>
          <li>Focus: Visual identity, typography, mobile-ready experience</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Related</h2>
        <p>
          <Link href="/industries/plumbing">Plumbing websites</Link>
          {" · "}
          <Link href="/#work">All homepage work</Link>
          {" · "}
          <Link href="/#contact">Contact</Link>
        </p>
      </section>
    </ContentShell>
  );
}
