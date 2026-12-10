import type { Metadata } from "next";
import Link from "next/link";
import {
  ContentShell,
  contentStyles as styles,
} from "../../components/content/ContentShell";
import { iphoneCsi, studioDisplayCsi } from "../../components/media";
import { PageJsonLd } from "../../components/PageJsonLd";
import { Picture } from "../../components/Picture";
import { pageSocialMetadata } from "../../../lib/site";

const path = "/services/contractor-web-design";
const metaTitle = "Custom Website Design for Contractors | EndlesslyGreene";
const h1 = "Custom Website Design Built for Contractors";
const description =
  "Get professional, custom website design tailored to your contracting business, brand and completed projects, with a responsive customer-focused experience.";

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

export default function ContractorWebDesignPage() {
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
              alt="CSI Renovations contractor website design on a desktop display"
              sources={[...studioDisplayCsi.sources]}
              sizes="(max-width: 860px) 82vw, min(520px, 70vw)"
              width={studioDisplayCsi.width}
              height={studioDisplayCsi.height}
              priority
              decoding="async"
            />
          </div>
          <div className={styles.devicePhone}>
            <Picture
              alt="CSI Renovations contractor website design on a mobile phone"
              sources={[...iphoneCsi.sources]}
              sizes="(max-width: 860px) 16vw, 90px"
              width={iphoneCsi.width}
              height={iphoneCsi.height}
              priority
              decoding="async"
            />
          </div>
        </div>
        <figcaption className={styles.figureCaption}>
          CSI Renovations demo on desktop and mobile—custom contractor website
          design across the same device presentation used on the homepage.
        </figcaption>
      </figure>

      <p className={styles.lede}>
        EndlesslyGreene provides custom website design for contractors and
        home-service businesses that need more than a swapped logo on a stock
        theme. As a contractor web design agency, we shape professional website
        design around your trade, brand, and completed projects so owners look
        as capable online as they are on the job.
      </p>

      <section className={styles.section}>
        <h2>What custom website design means</h2>
        <p>
          Custom website design starts with your business—not a generic small
          business website design kit. We define structure, visual identity, and
          page layouts that fit how contractors sell: clear services, credible
          proof, and a straightforward path to contact.
        </p>
        <p>
          That is the difference between custom web design and a template with
          new colors. Website design services from EndlesslyGreene are built for
          field-service companies that win on reputation and need the site to
          match.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Why professional presentation matters</h2>
        <p>
          Homeowners and commercial clients often compare contractors online
          before they call. Weak photography placement, vague service lists, and
          dated layouts can make a strong company look smaller than it is.
          Professional website design closes that gap with restraint and clarity
          instead of gimmicks.
        </p>
        <p>
          The site is often the first quiet sales conversation. If it feels
          careless, visitors assume the fieldwork might be careless too—even when
          that assumption is unfair. Custom website design corrects the mismatch.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Visual identity and branding</h2>
        <p>
          We align color, typography, and imagery with how your company already
          shows up on trucks, uniforms, and jobsite materials. The goal is brand
          consistency—so the website feels like the same business customers meet
          in person.
        </p>
        <p>
          When branding is inconsistent, even good project photos feel disconnected.
          A coherent visual system helps photography, service copy, and contact
          paths read as one company.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Custom layouts rather than generic templates</h2>
        <p>
          Template libraries optimize for average businesses. Contractors need
          layouts that prioritize services, project galleries, trust signals, and
          mobile inquiry paths. A contractor website design company should design
          those patterns deliberately, not inherit them from a theme demo.
        </p>
        <p>
          Custom web design also avoids the “this could be any trade” look that
          makes premium contractors blend into commodity marketing.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Service and project presentation</h2>
        <p>
          Visitors should understand what you do, where you work, and what the
          finished work looks like within seconds. We organize service sections
          and project photography so proof supports the offer without turning the
          homepage into a cluttered portfolio dump.
        </p>
        <p>
          Clear hierarchy matters: primary services first, supporting details
          second, and a next step that does not shout. That is practical website
          design services for owners who already know how to sell in person.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Desktop and mobile design</h2>
        <p>
          Most contractor research happens on a phone. We design for readable
          type, usable buttons, and project images that still feel intentional at
          small sizes—while keeping a polished desktop experience for longer
          review sessions.
        </p>
        <p>
          Mobile-first does not mean mobile-only. Desktop remains important for
          commercial reviews, estimate follow-ups, and longer browsing. Both
          surfaces should feel intentional.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Design deliverables</h2>
        <p>Typical custom website design deliverables include:</p>
        <ul>
          <li>Visual direction and brand-aligned UI system</li>
          <li>Homepage and key interior layouts</li>
          <li>Mobile and desktop compositions</li>
          <li>Assets prepared for{" "}
            <Link href="/services/website-development">
              website development services
            </Link>
          </li>
        </ul>
        <p>
          Development,{" "}
          <Link href="/services/website-redesign">website redesign services</Link>
          , and{" "}
          <Link href="/services/hosting-maintenance">
            website hosting and maintenance
          </Link>{" "}
          can continue under the same partnership when you want one owner for the
          full lifecycle.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Design process</h2>
        <p>
          We begin with your trade, service mix, and the jobs you want more of.
          From there we define information architecture, visual direction, and
          key screens, then refine based on your feedback before development.
        </p>
        <p>
          Feedback stays practical: what must be obvious on first visit, which
          projects deserve the homepage, and how customers should inquire.
          Browse{" "}
          <Link href="/#work">homepage design concepts</Link> for examples of
          direction, or return to the{" "}
          <Link href="/">contractor website design</Link> overview on the
          homepage.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Frequently asked questions</h2>
        <div className={styles.faq}>
          <div className={styles.faqItem}>
            <h3>Is custom website design worth it for a small contractor?</h3>
            <p>
              If referrals and reputation already drive work, a clear custom site
              helps you look as capable online as you are on the job. It is
              usually a better fit than a generic template when brand and project
              proof matter.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>Do you use website templates?</h3>
            <p>
              No. EndlesslyGreene builds custom layouts for contractors rather
              than dressing a stock theme. That keeps structure and presentation
              aligned with your services and photography. See{" "}
              <Link href="/resources/custom-vs-template">
                custom website vs template
              </Link>{" "}
              for a balanced comparison.
            </p>
          </div>
          <div className={styles.faqItem}>
            <h3>What if I already have a site?</h3>
            <p>
              Many owners need{" "}
              <Link href="/services/website-redesign">
                professional website redesign
              </Link>{" "}
              instead of starting from zero. We recommend based on the site you
              have.
            </p>
          </div>
        </div>
        <p>
          <Link href="/#contact">Get in touch</Link> when you want custom
          website design that represents your contracting business with the same
          care you put into the work.
        </p>
      </section>
    </ContentShell>
  );
}
