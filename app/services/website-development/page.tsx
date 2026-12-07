import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/website-development";
const title = "Website development";
const description =
  "Fast, responsive website development for contractors — built to perform on every device and stay maintainable after launch.";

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

export default function WebsiteDevelopmentPage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={title}
      currentPath={path}
    >
      <PageJsonLd path={path} name={title} description={description} />
      <p className={styles.lede}>
        Design only goes as far as the build behind it. EndlesslyGreene develops
        contractor websites to load quickly, behave reliably on phones, and stay
        understandable for future updates — not locked inside a fragile page
        builder.
      </p>

      <section className={styles.section}>
        <h2>What we optimize for</h2>
        <ul>
          <li>Responsive layouts that keep services and contact paths clear</li>
          <li>Performance-conscious media so hero and project images do not drag</li>
          <li>Semantic structure that search engines and people can both parse</li>
          <li>Clean handoff between design intent and production code</li>
        </ul>
        <p>
          We use modern web foundations suited to a durable marketing site. The
          stack serves the business; it is not the pitch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Mobile is not optional</h2>
        <p>
          Homeowners often find a contractor while comparing options on a phone.
          Navigation, typography, forms, and project imagery have to work at
          small sizes without feeling like a compressed desktop page. We design
          and build with that reality from the start.
        </p>
      </section>

      <section className={styles.section}>
        <h2>After launch</h2>
        <p>
          Development pairs naturally with{" "}
          <Link href="/services/hosting-maintenance">hosting and maintenance</Link>{" "}
          when you want ongoing technical care, and with{" "}
          <Link href="/services/contractor-web-design">custom design</Link> when
          you are starting fresh or{" "}
          <Link href="/services/website-redesign">replacing an outdated site</Link>.
        </p>
        <p>
          <Link href="/#contact">Talk with us</Link> about a build that matches
          the quality of your field work.
        </p>
      </section>
    </ContentShell>
  );
}
