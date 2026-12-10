import type { Metadata } from "next";
import Link from "next/link";
import { Syne } from "next/font/google";
import { HOME_FAQS, HOME_SERVICES } from "../lib/home-content";
import {
  pageSocialMetadata,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "../lib/site";
import { Chips, Reveal } from "./components/Reveal";
import { Hero } from "./components/Hero";
import { HomeJsonLd } from "./components/HomeJsonLd";
import { Inquiry } from "./components/Inquiry";
import { studioDisplay } from "./components/media";
import { MotionProvider } from "./components/MotionProvider";
import { SiteHeader } from "./components/SiteHeader";
import { FooterLegal } from "./components/tracking/FooterLegal";
import { Work } from "./components/Work";
import styles from "./home.module.css";

/** Homepage self-canonical + explicit social URL aligned with root metadata. */
export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  ...pageSocialMetadata({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    path: "/",
  }),
};

/** Display face only — body/sans comes from root Outfit. */
const display = Syne({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: true,
});

export default function HomePage() {
  // Preload the same format <picture> prefers (AVIF) so we do not double-fetch WebP+AVIF.
  const lcpAvif = studioDisplay.sources[studioDisplay.sources.length - 1].avif;
  const lcpSrcSet = studioDisplay.sources
    .map((s) => `${s.avif} ${s.width}w`)
    .join(", ");

  return (
    <div className={styles.page}>
      <HomeJsonLd />
      {/* Prioritize the LCP hero monitor before Motion/JS boots. */}
      <link
        rel="preload"
        as="image"
        href={lcpAvif}
        type="image/avif"
        imageSrcSet={lcpSrcSet}
        imageSizes={studioDisplay.sizes}
        fetchPriority="high"
      />

      <SiteHeader />

      <main id="top">
        <MotionProvider>
          <Hero displayClass={display.className} />
          <Chips />
          <Work displayClass={display.className} />

          <Reveal id="problems" className={styles.studio}>
            <p className={styles.kicker}>The gap</p>
            <h2 className={display.className}>Your work looks better than your website.</h2>
            <div className={styles.prose}>
              <p>
                Many contractors already win jobs through reputation, referrals,
                and jobsite presence—yet the website undercuts that standard.
                Outdated layouts, unclear services, weak project photography, and
                awkward mobile experiences make capable companies look smaller
                than they are.
              </p>
              <p>
                Homeowners comparing options online often decide before a phone
                call. Professional contractor websites close that gap with clear
                service navigation, credible proof, and a straightforward next
                step that respects how customers actually hire.
              </p>
            </div>
          </Reveal>

          <Reveal id="services" className={styles.block}>
            <p className={styles.kicker}>Services</p>
            <h2 className={display.className}>What we do.</h2>
            <p className={styles.intro}>
              EndlesslyGreene is a focused website design agency for contractors:
              custom design, development, redesign, and managed care—kept
              practical for owners who run crews, not content calendars.
            </p>
            <div className={styles.services}>
              {HOME_SERVICES.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={styles.serviceCard}
                >
                  <h3 className={display.className}>{item.name}</h3>
                  <p>{item.description}</p>
                </Link>
              ))}
            </div>
          </Reveal>

          <Reveal id="about" className={styles.studio}>
            <p className={styles.kicker}>Industries</p>
            <h2 className={display.className}>Specialized by design.</h2>
            <div className={styles.prose}>
              <p>
                EndlesslyGreene is an independent web design company dedicated to
                contractors and home-service businesses. We concentrate on the
                trades where visual credibility and clear services matter most:{" "}
                <Link href="/industries/roofing">roofing website design</Link>,{" "}
                <Link href="/industries/hvac">HVAC website design</Link>, and{" "}
                <Link href="/industries/remodeling">
                  remodeling website design
                </Link>
                —along with related construction and field-service companies that
                need the same standard.
              </p>
              <p>
                Roofing sites need project proof and service clarity.
                HVAC contractor websites must make heating, cooling, and service
                paths obvious on a phone. Remodeling companies need galleries that
                show craftsmanship without burying the inquiry. Home service
                website design is not a generic brochure; it is industry-aware
                presentation built for how those customers hire.
              </p>
            </div>
          </Reveal>

          <Reveal id="process" className={styles.block}>
            <p className={styles.kicker}>Process</p>
            <h2 className={display.className}>How engagement works.</h2>
            <div className={styles.prose}>
              <p>
                We start by learning your trade, service mix, and the jobs you
                want more of. From there we shape structure and visual direction,
                then develop a responsive site that holds up in production—not a
                fragile page-builder stack you cannot maintain.
              </p>
              <p>
                Redesign projects include content and URL decisions so useful
                pages are not discarded casually. After launch, hosting and
                maintenance keep the site updated and reachable. One partnership
                can cover design through ongoing care when you want a single
                owner for the full lifecycle.
              </p>
            </div>
          </Reveal>

          <Reveal id="faq" className={styles.block}>
            <p className={styles.kicker}>FAQ</p>
            <h2 className={display.className}>Questions owners ask.</h2>
            <div className={styles.faq}>
              {HOME_FAQS.map((item) => (
                <div key={item.question} className={styles.faqItem}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal id="contact" className={styles.block}>
            <p className={styles.kicker}>Contact</p>
            <h2 className={display.className}>Let&apos;s work together.</h2>
            <p className={styles.intro}>
              Ready for contractor web design that matches the quality of your
              field work? Tell us about your company, your current site, and what
              you need the next website to accomplish. We will follow up to
              discuss fit and next steps.
            </p>
            <Inquiry />
          </Reveal>
        </MotionProvider>
      </main>

      <footer className={styles.footer}>
        <span>EndlesslyGreene</span>
        <span>Premium contractor website design for home-service businesses.</span>
        <FooterLegal />
      </footer>
    </div>
  );
}
