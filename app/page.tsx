import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import { Chips, Reveal } from "./components/Reveal";
import { Hero } from "./components/Hero";
import { Inquiry } from "./components/Inquiry";
import { SiteHeader } from "./components/SiteHeader";
import { FooterLegal } from "./components/tracking/FooterLegal";
import { Work } from "./components/Work";
import styles from "./home.module.css";

/** Homepage inherits root metadata; keep a self-canonical only. */
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const display = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const sans = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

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
  return (
    <div className={`${styles.page} ${sans.className}`}>
      <SiteHeader />

      <main id="top">
        <Hero displayClass={display.className} sansClass={sans.className} />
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
      </main>

      <footer className={styles.footer}>
        <span>EndlesslyGreene</span>
        <span>Web design for contractors and home-service businesses.</span>
        <FooterLegal />
      </footer>
    </div>
  );
}
