import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/hosting-maintenance";
const metaTitle = "Website Hosting & Maintenance Services | EndlesslyGreene";
const h1 = "Website Hosting & Maintenance for Contractors";
const description =
  "Keep your contractor website dependable with managed website hosting, professional maintenance services, approved updates and ongoing technical support.";

export const metadata: Metadata = {
  title: { absolute: metaTitle },
  description,
  alternates: { canonical: path },
  ...pageSocialMetadata({
    title: metaTitle,
    description,
    path,
  }),
};

export default function HostingMaintenancePage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <figure className={styles.figure}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.figureImg}
          src="/devices/atelier-desktop.png"
          alt="Production-ready contractor website prepared for managed hosting and ongoing maintenance"
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
        />
        <figcaption className={styles.figureCaption}>
          Concept of a finished contractor site EndlesslyGreene can host and
          maintain after launch. A sanitized hosting dashboard screenshot can
          replace this when an authorized asset is available.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        A finished website still needs somewhere stable to live and someone
        accountable when something breaks. EndlesslyGreene provides website
        maintenance services and managed website hosting so contractor sites stay
        available, updated, and workable long after launch day.
      </p>

      <section className={styles.section}>
        <h2>What managed website hosting means</h2>
        <p>
          Managed website hosting is production hosting with ownership. Your site
          runs on a modern deployment platform with HTTPS and routine health
          awareness, instead of an unattended shared account nobody monitors.
        </p>
        <p>
          Website hosting and maintenance together keep the live site reachable
          while technical care continues in the background. For contractors, that
          usually means one less technical system to babysit between jobs.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What website maintenance means</h2>
        <p>
          Maintenance is ongoing technical care: platform and dependency updates
          when required, small content or layout fixes that keep information
          accurate, and a clear point of contact for issues. It is the work of a
          website maintenance company without forcing you to become a part-time
          web admin.
        </p>
        <p>
          Website maintenance services are scoped. They protect the live site; they
          do not silently turn into a continuous redesign project.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Why ongoing website care matters</h2>
        <p>
          Sites drift. Plugins, platforms, and content age. Monthly website
          maintenance and website care plans exist so the asset you launched does
          not quietly degrade while crews are busy. Website management services
          protect credibility as much as uptime.
        </p>
        <p>
          A broken form, an expired certificate, or an outdated service page can
          cost inquiries even when the company itself is thriving.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What hosting typically includes</h2>
        <ul>
          <li>Production hosting on a modern deployment platform</li>
          <li>HTTPS for secure visitor connections</li>
          <li>Uptime monitoring awareness and routine health checks</li>
          <li>A production environment suited to a contractor marketing site</li>
        </ul>
        <p>
          We do not advertise unverified uptime percentages or backup schedules
          here. Exact inclusions are confirmed for your site before care begins.
          Honesty beats marketing claims that cannot be verified on the page.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What maintenance typically includes</h2>
        <ul>
          <li>Dependency and platform updates when the stack requires them</li>
          <li>Small content or layout fixes that keep the site accurate</li>
          <li>Technical troubleshooting for the hosted site</li>
          <li>A clear owner for approved changes</li>
        </ul>
        <p>
          For a plain-language overview, read{" "}
          <Link href="/resources/hosting-maintenance-explained">
            hosting and maintenance explained
          </Link>
          . For cost factors without invented quotes, see{" "}
          <Link href="/resources/website-maintenance-cost">
            how much website maintenance costs
          </Link>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2>Content updates and technical support</h2>
        <p>
          Approved updates keep services, contact details, and project proof
          current. Technical support covers issues with the hosted site itself—
          not unrelated marketing channels or advertising accounts.
        </p>
        <p>
          When a change is larger than maintenance, we say so and scope it
          properly instead of burying redesign work inside a care plan.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Scope limitations</h2>
        <ul>
          <li>Not a substitute for paid advertising management</li>
          <li>Not unlimited redesign work under a maintenance label</li>
          <li>Not a promise of specific search rankings</li>
        </ul>
        <p>
          Larger design or feature expansions are scoped separately through{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>
          ,{" "}
          <Link href="/services/website-development">
            website development services
          </Link>
          , or{" "}
          <Link href="/services/website-redesign">website redesign services</Link>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2>What happens after launch</h2>
        <p>
          Launch day is the beginning of care, not the end of responsibility.
          Hosting and maintenance keep the site dependable while you stay focused
          on projects. See how this fits the full{" "}
          <Link href="/">contractor website design</Link> offer on the homepage.
        </p>
        <p>
          Owners who want continuity can keep design, development, and care with
          one partner—without confusing those roles.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Do I need hosting if I already have a domain?</h3>
            <p>
              Yes. A domain is the address; hosting is where the website lives.
              Managed hosting connects that address to a maintained production
              site.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Is maintenance the same as redesign?</h3>
            <p>
              No. Maintenance covers approved upkeep and technical care. Redesign
              or major feature work is planned separately.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can you maintain a site you did not build?</h3>
            <p>
              Sometimes, after a technical review. Fit depends on the stack and
              whether the site can be hosted and supported responsibly.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>What if I only need hosting without redesign?</h3>
            <p>
              That can work when the current site is already sound. We confirm
              technical fit first, then set clear hosting and maintenance
              boundaries.
            </p>
          </div>
        </div>
        <p>
          Dependable website hosting and maintenance keep your marketing site
          from becoming another jobsite problem.{" "}
          <Link href="/#contact">Ask about hosting and care</Link> for a new or
          existing EndlesslyGreene site.
        </p>
      </section>
    </ContentShell>
  );
}
