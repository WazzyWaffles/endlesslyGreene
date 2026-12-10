"use client";

import { m } from "motion/react";
import { useEffect, useState } from "react";
import { trackPortfolioCtaClick } from "../../lib/tracking";
import styles from "../home.module.css";
import { iphoneAtelier, studioDisplay } from "./media";
import { Picture } from "./Picture";
import { useMotionPreference } from "./useMotionPreference";
import { useProximityTilt } from "./useProximityTilt";

/** Soft settle for entrance — long ease-out, minimal overshoot feel. */
const easeOut = [0.16, 1, 0.3, 1] as const;
/** Near-sine curve for looping float (pair with repeatType: "mirror"). */
const floatEase = [0.37, 0, 0.63, 1] as const;

export function Hero({ displayClass }: { displayClass: string }) {
  const { mounted, canAnimate, reduce } = useMotionPreference();
  const [pageVisible, setPageVisible] = useState(true);
  const [monitorFloatReady, setMonitorFloatReady] = useState(false);
  const [phoneFloatReady, setPhoneFloatReady] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const sync = () => setPageVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  /** Fine pointer + hover only — disable proximity tilt on touch devices. */
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  /** Softer entrance / float travel on small viewports. */
  useEffect(() => {
    const media = window.matchMedia("(max-width: 860px)");
    const sync = () => setCompact(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  /** Fallback if entrance completion callbacks are skipped. */
  useEffect(() => {
    if (!canAnimate) return;
    const monitorTimer = window.setTimeout(
      () => setMonitorFloatReady(true),
      compact ? 1100 : 1250,
    );
    const phoneTimer = window.setTimeout(
      () => setPhoneFloatReady(true),
      compact ? 1200 : 1350,
    );
    return () => {
      window.clearTimeout(monitorTimer);
      window.clearTimeout(phoneTimer);
    };
  }, [canAnimate, compact]);

  const tiltEnabled = canAnimate && finePointer && pageVisible;

  const monitorTilt = useProximityTilt({
    enabled: tiltEnabled,
    maxRotateY: 6.5,
    maxRotateX: 3.75,
    depth: 2.5,
    perspective: 1500,
    proximityScale: 0.38,
  });

  const phoneTilt = useProximityTilt({
    enabled: tiltEnabled,
    maxRotateY: 7,
    maxRotateX: 4,
    depth: 3,
    perspective: 1400,
    proximityScale: 0.8,
  });

  /**
   * Entrance props stay identical on the server and the first client paint.
   * Animation only begins after mount, once browser preference is known.
   *
   * Device entrances keep a single shared tween so onAnimationComplete fires
   * once (clean float handoff). Copy uses per-property timing for a softer
   * opacity/transform blend.
   */
  const enter = ({
    delay,
    y,
    duration,
    scale,
    split = false,
  }: {
    delay: number;
    y: number;
    duration: number;
    scale?: number;
    split?: boolean;
  }) => {
    const hidden = {
      opacity: 0,
      y,
      ...(scale !== undefined ? { scale } : {}),
    };
    const shown = {
      opacity: 1,
      y: 0,
      ...(scale !== undefined ? { scale: 1 } : {}),
    };

    const transition = !canAnimate
      ? { duration: 0 }
      : split
        ? {
            opacity: { duration: duration * 0.82, delay, ease: easeOut },
            y: { duration, delay, ease: easeOut },
            ...(scale !== undefined
              ? { scale: { duration: duration * 0.92, delay, ease: easeOut } }
              : {}),
          }
        : {
            duration,
            delay,
            ease: easeOut,
          };

    /**
     * Keep SSR and the first client paint identical (hidden), then reveal
     * after mount. Never flip `initial` from visible → hidden after mount —
     * that blanks the page when canAnimate becomes true.
     */
    return {
      initial: hidden,
      animate: mounted ? shown : hidden,
      transition,
    };
  };

  /**
   * Floating lives on a nested wrapper so it never competes with entrance
   * transforms on the same element. Starts only after that device's entrance
   * completes. Pauses when the tab is hidden or when reduced-motion is preferred.
   *
   * Mirror repeat + sine-like ease avoids the hitch at the loop seam that
   * three-keyframe [0, peak, 0] loops often show.
   */
  const float = ({
    ready,
    distance,
    duration,
    rotate,
  }: {
    ready: boolean;
    distance: number;
    duration: number;
    rotate?: number;
  }) => {
    const resting =
      rotate !== undefined ? { y: 0, rotate: 0 } : { y: 0 };
    const drifting =
      rotate !== undefined
        ? { y: distance, rotate }
        : { y: distance };

    const shouldFloat = canAnimate && pageVisible && ready;

    const loop = (seconds: number) => ({
      duration: seconds,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: floatEase,
    });

    return {
      initial: resting,
      animate: shouldFloat ? drifting : resting,
      transition: shouldFloat
        ? {
            y: loop(duration),
            ...(rotate !== undefined
              ? {
                  // Slightly longer rotate period = less mechanical coupling.
                  rotate: loop(duration * 1.12),
                }
              : {}),
          }
        : { duration: 0.45, ease: easeOut },
    };
  };

  return (
    <section
      className={styles.hero}
      data-eg-motion={mounted ? (reduce ? "reduce" : "motion") : "pending"}
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.scene}>
          {/* measureRef on slots — layout-stable, so float doesn't jitter tilt */}
          <div className={styles.monitorSlot} ref={monitorTilt.measureRef}>
            {/* 1. Entrance — opacity / y / scale only */}
            <m.div
              {...enter({
                delay: 0,
                y: compact ? 24 : 36,
                duration: compact ? 0.95 : 1.1,
                scale: 0.97,
              })}
              onAnimationComplete={() => {
                if (canAnimate) setMonitorFloatReady(true);
              }}
            >
              {/* 2. Continuous float — independent of entrance + tilt */}
              <m.div
                className={styles.floatLayer}
                {...float({
                  ready: monitorFloatReady,
                  distance: compact ? -6 : -9,
                  duration: compact ? 6.8 : 6.4,
                })}
              >
                {/* 3. Pointer-reactive rotation — MotionValues only */}
                <m.div
                  className={styles.tiltLayer}
                  style={monitorTilt.style}
                >
                  <Picture
                    className={styles.hardware}
                    alt="Atelier architecture website concept on a Studio Display, featuring a modern glass villa at dusk"
                    sources={[...studioDisplay.sources]}
                    sizes={studioDisplay.sizes}
                    width={studioDisplay.width}
                    height={studioDisplay.height}
                    priority
                    decoding="async"
                  />
                </m.div>
              </m.div>
            </m.div>
          </div>

          <div className={styles.phoneSlot} ref={phoneTilt.measureRef}>
            <m.div
              {...enter({
                delay: 0.12,
                y: compact ? 18 : 28,
                duration: compact ? 0.9 : 1,
                scale: 0.97,
              })}
              onAnimationComplete={() => {
                if (canAnimate) setPhoneFloatReady(true);
              }}
            >
              <m.div
                className={styles.floatLayer}
                {...float({
                  ready: phoneFloatReady,
                  distance: compact ? -8 : -12,
                  duration: compact ? 7.6 : 7.2,
                  rotate: compact ? 0.4 : 0.55,
                })}
              >
                <m.div
                  className={styles.tiltLayer}
                  style={phoneTilt.style}
                >
                  <Picture
                    className={styles.hardware}
                    alt="Atelier architecture website concept on an iPhone, featuring a contemporary home hero"
                    sources={[...iphoneAtelier.sources]}
                    sizes={iphoneAtelier.sizes}
                    width={iphoneAtelier.width}
                    height={iphoneAtelier.height}
                    priority
                    decoding="async"
                  />
                </m.div>
              </m.div>
            </m.div>
          </div>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.copy}>
          <m.h1
            className={displayClass}
            {...enter({ delay: 0.28, y: 14, duration: 1, split: true })}
          >
            Premium Website Design
            <br />
            for Contractors
          </m.h1>
          <m.p
            className={styles.lede}
            {...enter({ delay: 0.4, y: 12, duration: 0.95, split: true })}
          >
            EndlesslyGreene specializes in contractor website design for
            established home-service businesses—custom sites that present your
            services, projects, and credibility, then stay dependable after
            launch.
          </m.p>
          <m.div
            className={styles.ctaGroup}
            {...enter({ delay: 0.52, y: 10, duration: 0.9, split: true })}
          >
            <a
              className={styles.primary}
              href="#work"
              onClick={() => {
                trackPortfolioCtaClick({
                  cta_id: "hero_explore_work",
                  cta_location: "hero",
                });
              }}
            >
              Explore our work <span aria-hidden="true">→</span>
            </a>
          </m.div>
        </div>
      </div>

      <p className={styles.srOnly}>
        A Studio Display and an iPhone show a fictional architectural website
        concept across screen sizes, with abstract typography in place of copy.
      </p>
    </section>
  );
}
