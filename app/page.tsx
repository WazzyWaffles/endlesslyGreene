import type { Metadata } from "next";
import { Syne } from "next/font/google";
import {
  pageSocialMetadata,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "../lib/site";
import { Chips, Reveal } from "./components/Reveal";
import { Hero } from "./components/Hero";
import { Inquiry } from "./components/Inquiry";
import { studioDisplay } from "./components/media";
import { MotionProvider } from "./components/MotionProvider";
import { SiteHeader } from "./components/SiteHeader";
import { FooterLegal } from "./components/tracking/FooterLegal";
import { Work } from "./components/Work";
import styles from "./home.module.css";

/** Homepage self-canonical + explicit social URL aligned with root metadata. */
export const metadata: Metadata = {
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

const practice = [
  {
    title: "Website design",
    text: "Custom designs that reflect your business, your brand, and the quality of your work.",
  },
  {
    title: "Website development",
    text: "Fast, responsive websites built to perform across every device.",
  },
  {
    title: "Hosting & maintenance",
    text: "Reliable hosting, ongoing updates, and technical support to keep your website running smoothly.",
  },
];

export default function HomePage() {
  // Preload the same format <picture> prefers (AVIF) so we do not double-fetch WebP+AVIF.
  const lcpAvif = studioDisplay.sources[studioDisplay.sources.length - 1].avif;
  const lcpSrcSet = studioDisplay.sources
    .map((s) => `${s.avif} ${s.width}w`)
    .join(", ");

  return (
    <div className={styles.page}>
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

          <Reveal id="services" className={styles.block}>
            <p className={styles.kicker}>Services</p>
            <h2 className={display.className}>What we do.</h2>
            <div className={styles.services}>
              {practice.map((item) => (
                <article key={item.title}>
                  <h3 className={display.className}>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal id="about" className={styles.studio}>
            <p className={styles.kicker}>About</p>
            <h2 className={display.className}>Specialized by design.</h2>
            <p>
              EndlesslyGreene is an independent web design agency dedicated to the
              home-service industry. We combine thoughtful design, modern
              development, and ongoing support to help contractors establish a
              professional online presence.
            </p>
          </Reveal>

          <Reveal id="contact" className={styles.block}>
            <p className={styles.kicker}>Contact</p>
            <h2 className={display.className}>Let&apos;s work together.</h2>
            <p className={styles.intro}>
              Have a project in mind? We&apos;d like to hear from you.
            </p>
            <Inquiry />
          </Reveal>
        </MotionProvider>
      </main>

      <footer className={styles.footer}>
        <span>EndlesslyGreene</span>
        <span>Web design for contractors and home-service businesses.</span>
        <FooterLegal />
      </footer>
    </div>
  );
}
