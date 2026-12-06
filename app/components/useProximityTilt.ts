"use client";

import {
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import { useEffect, useRef } from "react";

type ProximityTiltOptions = {
  /** Master switch — false for reduced motion, touch, or unmounted. */
  enabled: boolean;
  /** Max rotateY in degrees (horizontal turn). */
  maxRotateY?: number;
  /** Max rotateX in degrees (vertical turn). */
  maxRotateX?: number;
  /** Extra translate in px for depth. */
  depth?: number;
  /** CSS perspective in px. */
  perspective?: number;
  /**
   * How far past the device bounds the influence extends,
   * as a fraction of the larger device side.
   */
  proximityScale?: number;
};

/** Soft, well-damped spring — tracks cleanly and settles home without buzz. */
const spring = {
  stiffness: 86,
  damping: 28,
  mass: 0.5,
  restDelta: 0.001,
  restSpeed: 0.01,
} as const;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Soften response near center so tiny pointer noise doesn't twitch the screen,
 * while keeping full authority toward the edges.
 */
function softAxis(n: number) {
  const a = Math.abs(n);
  return n * (0.28 + 0.72 * a);
}

/**
 * Pointer-reactive screen tilt driven entirely by MotionValues.
 * Updates never call setState — only MotionValue.set — so React does not
 * re-render on pointer move.
 *
 * measureRef should sit on a *layout-stable* ancestor (the device slot), not
 * on the floating/tilting node. That keeps proximity math from fighting the
 * continuous float animation.
 */
export function useProximityTilt({
  enabled,
  maxRotateY = 7,
  maxRotateX = 4,
  depth = 3,
  perspective = 1400,
  proximityScale = 0.65,
}: ProximityTiltOptions) {
  const measureRef = useRef<HTMLDivElement>(null);

  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);

  const rotateX = useSpring(targetRotateX, spring);
  const rotateY = useSpring(targetRotateY, spring);

  const x = useTransform(rotateY, (value) => (-value / maxRotateY) * depth);
  const y = useTransform(rotateX, (value) => (value / maxRotateX) * depth);

  useEffect(() => {
    const reset = () => {
      targetRotateX.set(0);
      targetRotateY.set(0);
    };

    if (!enabled) {
      reset();
      return;
    }

    let frame = 0;
    let pending: PointerEvent | null = null;

    const apply = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        reset();
        return;
      }

      const node = measureRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        reset();
        return;
      }

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const pad = Math.max(rect.width, rect.height) * proximityScale;

      const outsideX =
        event.clientX < rect.left
          ? rect.left - event.clientX
          : event.clientX > rect.right
            ? event.clientX - rect.right
            : 0;
      const outsideY =
        event.clientY < rect.top
          ? rect.top - event.clientY
          : event.clientY > rect.bottom
            ? event.clientY - rect.bottom
            : 0;
      const outsideDist = Math.hypot(outsideX, outsideY);

      if (outsideDist >= pad) {
        reset();
        return;
      }

      // Smoothstep approach: 0 at outer edge, 1 on/inside the device.
      const t = 1 - outsideDist / pad;
      const strength = t * t * (3 - 2 * t);

      const nx = softAxis(
        clamp((event.clientX - cx) / (rect.width / 2), -1, 1),
      );
      const ny = softAxis(
        clamp((event.clientY - cy) / (rect.height / 2), -1, 1),
      );

      targetRotateY.set(-nx * maxRotateY * strength);
      targetRotateX.set(ny * maxRotateX * strength);
    };

    const onPointerMove = (event: PointerEvent) => {
      pending = event;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (pending) {
          apply(pending);
          pending = null;
        }
      });
    };

    const onPointerLeave = () => {
      pending = null;
      reset();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      reset();
    };
  }, [
    enabled,
    maxRotateX,
    maxRotateY,
    proximityScale,
    targetRotateX,
    targetRotateY,
  ]);

  const style: MotionStyle = {
    rotateX,
    rotateY,
    x,
    y,
    transformPerspective: perspective,
    transformOrigin: "center center",
  };

  return { measureRef, style };
}
