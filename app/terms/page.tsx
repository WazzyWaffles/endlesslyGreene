import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalShell,
  legalStyles as styles,
} from "../components/legal/LegalShell";
import { PageJsonLd } from "../components/PageJsonLd";
import {
  LEGAL_EFFECTIVE_DATE_DISPLAY,
  LEGAL_ENTITY_DESCRIPTION,
  pageSocialMetadata,
  SITE_CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
} from "../../lib/site";

const termsTitle = "Terms of Use";
const termsDescription = `Basic terms for using the ${SITE_NAME} website.`;

export const metadata: Metadata = {
  title: termsTitle,
  description: termsDescription,
  alternates: { canonical: "/terms" },
  ...pageSocialMetadata({
    title: `${termsTitle} | ${SITE_NAME}`,
    description: termsDescription,
    path: "/terms",
  }),
};

export default function TermsPage() {
  return (
    <LegalShell kicker="Terms" title="Terms of Use" current="terms">
      <PageJsonLd
        path="/terms"
        name={termsTitle}
        description={termsDescription}
      />
      <p className={styles.meta}>Effective: {LEGAL_EFFECTIVE_DATE_DISPLAY}</p>
      <p className={styles.lede}>
        These Terms of Use apply to {SITE_URL}, operated by {SITE_NAME} (
        {LEGAL_ENTITY_DESCRIPTION}). The site is an authority and portfolio
        website for prospects contacted through direct outreach. By using the
        site, you agree to these terms.
      </p>

      <section className={styles.section}>
        <h2>The site</h2>
        <p>
          Content on this site describes {SITE_NAME}&apos;s web design,
          development, hosting, and maintenance services for contractors and
          home-service businesses. Portfolio pieces may be independent concepts
          rather than client case studies unless clearly labeled otherwise. Site
          content is informational and is not a proposal, contract, or guarantee
          of results.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Inquiries</h2>
        <p>
          If you contact us through the site, provide accurate information and
          use the form only for lawful business inquiries. We may decline to
          respond or to take on work at our discretion. Project terms, if any,
          are set in a separate agreement.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Intellectual property</h2>
        <p>
          Text, design, branding, and other materials on this site are owned by{" "}
          {SITE_NAME} or its licensors. You may not copy, scrape, or reuse them
          for commercial purposes without prior written permission.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Acceptable use</h2>
        <p>
          Do not misuse the site, attempt to disrupt it, introduce malware, or
          use it for unlawful purposes.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Disclaimer</h2>
        <p>
          The site is provided on an “as is” and “as available” basis. To the
          fullest extent permitted by applicable law, {SITE_NAME} disclaims
          warranties of merchantability, fitness for a particular purpose, and
          non-infringement. We do not warrant that the site will be uninterrupted
          or error-free.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by applicable law, {SITE_NAME} is not
          liable for indirect, incidental, special, consequential, or punitive
          damages arising from your use of the site. Some jurisdictions do not
          allow certain limitations; where those rules apply, our liability is
          limited to the maximum extent allowed.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Privacy</h2>
        <p>
          How we handle information is described in our{" "}
          <Link href="/privacy">Privacy Policy</Link>, including cookies and
          optional Google Analytics.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Changes</h2>
        <p>
          We may update these Terms of Use by posting a revised version on this
          page. The effective line above will change when we do.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Contact</h2>
        <p>
          Questions:{" "}
          <a href={`mailto:${SITE_CONTACT_EMAIL}`}>{SITE_CONTACT_EMAIL}</a>.
        </p>
      </section>
    </LegalShell>
  );
}
