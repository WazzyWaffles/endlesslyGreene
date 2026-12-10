import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { PageJsonLd } from "../../components/PageJsonLd";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/industries/remodeling";
const metaTitle = "Custom Home Remodeling Website Design | EndlesslyGreene";
const h1 = "Premium Website Design for Remodeling Companies";
const description =
  "Showcase your craftsmanship with custom home remodeling website design, beautiful project galleries, clear service information and responsive layouts.";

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

export default function RemodelingIndustryPage() {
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
          className={styles.figureImg}
          src="/concepts/bath-brass-w800.jpg"
          alt="Home remodeling website concept displaying completed kitchen and bathroom renovations"
          width={800}
          height={450}
          loading="eager"
          decoding="async"
        />
        <figcaption className={styles.figureCaption}>
          Visual direction sample for remodeling project presentation. Full
          remodeling website concepts are designed per brand; craftsmanship
          photography remains central.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        EndlesslyGreene creates remodeling website design for companies whose
        craftsmanship deserves a sharper online presentation. Home remodeling
        website design should make kitchen and bathroom work feel tangible,
        organize portfolios cleanly, and help homeowners trust the process before
        they request a consultation—especially when they are comparing three
        firms with similarly strong reputations offline.
      </p>

      <section className={styles.section}>
        <h2>Visual credibility for remodelers</h2>
        <p>
          Remodeling is judged visually long before anyone reads your process
          page. Remodeling contractor websites win when photography, typography,
          and layout feel as considered as the finished rooms. Generic templates
          flatten craftsmanship into something that could belong to any trade,
          which is a problem when your margin depends on perceived quality.
        </p>
        <p>
          Custom home remodeling website design starts from your aesthetic and
          project mix—not a stock construction theme. Whether your work reads
          contemporary, traditional, or eclectic, the site should feel like an
          extension of the same design judgment you bring to jobsites.
        </p>
        <p>
          Visual credibility also means restraint. Busy sliders and autoplay video
          rarely outperform well-lit stills that show material transitions, hardware
          choices, and lighting. We design for legibility first, drama second.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Craftsmanship and completed projects</h2>
        <p>
          Completed projects are the product. We design portfolio systems that
          highlight material quality, spatial clarity, and the story of each
          renovation without forcing visitors through a noisy slideshow. Each
          featured project should answer what changed, for whom, and what level
          of finish represents your typical scope.
        </p>
        <p>
          Remodeling contractor websites benefit when craftsmanship details—tile
          alignment, cabinet lines, trim intersections—are visible at reasonable
          sizes on both desktop and mobile. Those details signal expertise faster
          than adjectives like “boutique” or “luxury,” which every competitor uses.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Kitchen and bathroom remodeling</h2>
        <p>
          Kitchen remodeling website design and bathroom remodeling website
          design often need dedicated emphasis because those searches and
          project types dominate homeowner intent. Clear service sections help
          visitors self-select while still seeing whole-home capability. A
          homeowner planning a kitchen should not have to infer that you also
          handle master baths.
        </p>
        <p>
          Dedicated paths also let you speak to realistic scope: layout changes,
          fixture tiers, ventilation in baths, and how you handle living-in-place
          during kitchen work. Copy can stay practical without publishing price
          lists you do not maintain.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Whole-home renovations</h2>
        <p>
          Home renovation website design should leave room for additions,
          design-build scopes, and multi-room renovations when those are part of
          the business. Whole-home projects need a different narrative arc than
          single-room updates: phasing, temporary living considerations, and
          coordination with architects or designers when you work that way.
        </p>
        <p>
          When whole-home work is rare, the site can acknowledge it without
          overshadowing kitchen and bath strength. When it is central, portfolio
          organization and process pages should reflect longer timelines and
          decision checkpoints homeowners expect.
        </p>
        <p>
          Home renovation website design for multi-phase work should explain how
          you protect finished areas, handle subs, and communicate change orders.
          That practical language reassures buyers who have heard renovation
          horror stories from friends—not through hype, but through readable
          process.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Before-and-after imagery and portfolio organization</h2>
        <p>
          Before-and-after photography is powerful when authentic. We help
          structure comparisons so the transformation is obvious without
          misleading edits or invented results. Pairs should be honest about
          scope—cosmetic refresh versus full gut—so expectations stay aligned
          through sales.
        </p>
        <p>
          Portfolio organization works best when keyed to how your best customers
          browse: by project type, room, style, or neighborhood—whichever matches
          how your office already describes work internally. A single unsorted
          gallery forces visitors to do your merchandising for you.
        </p>
        <p>
          Captions matter. Short notes on square footage bands, structural changes,
          or design collaboration credit help serious buyers self-qualify without
          a phone call.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Customer trust and mobile browsing</h2>
        <p>
          Remodeling decisions are emotional and expensive. Trust comes from
          process clarity, realistic timeline language, and proof you can
          verify—not manufactured awards or vague “years of experience” without
          context. Licensing, insurance language where accurate, and clear
          consultation steps reduce anxiety for first-time renovators.
        </p>
        <p>
          Mobile project browsing must feel intentional: large enough imagery,
          readable captions, and a consultation path that does not fight the
          thumb. Many homeowners collect inspiration on phones late at night;
          the site should still feel premium at that scale.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Redesign and related services</h2>
        <p>
          Many remodeling firms need a redesign when the site no longer matches
          recent kitchens and baths. Explore{" "}
          <Link href="/services/website-redesign">website redesign services</Link>
          ,{" "}
          <Link href="/services/contractor-web-design">custom website design</Link>
          , and{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>
          . See demonstration directions on the{" "}
          <Link href="/#work">homepage work section</Link> and evaluation ideas
          in{" "}
          <Link href="/resources/best-contractor-websites">
            what makes the best contractor websites
          </Link>
          . Broader positioning lives on the <Link href="/">homepage</Link>.
          Remodeling website design works best when the site can grow with new
          photography each year—care plans help you publish fresh projects without
          rebuilding layouts from scratch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Can you design around our existing project photos?</h3>
            <p>
              Yes. Strong photography is the best starting point. We organize and
              present it; we do not invent renovations you have not completed or
              stock rooms labeled as yours.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Do you create separate kitchen and bath sections?</h3>
            <p>
              When those services are central to your offer, dedicated sections
              or pages usually help. Structure follows your real mix of work, not
              a generic remodeling sitemap.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Is this only for luxury remodelers?</h3>
            <p>
              No. Premium presentation matters across price tiers. The site
              should match the quality and positioning of the company you
              actually run—whether that is accessible updates or high-end
              design-build.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can you help with copy if we are not writers?</h3>
            <p>
              We shape clear, honest service and process copy from interviews and
              your existing materials. We do not fabricate project counts,
              awards, or client names.
            </p>
          </div>
        </div>
        <p>
          <Link href="/#contact">Contact EndlesslyGreene</Link> to discuss
          remodeling website design built around your craftsmanship.
        </p>
      </section>
    </ContentShell>
  );
}