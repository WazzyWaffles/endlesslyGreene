import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/resources/website-redesign-cost";
const metaTitle = "Website Redesign Cost Guide | EndlesslyGreene";
const h1 = "Website Redesign Cost: What Drives the Price";
const description =
  "Understand website redesign cost factors for contractors—scope, design complexity, content, development, hosting, and migration—without invented price quotes.";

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

export default function WebsiteRedesignCostPage() {
  return (
    <ContentShell
      section="resources"
      kicker="Resources"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <p className={styles.lede}>
        Website redesign cost varies because scope varies. This guide explains
        the factors that usually drive pricing for contractor and home-service
        sites. It does not invent EndlesslyGreene package prices or promise a
        universal market rate—any honest quote depends on your current site,
        goals, and how ready your content is when work begins.
      </p>

      <section className={styles.section}>
        <h2>Scope comes first</h2>
        <p>
          A visual refresh of a few key pages costs differently than a full
          information-architecture rewrite with new service templates, galleries,
          and migrations. Before asking how much, define what must change and
          what can stay. Redesign can mean new paint on existing structure, or
          it can mean rethinking every URL a customer might bookmark.
        </p>
        <p>
          List pages that must survive, integrations that cannot break, and
          deadlines tied to busy season. Scope conversations should distinguish
          marketing-facing templates from internal tools or client portals—those
          add complexity quickly.
        </p>
        <p>
          A smaller scope is valid when the brand is sound but mobile layout or
          photography lags. A larger scope is valid when service lines, geography,
          or ownership changed and the old site tells the wrong story.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Design complexity</h2>
        <p>
          Custom visual systems, multi-device compositions, and photography-led
          layouts take more design time than applying a new color to an old
          theme. Contractor brands that need distinct trade presentation usually
          sit toward the custom end of{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>
          .
        </p>
        <p>
          Complexity also shows up in component count: unique project gallery
          treatments, service comparators, team layouts, and seasonal modules each
          need design, responsive behavior, and documentation for whoever
          maintains the site later.
        </p>
        <p>
          Reusing strong existing photography lowers design risk; needing net-new
          shoot coordination does not always raise development cost, but it can
          extend calendar before launch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Content and page requirements</h2>
        <p>
          More services, locations, and project case pages mean more writing,
          IA decisions, and QA. Thin sites are cheaper to redesign; incomplete
          content still creates delay even when design is ready. Budget time for
          interviews, edits, and legal review of licensing or warranty language.
        </p>
        <p>
          Contractor redesigns often need net-new copy—not because every word was
          wrong, but because service names and customer language drifted. Copy
          work is frequently the hidden driver of calendar, not just fee.
        </p>
        <p>
          Multilingual needs, PDF spec sheets, and downloadable compliance
          documents add publishing steps. Plan who approves those assets on your
          side.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Development requirements</h2>
        <p>
          <Link href="/services/website-development">
            Website development services
          </Link>{" "}
          convert design into a maintainable build. Complexity rises with custom
          components, integrations, forms, CRM handoffs, scheduling widgets, and
          performance work around large project imagery.
        </p>
        <p>
          Platform choice matters. Moving off a fragile page builder to a cleaner
          stack may cost more at launch but reduce maintenance risk. Staying on
          the same stack may limit design ambition but shorten migration.
        </p>
        <p>
          Accessibility, form spam protection, and analytics setup are not
          glamorous line items, but they belong in scope so redesign does not
          ship with gaps that create support tickets in month one.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Hosting, maintenance, and migration</h2>
        <p>
          Redesign budget should include launch cutover, redirects, and—if you
          want ongoing care—{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>
          . Migration planning protects SEO value; skipping it can create
          expensive cleanup later when old URLs 404 or duplicate content
          proliferates.
        </p>
        <p>
          Redirect maps, analytics continuity, and search-console updates are
          part of professional cutover—not optional extras for serious businesses
          that already earn organic visits.
        </p>
        <p>
          See also{" "}
          <Link href="/resources/redesign-vs-rebuild">redesign vs rebuild</Link>{" "}
          and{" "}
          <Link href="/resources/website-maintenance-cost">
            website maintenance cost
          </Link>{" "}
          to separate one-time redesign fees from recurring care.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Contractor-specific considerations</h2>
        <p>
          Roofing, HVAC, and remodeling sites often need stronger galleries,
          clearer service trees, and mobile-first inquiry paths. Those
          requirements affect both design and development effort compared with a
          simple brochure site that lists three services and a phone number.
        </p>
        <p>
          Seasonal timing also matters. Planning around busy months can change
          project schedule even when the fee structure is clear. Launching mid-
          peak without office readiness can waste a good redesign.
        </p>
        <p>
          Field teams may need simple update workflows for promoted services or
          hours. Factoring training and documentation into scope prevents the
          site from freezing again after launch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Timeline and staffing on your side</h2>
        <p>
          Redesign fees are not only agency hours—they include your team’s time
          for feedback, photography pulls, and approvals. Slow feedback stretches
          calendar; rushed feedback forces rework. Budget executive review before
          launch when service names or warranty language must be exact.
        </p>
        <p>
          If only one owner can approve copy, say so early so milestones match
          reality. Contractors who delegate a point person for web decisions
          usually launch smoother sites at the same design budget.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How to compare proposals fairly</h2>
        <p>
          Align proposals on the same scope document: page list, migration
          expectations, rounds of revision, who writes copy, and what happens after
          launch. A low headline number that excludes migration or mobile QA is
          not comparable to a comprehensive bid.
        </p>
        <p>
          Ask what is out of scope—net-new photography, logo work, ongoing SEO
          campaigns, and custom software features are common separations. Clarity
          prevents surprise change orders.
        </p>
      </section>

      <section className={styles.section}>
        <h2>How to get a real number</h2>
        <p>
          A responsible quote follows a review of your current site, goals, and
          content readiness.{" "}
          <Link href="/services/website-redesign">
            Professional website redesign services
          </Link>{" "}
          from EndlesslyGreene are scoped after that conversation—not from a
          generic public price list.
        </p>
        <p>
          Bring examples you admire from{" "}
          <Link href="/resources/best-contractor-websites">
            contractor website evaluation criteria
          </Link>{" "}
          so discussions stay concrete. Share what failed on the current site:
          mobile issues, outdated services, or brand mismatch.
        </p>
        <p>
          <Link href="/#contact">Contact us</Link> with your URL and what feels
          outdated. We will discuss fit and next steps without inventing
          guarantees or quoting fictional packages.
        </p>
      </section>
    </ContentShell>
  );
}