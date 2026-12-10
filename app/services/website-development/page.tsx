import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import {
  iphoneApiroofing,
  studioDisplayApiroofing,
} from "../../components/media";
import { PageJsonLd } from "../../components/PageJsonLd";
import { Picture } from "../../components/Picture";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/website-development";
const metaTitle = "Website Development for Contractors | EndlesslyGreene";
const h1 = "Professional Website Development for Contractors";
const description =
  "EndlesslyGreene provides custom website development services for contractors, with responsive layouts, accessible content and modern architecture.";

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

export default function WebsiteDevelopmentPage() {
  return (
    <ContentShell
      section="services"
      kicker="Services"
      title={h1}
      currentPath={path}
    >
      <PageJsonLd path={path} name={h1} description={description} />

      <figure className={`${styles.figure} ${styles.figureDevices}`}>
        <div className={styles.deviceScene}>
          <div className={styles.deviceMonitor}>
            <Picture
              alt="API Roofing contractor website development on a desktop display"
              sources={[...studioDisplayApiroofing.sources]}
              sizes="(max-width: 860px) 82vw, min(520px, 70vw)"
              width={studioDisplayApiroofing.width}
              height={studioDisplayApiroofing.height}
              priority
              decoding="async"
            />
          </div>
          <div className={styles.devicePhone}>
            <Picture
              alt="API Roofing contractor website development on a mobile phone"
              sources={[...iphoneApiroofing.sources]}
              sizes="(max-width: 860px) 16vw, 90px"
              width={iphoneApiroofing.width}
              height={iphoneApiroofing.height}
              priority
              decoding="async"
            />
          </div>
        </div>
        <figcaption className={styles.figureCaption}>
          API Roofing demo on desktop and mobile—responsive contractor website
          development across the same device presentation used on the homepage.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        Design only goes as far as the build behind it. EndlesslyGreene provides
        website development services for contractors that load quickly, behave
        reliably on phones, and stay understandable for future updates—not locked
        inside a fragile page builder.
      </p>

      <section className={styles.section}>
        <h2>What website development means</h2>
        <p>
          Website development turns approved designs into a live marketing site:
          structured pages, responsive layouts, forms, and media that work in
          production. For contractors, that means services and contact paths stay
          clear while the site remains maintainable after launch.
        </p>
        <p>
          Custom website development focuses on durability. We build what your
          business needs—not a stack chosen for a sales pitch. The finished site
          should be understandable to the people who will update it later, whether
          that is EndlesslyGreene under a care plan or your own team with clear
          guidance.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Design versus development</h2>
        <p>
          <Link href="/services/contractor-web-design">Custom website design</Link>{" "}
          defines structure, visuals, and customer experience. Development
          implements that direction in code so the site performs across devices.
          Many projects include both; others begin from an existing redesign brief
          or{" "}
          <Link href="/services/website-redesign">website redesign services</Link>.
        </p>
        <p>
          Keeping those roles clear prevents a common failure mode: a polished
          mockup that never becomes a dependable production website.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Responsive implementation</h2>
        <p>
          Responsive website development keeps typography, navigation, project
          imagery, and inquiry paths usable from phone to desktop. Layouts are
          implemented so content reflows cleanly—without feeling like a
          compressed desktop page on a small screen.
        </p>
        <p>
          We test representative widths during the build so service sections,
          galleries, and forms remain usable where customers actually browse.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Mobile usability</h2>
        <p>
          Homeowners often find a contractor while comparing options on a phone.
          Contractor website development has to treat mobile as a primary
          experience: tap targets, readable service lists, and forms that do not
          fight the user.
        </p>
        <p>
          If the mobile path to contact is awkward, the rest of the site rarely
          gets a second chance. Development prioritizes that path early.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Accessibility</h2>
        <p>
          Accessible content helps more people use the site and improves overall
          clarity. We use semantic structure, meaningful labels, and sensible
          contrast practices so professional website design intent survives in
          the finished build.
        </p>
        <p>
          Accessibility is treated as quality work—not a decorative checklist
          bolted on after launch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Technical SEO foundations</h2>
        <p>
          Development includes crawlable HTML, logical headings, descriptive
          links, and clean URL structure. These are foundations—not ranking
          guarantees. They help search engines and people understand the same
          content.
        </p>
        <p>
          When redesigning an existing site, we also plan how important URLs and
          redirects should behave so useful pages are not discarded casually.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Performance and reliability</h2>
        <p>
          Hero and project images are handled carefully so media does not drag
          the experience. We optimize for a durable marketing site that stays
          responsive under normal contractor traffic patterns.
        </p>
        <p>
          Reliability also means predictable deployment: a production build you
          can update without guessing which plugin update will break the
          homepage.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Deployment and ongoing support</h2>
        <p>
          After launch, production hosting and care matter. Development pairs
          naturally with{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>{" "}
          when you want ongoing technical ownership. See the{" "}
          <Link href="/">homepage</Link> for how design, development, redesign,
          and care fit together.
        </p>
        <p>
          Owners who prefer a single partner for build and care can keep that
          continuity without turning maintenance into unbounded redesign work.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Will I be stuck in a page builder?</h3>
            <p>
              No. We build contractor sites for long-term maintainability rather
              than locking you into a fragile drag-and-drop stack.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Can you develop a redesign of my current site?</h3>
            <p>
              Yes. Many projects combine redesign planning with custom website
              development so the new experience launches cleanly.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Do you handle hosting after launch?</h3>
            <p>
              Yes, when you want managed care. Hosting and maintenance are scoped
              separately from the build so expectations stay clear.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>How technical do I need to be as the owner?</h3>
            <p>
              You should not need to become a developer. We explain decisions in
              plain language and keep the finished site understandable for normal
              business updates.
            </p>
          </div>
        </div>
        <p>
          Website development services are for owners who want the finished site
          to carry the same professionalism as the fieldwork.{" "}
          <Link href="/#contact">Talk with us</Link> when you are ready to plan a
          build, redesign implementation, or both.
        </p>
      </section>
    </ContentShell>
  );
}
