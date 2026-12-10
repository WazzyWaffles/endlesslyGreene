import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/website-maintenance-cost";
const metaTitle = "Website Maintenance Cost Explained | EndlesslyGreene";
const h1 = "How Much Does Website Maintenance Cost?";
const description =
  "Learn what drives website maintenance cost—hosting, updates, content changes, and support scope—for contractor sites, without invented price quotes.";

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

export default function WebsiteMaintenanceCostPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <p className={styles.lede}>
        People ask how much website maintenance costs because unfinished care
        plans create surprise invoices—or silent site decay. This article
        explains common activities, scope differences, and cost factors for
        contractor marketing sites. It does not invent EndlesslyGreene monthly
        fees; your stack, change volume, and response expectations determine a
        real quote.
      </p>

      <section className={styles.section}>
        <h2>What maintenance usually covers</h2>
        <p>
          Maintenance is ongoing human attention plus technical hygiene—not the
          same as redesign. Typical scopes include keeping the platform and
          dependencies current when updates are required, monitoring awareness so
          you know when the site is down, small approved content or layout fixes,
          and coordination with hosting so the live site stays reachable and
          served over HTTPS.
        </p>
        <ul>
          <li>Platform and dependency updates when required</li>
          <li>Monitoring awareness and technical troubleshooting</li>
          <li>Small approved content or layout fixes</li>
          <li>Coordination with hosting so the live site stays reachable</li>
        </ul>
        <p>
          See{" "}
          <Link href="/resources/hosting-maintenance-explained">
            hosting and maintenance explained
          </Link>{" "}
          for plain-language definitions. Maintenance should have written
          boundaries so you know what is a quick fix versus a new project.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Hosting versus maintenance</h2>
        <p>
          Hosting is where the site lives. Maintenance is ongoing care. Many
          contractors buy them together as website hosting and maintenance, but
          the cost drivers differ: hosting reflects infrastructure—compute,
          bandwidth, backups as configured—while maintenance reflects labor,
          risk, and who answers when a form stops working on Saturday.
        </p>
        <p>
          Cheap hosting with no maintenance plan can look efficient until an
          plugin conflict or certificate issue takes the site offline during a
          busy week. Conversely, paying for maintenance without reliable hosting
          wastes effort fixing symptoms on bad infrastructure.
        </p>
        <p>
          Clarify whether your agreement includes staging environments, email
          deliverability support, or DNS changes. Those tasks are often
          maintenance-adjacent and should not be assumed.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What changes the price</h2>
        <p>
          Cost rises with update frequency, content change volume, stack
          complexity, and how quickly someone must respond when something breaks.
          A simple marketing site costs differently than a fragile builder stack
          with many plugins, custom scripts, and third-party integrations.
        </p>
        <p>
          Unlimited redesign is not maintenance. Large feature work belongs in a
          separate scope—often{" "}
          <Link href="/services/website-redesign">redesign</Link> or{" "}
          <Link href="/services/website-development">development</Link>. Care
          plans should state how many hours or tickets per month are included and
          what happens when you exceed them.
        </p>
        <p>
          Multisite, membership areas, and e-commerce add testing burden to every
          update. Even contractors who only sell services online sometimes run
          merch or class pages that raise maintenance risk.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Stacks and risk profiles</h2>
        <p>
          Static or lightly dynamic sites often need fewer touchpoints than CMS
          installs with dozens of extensions. Page builders can be fast to edit
          but brittle under updates—maintenance cost tracks that brittleness, not
          just page count.
        </p>
        <p>
          Custom builds from{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>{" "}
          and development may concentrate upfront investment but simplify later
          care when code is documented and dependencies are minimal.
        </p>
        <p>
          Legacy sites nobody wants to touch are the expensive middle: every
          change risks layout breakage, which increases time per ticket even when
          the visible site is small.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Contractor realities</h2>
        <p>
          Field businesses need sites that stay accurate through seasonal offer
          changes without pulling owners into weekly admin. Care plans should
          protect credibility—working forms, HTTPS, accurate service copy—while
          crews stay on jobs.
        </p>
        <p>
          Marketing bursts after storms or shoulder-season promotions may spike
          content requests. A maintenance scope can include a modest monthly
          edit allowance for those updates instead of treating each banner swap
          as an emergency project.
        </p>
        <p>
          Reputation-sensitive trades should plan for review link updates,
          gallery additions when new photography arrives, and retiring pages for
          services you no longer sell. Those are small tasks that compound if
          ignored.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Diy, staff, or partner</h2>
        <p>
          Some owners maintain sites in-house to save money. That works when
          someone has time, skill, and backup when they are on vacation. Hidden
          cost appears when updates are deferred until something breaks publicly.
        </p>
        <p>
          Agencies and freelancers price maintenance by risk and availability. A
          partner who knows your stack avoids re-discovery time on every ticket.
          Switching providers may require a paid audit before care pricing is
          reliable.
        </p>
      </section>

      <section className={styles.section}>
        <h2>What is usually not included</h2>
        <p>
          Net-new page design, logo or truck-wrap creative, paid ad campaigns,
          extensive SEO content programs, and custom software features typically
          sit outside maintenance unless you add a project scope. Photography
          shoots and copywriting from scratch are also separate.
        </p>
        <p>
          Clarifying exclusions upfront prevents the pattern where every small
          marketing idea becomes a “maintenance ticket” that neither side priced
          fairly.
        </p>
        <p>
          Some agencies bundle a few strategic check-ins per year—analytics
          reviews or form tests before busy season. Whether that is included or
          billed separately should be explicit in writing.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Relationship to redesign budget</h2>
        <p>
          Maintenance does not replace redesign. Sites that no longer match the
          business may still be “up” while leaking leads. If you are considering
          visual overhaul, read{" "}
          <Link href="/resources/website-redesign-cost">
            website redesign cost factors
          </Link>{" "}
          separately from care pricing so budgets stay honest.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Getting a scoped answer</h2>
        <p>
          Review{" "}
          <Link href="/services/hosting-maintenance">
            website maintenance services
          </Link>{" "}
          and tell us what stack you run, how often you need content help, and
          what response time you expect when the site has a problem.
        </p>
        <p>
          <Link href="/#contact">Ask about care</Link> for a clear boundary
          between maintenance and project work. A scoped plan costs more than
          “call when it breaks,” but it usually costs less than repeated emergency
          fixes without documentation.
        </p>
        <p>
          Share how many content updates you expect per month and whether anyone
          on staff can approve changes quickly—that inputs directly into a
          sustainable maintenance scope.
        </p>
      </section>
    </ContentShell>
  );
}