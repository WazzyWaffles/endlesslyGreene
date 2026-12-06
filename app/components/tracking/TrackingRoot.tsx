"use client";

import { ConsentBanner } from "./ConsentBanner";
import { ConsentProvider } from "./ConsentContext";
import { GoogleTagManager } from "./GoogleTagManager";
import { TrackingEffects } from "./TrackingEffects";

/** Client boundary for consent, GTM, and engagement listeners. */
export function TrackingRoot({ children }: { children: React.ReactNode }) {
  return (
    <ConsentProvider>
      <GoogleTagManager />
      <TrackingEffects />
      <ConsentBanner />
      {children}
    </ConsentProvider>
  );
}
