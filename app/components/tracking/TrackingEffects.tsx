"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  trackPageView,
  trackScrollEngagement,
} from "../../../lib/tracking";
import { useConsent } from "./ConsentContext";

/**
 * Fires page_view and scroll_engagement only after analytics consent.
 * Resets page-view guard when consent is withdrawn so a later Accept
 * can record a fresh page_view.
 */
export function TrackingEffects() {
  const pathname = usePathname();
  const { trackingAllowed, ready } = useConsent();
  const lastPageViewPath = useRef<string | null>(null);

  useEffect(() => {
    if (!trackingAllowed) {
      lastPageViewPath.current = null;
    }
  }, [trackingAllowed]);

  useEffect(() => {
    if (!ready || !trackingAllowed || !pathname) return;
    if (lastPageViewPath.current === pathname) return;
    lastPageViewPath.current = pathname;
    trackPageView({ page_path: pathname });
  }, [pathname, trackingAllowed, ready]);

  useEffect(() => {
    if (!ready || !trackingAllowed) return;

    const thresholds = [25, 50, 75, 90];
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const height = doc.scrollHeight - doc.clientHeight;
      if (height <= 0) return;
      const percent = (scrollTop / height) * 100;
      for (const threshold of thresholds) {
        if (percent >= threshold) {
          trackScrollEngagement(threshold, pathname || "/");
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [trackingAllowed, ready, pathname]);

  return null;
}
