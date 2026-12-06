"use client";

import { useEffect, useState } from "react";

/**
 * Browser motion preferences must not be read during SSR or the first
 * client render. Motion's own useReducedMotion() initializes matchMedia
 * synchronously on the client, which can diverge from the server HTML.
 *
 * Always treat the first paint as "not ready", then resolve preference
 * after mount.
 *
 * Important: desktop Firefox (and Safari) honor the OS “Reduce motion”
 * accessibility setting via prefers-reduced-motion. Some embedded Chromium
 * shells do not always mirror that OS flag the same way, which can look like
 * a Firefox-only animation bug when the preference is actually enabled.
 */
export function useMotionPreference() {
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(media.matches);

    sync();
    setMounted(true);

    // Modern browsers: addEventListener. Older WebKit: addListener.
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", sync);
      return () => media.removeEventListener("change", sync);
    }

    media.addListener(sync);
    return () => media.removeListener(sync);
  }, []);

  const reduce = mounted && prefersReducedMotion;
  const canAnimate = mounted && !prefersReducedMotion;

  return { mounted, reduce, canAnimate };
}
