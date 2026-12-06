"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import {
  ensureGtagShim,
  getGtmId,
  initConsentDefaults,
} from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";

/**
 * Option B: load GTM only after explicit analytics consent.
 * No direct GA4 or Meta Pixel scripts.
 */
export function GoogleTagManager() {
  const { ready, trackingAllowed } = useConsent();
  const gtmId = getGtmId();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!ready || !gtmId || !trackingAllowed) {
      setShouldLoad(false);
      return;
    }
    initConsentDefaults();
    ensureGtagShim();
    setShouldLoad(true);
  }, [ready, gtmId, trackingAllowed]);

  if (!gtmId || !shouldLoad) return null;

  return (
    <>
      <Script
        id="eg-gtm"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');
          `.trim(),
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
