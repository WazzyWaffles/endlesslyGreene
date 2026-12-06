import type { Metadata } from "next";
import { Bodoni_Moda, Libre_Franklin } from "next/font/google";
import styles from "./mast.module.css";

const display = Bodoni_Moda({ subsets: ["latin"], weight: ["500"], display: "swap" });
const sans = Libre_Franklin({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  title: "Mast prototype",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/prototypes/mast",
  },
};

export default function MastPrototype() {
  return (
    <main className={`${styles.mast} ${sans.className}`}>
      <aside>
        <p>EndlesslyGreene</p>
        <p>Work</p>
        <p>Services</p>
        <p>About</p>
        <p>Contact</p>
      </aside>
      <section className={display.className}>
        <h1>
          Hart
          <br />
          &amp; Copper
        </h1>
        <p className={sans.className}>Independent concept · Plumbing</p>
      </section>
      <figure>
        <img
          src="/concepts/bath-brass.jpg"
          alt="Hart & Copper plumbing concept photograph of brass bathroom fixtures"
        />
        <figcaption>
          <strong>Fixtures and repipes.</strong>
          <span>The quiet work behind the wall.</span>
        </figcaption>
      </figure>
    </main>
  );
}
