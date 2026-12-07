import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/common-contractor-website-mistakes";
const title = "Common contractor website mistakes";
const description =
  "Frequent contractor website mistakes: unclear services, weak mobile layouts, stock-template branding, and contact paths that get in the way.";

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

export default function CommonMistakesPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Most weak contractor sites fail for ordinary reasons. Fixing them usually
        matters more than adding another animation or slogan.
      </p>

      <section className={styles.section}>
        <h2>Mistakes we see often</h2>
        <ul>
          <li>Homepage copy that never names the trade or ideal customer</li>
          <li>Service lists that mirror the owner’s jargon, not searcher language</li>
          <li>Images that are too large, too few, or too generic</li>
          <li>Desktop-only layouts that break forms and menus on phones</li>
          <li>Outdated builders nobody on the team can update safely</li>
          <li>Contact information buried under pop-ups or weak contrast</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>What to do instead</h2>
        <p>
          Tighten the offer, show real work, and make contact effortless. If the
          current site cannot support that cleanly, compare options in{" "}
          <Link href="/resources/redesign-vs-rebuild">redesign vs rebuild</Link>{" "}
          or explore a{" "}
          <Link href="/services/website-redesign">website redesign</Link>.
        </p>
        <p>
          <Link href="/#contact">Contact EndlesslyGreene</Link> when you want a
          specialist review of what to keep and what to replace.
        </p>
      </section>
    </ContentShell>
  );
}
