import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/work/atelier";
const title = "Atelier — architecture website concept";
const description =
  "Atelier is an independent architectural website concept by EndlesslyGreene — premium photography, structured services, and responsive layout.";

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

export default function AtelierWorkPage() {
  return (
    <ContentShell section="work" kicker="Work" title={title} currentPath={path}>
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.meta}>Independent design concept — not a client project</p>
      <p className={styles.lede}>
        Atelier explores how an architecture-led practice can present desktop and
        mobile experiences with calm hierarchy, strong photography, and service
        structure that feels as considered as the buildings themselves.
      </p>

      <section className={styles.section}>
        <h2>Concept notes</h2>
        <ul>
          <li>Industry: Architecture</li>
          <li>Classification: Website design concept</li>
          <li>Focus: Premium photography, structured services, responsive layout</li>
        </ul>
        <p>
          The concept appears in the EndlesslyGreene homepage hero and portfolio
          section as evidence of visual and structural direction — not as a
          commissioned case study or performance claim.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Related</h2>
        <p>
          <Link href="/industries/construction">Construction &amp; architecture</Link>
          {" · "}
          <Link href="/#work">All homepage work</Link>
          {" · "}
          <Link href="/#contact">Contact</Link>
        </p>
      </section>
    </ContentShell>
  );
}
