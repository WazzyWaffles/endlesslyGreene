import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/work/groundwork";
const title = "Groundwork — landscape website concept";
const description =
  "Groundwork is an independent landscape website concept by EndlesslyGreene — atmosphere, clarity, and responsive outdoor project presentation.";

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

export default function GroundworkWorkPage() {
  return (
    <ContentShell section="work" kicker="Work" title={title} currentPath={path}>
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.meta}>Independent design concept — not a client project</p>
      <p className={styles.lede}>
        Groundwork is a landscape website concept built around atmosphere and
        clarity — giving outdoor project work room to breathe while keeping
        services and next steps easy to find on any screen size.
      </p>

      <section className={styles.section}>
        <h2>Concept notes</h2>
        <ul>
          <li>Industry: Landscape</li>
          <li>Classification: Website design concept</li>
          <li>Focus: Atmosphere, clarity, responsive project presentation</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Related</h2>
        <p>
          <Link href="/industries/landscaping">Landscaping websites</Link>
          {" · "}
          <Link href="/#work">All homepage work</Link>
          {" · "}
          <Link href="/#contact">Contact</Link>
        </p>
      </section>
    </ContentShell>
  );
}
