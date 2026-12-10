import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { dillonRoofingDesktop } from "../../components/media";
import { PageJsonLd } from "../../components/PageJsonLd";
import { Picture } from "../../components/Picture";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/website-redesign";
const metaTitle = "Website Redesign Services for Contractors | EndlesslyGreene";
const h1 = "Professional Website Redesign for Contractors";
const description =
  "Upgrade your outdated contractor website with professional website redesign services focused on visual credibility, mobile usability and customer experience.";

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

export default function WebsiteRedesignPage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <figure className={styles.figure}>
        <Picture
          className={styles.figureImgContain}
          alt="Dillon Roofing website redesign concept shown full-width across the homepage viewport"
          sources={[...dillonRoofingDesktop.sources]}
          sizes={dillonRoofingDesktop.sizes}
          width={dillonRoofingDesktop.width}
          height={dillonRoofingDesktop.height}
          priority
          decoding="async"
        />
        <figcaption className={styles.figureCaption}>
          Dillon Roofing redesign concept—full desktop viewport so both sides of
          the layout stay visible. Demonstration only, not a live client
          homepage.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        Many contractors already have a website—just not one they are proud to
        send. EndlesslyGreene offers website redesign services for businesses
        that need a clearer story, stronger visuals, and a modern customer
        experience without pretending the past never existed. The work is
        practical: improve credibility, clarify services, and make mobile use
        feel intentional again.
      </p>

      <section className={styles.section}>
        <h2>Signs your website needs redesigning</h2>
        <ul>
          <li>The site looks older than your recent projects</li>
          <li>Services are hard to find or written for an old offer mix</li>
          <li>Mobile experience feels broken or cramped</li>
          <li>You cannot update content without calling a stranger</li>
          <li>Branding no longer matches trucks, uniforms, or print</li>
        </ul>
        <p>
          When those issues stack up, contractor website redesign is usually
          faster and clearer than patching an outdated theme forever. A focused
          redesign protects the reputation you already earned in the field.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Outdated visual presentation</h2>
        <p>
          Dated layouts and weak imagery undercut capable companies. Website
          redesign refreshes visual presentation so the first impression matches
          the quality of the work you actually deliver.
        </p>
        <p>
          That does not mean adding noise. Modern does not require loud. The best
          contractor website redesigns usually look calmer, clearer, and more
          confident than the sites they replace.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Improved brand credibility</h2>
        <p>
          Professional website design is credibility work. Clear photography,
          consistent brand cues, and restrained copy help homeowners trust that
          you run a serious operation—especially in competitive trades like
          roofing and HVAC, where website redesign often starts with trust.
        </p>
        <p>
          HVAC website redesign and similar projects succeed when the brand on
          the site matches the brand customers already see on trucks and
          invoices.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Service clarity</h2>
        <p>
          Redesign is the right time to rewrite service structure. Visitors
          should see what you offer, who you serve, and what to do next without
          hunting through outdated pages.
        </p>
        <p>
          If your offer mix changed—new specialties, retired services, tighter
          service areas—the site should say so plainly. Ambiguous menus waste
          qualified inquiries.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Project photography and galleries</h2>
        <p>
          Completed work is often your strongest proof. We organize project
          photography so galleries support the story instead of overwhelming it—
          useful for roofing website redesign and other trades where before/after
          craftsmanship matters.
        </p>
        <p>
          Good galleries are curated. A smaller set of strong projects usually
          outperforms a dump of every photo on a phone.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Mobile responsiveness and customer experience</h2>
        <p>
          A redesign must work on the devices customers actually use. Navigation,
          typography, forms, and project imagery are rebuilt for mobile usability
          and a calmer desktop experience.
        </p>
        <p>
          Customer experience also includes speed, readability, and an obvious
          next step. Website redesign services that ignore those basics only
          refresh the wallpaper.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Content, URLs, and SEO migration</h2>
        <p>
          Sometimes the visual layer can be renewed while keeping useful URLs and
          content. Other times the underlying structure is too fragile, and a
          clean rebuild is safer. We plan redirects, preserve pages that still
          earn attention when they deserve it, and replace thin or misleading
          copy with accurate service language.
        </p>
        <p>
          Migration planning is part of professional redesign—not an afterthought.
          For a deeper comparison, see{" "}
          <Link href="/resources/redesign-vs-rebuild">redesign vs rebuild</Link>.
          For cost factors—not invented quotes—read{" "}
          <Link href="/resources/website-redesign-cost">
            website redesign cost
          </Link>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2>Redesign process</h2>
        <p>
          Redesign work usually includes{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>{" "}
          and{" "}
          <Link href="/services/website-development">
            website development services
          </Link>
          , with optional{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>{" "}
          afterward. Start from the{" "}
          <Link href="/">homepage</Link> if you want the full service overview
          first.
        </p>
        <p>
          We review the current site, define what to keep, redesign the
          experience, then implement and launch with a cutover plan that fits
          your busy season when possible.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Will redesigning my website hurt my search rankings?</h3>
            <p>
              Careful migrations plan redirects and preserve useful URLs.
              Redesign can improve clarity and technical foundations; it is not a
              ranking guarantee, and reckless relaunches can cause problems.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can I keep my domain?</h3>
            <p>
              Yes. Domain retention is normal. The redesign focuses on experience
              and structure behind the address customers already know.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Is this only for roofing or HVAC companies?</h3>
            <p>
              No. Roofing website redesign and HVAC website redesign are common
              requests, but the same process applies to remodeling and other
              home-service contractors.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>How long does a redesign usually take?</h3>
            <p>
              Timing depends on content readiness, photography, and how much of
              the old structure can be reused. We set a realistic plan after
              reviewing the current site—not a one-size slogan.
            </p>
          </div>
        </div>
        <p>
          If your current site no longer matches the quality of your work,
          redesign is often the most direct fix.{" "}
          <Link href="/#contact">Start a redesign conversation</Link> when you
          are ready for a site that keeps up with the business.
        </p>
      </section>
    </ContentShell>
  );
}
