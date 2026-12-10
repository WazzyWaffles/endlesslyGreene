import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/industries/roofing";
const metaTitle = "Professional Roofing Website Design | EndlesslyGreene";
const h1 = "Premium Website Design for Roofing Companies";
const description =
  "Showcase your roofing projects with professional website design for roofers, combining strong visual credibility, clear services and mobile-friendly layouts.";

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

export default function RoofingIndustryPage() {
  return (
    <ContentShell
      section="industries"
      kicker="Industries"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <figure className={styles.figure}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.figureImgCover}
          src="/concepts/csi-roofers-w800.jpg"
          alt="Roofing website design concept showcasing roof replacement services and completed roofing projects"
          width={800}
          height={1200}
          loading="eager"
          decoding="async"
        />
        <figcaption className={styles.figureCaption}>
          Original EndlesslyGreene roofing website design concept. Labeled as a
          demonstration direction—not a published client case study claim.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        EndlesslyGreene provides roofing website design for companies that need
        their online presence to match the quality of their installs. As a
        roofing web design agency focused on contractors, we build websites for
        roofers that make residential and commercial services clear, put
        completed projects forward, and stay usable on a phone when homeowners
        are comparing options after a storm or during a planned replacement.
      </p>

      <section className={styles.section}>
        <h2>First impressions for roofing companies</h2>
        <p>
          A roofing company website design has only a few seconds to communicate
          competence. Visitors want to know whether you handle roof replacement,
          repairs, commercial work, or specialty systems—and whether the
          photography looks like real completed roofing projects rather than
          generic stock. If the first screen feels dated or vague, many people
          will leave before they ever read about warranties or service areas.
        </p>
        <p>
          Professional roofing web design leads with credibility: a clear offer,
          strong project proof, and a next step that does not require hunting
          through nested menus. The tone should feel confident without
          unsupported superlatives. Homeowners are often stressed; calm hierarchy
          and readable copy help them decide whether you belong on their
          shortlist.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Residential and commercial roofing services</h2>
        <p>
          Many roofers serve both homeowners and property managers. Service
          navigation should reflect how customers describe the work—replacement,
          repair, inspections, flat systems, metal, storm response, or
          commercial scopes—without burying the paths that drive the most
          qualified inquiries. When residential and commercial lines share a
          homepage, labels matter: a facility manager and a homeowner should each
          see themselves within a click or two.
        </p>
        <p>
          Web design for roofers works best when service pages or sections match
          real offer mix, including warranties and estimate expectations where
          those details help trust. If you no longer perform a legacy service,
          the site should say so plainly rather than keeping empty pages for
          search tricks.
        </p>
        <p>
          Strong roofing company website design also anticipates seasonal
          rhythm. Spring replacement campaigns and post-storm repair interest can
          shift what visitors need first. Structure should make it easy to
          highlight the right entry point without rebuilding the whole site every
          year.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Completed projects and roofing galleries</h2>
        <p>
          Project galleries are often the strongest sales asset on websites for
          roofers. We organize photography so roof replacement and repair work
          reads clearly, with enough context to show craftsmanship without
          dumping every jobsite image on one endless page. A few well-captioned
          projects beat a hundred thumbnails with no story.
        </p>
        <p>
          Good roofing website design treats galleries as curated proof:
          residential homes, commercial roofs, and specialty details presented
          with restraint. When you have drone or detail shots, they can support
          quality claims better than adjectives alone—provided they are your
          work, honestly represented.
        </p>
        <p>
          Completed project presentation also supports referrals. When a past
          customer shares your link, the recipient should immediately see work
          that looks like their neighborhood and roof type. That match builds
          confidence faster than a generic tagline.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Customer trust and qualifications</h2>
        <p>
          Trust cues matter in roofing: licensing language where accurate,
          manufacturer relationships you can verify, warranty clarity, and
          customer reviews only when authentic. We do not invent credentials,
          ratings, or endorsement logos for marketing markup. Anything on the
          site should be something your team could defend on a sales call.
        </p>
        <p>
          The website should make it easy to understand why a homeowner should
          shortlist you—without manufactured urgency or fake scarcity. Process
          transparency helps too: what happens after someone requests an
          estimate, how inspections work, and what documentation they should
          expect. Clarity reduces tire-kickers and builds respect with serious
          buyers.
        </p>
        <p>
          For commercial visitors, trust often means operational signals:
          insurance documentation language where appropriate, safety culture, and
          predictable communication. Presentation can reflect that seriousness
          without copying legalese from a template.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Service navigation and mobile experience</h2>
        <p>
          Storm seasons and urgent repairs mean many visitors arrive on mobile.
          Roofing contractor websites need readable service lists, obvious
          estimate paths, and project images that still feel intentional on a
          small screen. Tap targets, contrast, and form fields matter when
          someone is on a ladder line or in a driveway comparing three open tabs.
        </p>
        <p>
          Desktop remains important for longer commercial reviews and for office
          staff sending links to stakeholders. Both surfaces should feel
          designed, not merely squeezed from one layout. Performance around
          large hero photography also matters; slow loads cost inquiries when
          patience is thin.
        </p>
        <p>
          Service navigation should stay shallow where possible. Deep accordion
          stacks hide commercial repair paths just when a property manager needs
          them. We favor clear top-level choices backed by supporting detail on
          dedicated pages when the offer warrants it.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Roofing website redesign</h2>
        <p>
          If the current site looks older than recent installs,{" "}
          <Link href="/services/website-redesign">website redesign services</Link>{" "}
          can modernize presentation while planning redirects and content worth
          keeping. Roofing website redesign is common when branding, galleries,
          or mobile usability fall behind the fieldwork—especially after a truck
          wrap or logo refresh that never made it online.
        </p>
        <p>
          Redesign is also the right moment to fix service sprawl, retire outdated
          pages, and align photography with jobs you still want to sell. We treat
          migration as part of credibility, not an afterthought, so search value
          and bookmarks do not break silently at launch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Original website examples</h2>
        <p>
          Explore selected roofing directions on the{" "}
          <Link href="/#work">homepage work section</Link> and compare approaches
          using{" "}
          <Link href="/resources/best-contractor-websites">
            what makes the best contractor websites
          </Link>
          . Those resources describe demonstration concepts and evaluation
          criteria—not fabricated client rosters. They help you decide what level
          of visual ambition fits your company before you commit to a build.
        </p>
        <p>
          Original examples matter because roofing is competitive and visually
          judged. Seeing how layout, typography, and project proof work together
          makes scope conversations more concrete than abstract adjectives about
          “modern” design.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Hosting and maintenance</h2>
        <p>
          A strong launch deserves ongoing care. Pair{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>{" "}
          with{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>{" "}
          when you want updates, monitoring awareness, and technical hygiene
          handled without pulling estimators into WordPress on weekends.
        </p>
        <p>
          Return to the{" "}
          <Link href="/">contractor website design</Link> overview anytime for
          how design, development, redesign, and care fit together across trades.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Do you only design roofing websites?</h3>
            <p>
              Roofing is a primary industry focus, alongside HVAC and remodeling.
              The same contractor specialization applies across home-service
              trades where credibility and project proof drive hiring decisions.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can you redesign an existing roofing site?</h3>
            <p>
              Yes. Many roofing companies need roofing website redesign rather
              than a brand-new domain. We plan structure, visuals, and migration
              carefully so the upgrade supports the business you run today.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Will you use my project photography?</h3>
            <p>
              Strong completed-project photography is ideal. We help organize and
              present it; we do not invent job photos or neighborhoods you have
              not served.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>How do you handle reviews and testimonials?</h3>
            <p>
              We surface testimonials you provide and can link to reputable
              third-party review profiles when you choose. We do not fabricate
              quotes or star ratings for the site itself.
            </p>
          </div>
        </div>
        <p>
          <Link href="/#contact">Contact EndlesslyGreene</Link> to discuss
          premium website design for your roofing company.
        </p>
      </section>
    </ContentShell>
  );
}