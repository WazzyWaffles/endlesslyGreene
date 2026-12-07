import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/redesign-vs-rebuild";
const title = "Website redesign versus building from scratch";
const description =
  "How contractors can decide between refreshing an existing website and rebuilding — based on structure, content quality, and technical debt.";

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

export default function RedesignVsRebuildPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        “Redesign” and “rebuild” get used interchangeably. They are not the same
        decision. The right call depends on what is worth saving.
      </p>

      <section className={styles.section}>
        <h2>Lean toward redesign when</h2>
        <ul>
          <li>URLs and core pages still match the business</li>
          <li>Content is mostly accurate but presentation is tired</li>
          <li>The underlying platform can still be maintained safely</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Lean toward rebuild when</h2>
        <ul>
          <li>The theme or builder fights every change</li>
          <li>Mobile behavior is fundamentally broken</li>
          <li>Services and branding have changed enough that old pages mislead</li>
          <li>Security or performance problems keep returning</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2>Either way, plan the cutover</h2>
        <p>
          Redirects, accurate service copy, and a launch window that respects your
          season matter as much as the visuals. EndlesslyGreene handles this under{" "}
          <Link href="/services/website-redesign">website redesign</Link> and{" "}
          <Link href="/services/website-development">development</Link>.
        </p>
        <p>
          <Link href="/#contact">Ask which path fits your site</Link> — we will
          say so plainly.
        </p>
      </section>
    </ContentShell>
  );
}
