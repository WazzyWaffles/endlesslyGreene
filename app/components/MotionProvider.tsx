"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Shared Motion feature set (transforms/opacity — no layout/drag plugins).
 * Child components import `m` from motion/react under LazyMotion strict mode.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
