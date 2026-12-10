"use client";

import { m } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { trackPortfolioProjectView } from "../../lib/tracking";
import type { WorkPreviewSlug } from "../../lib/work-previews";
import styles from "../home.module.css";
import { conceptImages, portfolioSizes } from "./media";
import { Picture } from "./Picture";
import { useMotionPreference } from "./useMotionPreference";

const ease = [0.22, 1, 0.36, 1] as const;
const DESKTOP_WIDTH = 1440;
/** Fixed desktop viewport — avoids 100vh heroes ballooning into empty dark space. */
const DESKTOP_HEIGHT = 900;
/** Base flick duration; longer jumps scale up a bit. */
const FLICK_MS_MIN = 2200;
const FLICK_MS_MAX = 3200;
/** Pause while resting on a key section — long enough for fades. */
const SECTION_PAUSE_MS = 1600;
/** Ignore section stops closer than this fraction of the viewport. */
const MIN_STOP_GAP = 0.55;
/** Skip thin strips / rails that aren't real page sections. */
const SKIP_SECTION =
  /(signal-rail|trust-strip|trust-bar|demo-banner)/i;

function easeInOutSoft(t: number) {
  // Gentler than cubic — slower start/finish, softer mid motion.
  return t < 0.5
    ? 8 * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function flickDuration(distance: number) {
  return Math.min(
    FLICK_MS_MAX,
    Math.max(FLICK_MS_MIN, Math.abs(distance) * 0.95),
  );
}

function sectionDocumentTop(section: HTMLElement, root: HTMLElement) {
  const sectionRect = section.getBoundingClientRect();
  const rootRect = root.getBoundingClientRect();
  return sectionRect.top - rootRect.top;
}

type PanSignal = {
  cancelled: boolean;
  timeoutId?: number;
  wake?: () => void;
};

function wait(ms: number, signal: PanSignal) {
  return new Promise<void>((resolve) => {
    if (signal.cancelled) {
      resolve();
      return;
    }
    const finish = () => {
      if (signal.timeoutId != null) window.clearTimeout(signal.timeoutId);
      signal.timeoutId = undefined;
      signal.wake = undefined;
      resolve();
    };
    signal.wake = finish;
    signal.timeoutId = window.setTimeout(finish, ms);
  });
}

const work = [
  {
    id: "csi-roofers" as const,
    href: "https://www.preview.endlesslygreene.com/csiroofers/",
    name: "CSI Renovations",
    trade: "Roofing",
    line: "A Dallas–Fort Worth redesign that puts complimentary drone inspections up front, with clear paths for commercial and residential work.",
    imageKey: "csi-roofers" as const,
    alt: "CSI Renovations website front page featuring a dark architectural hero and drone inspection call to action",
  },
  {
    id: "mccarty-roofing" as const,
    href: "https://www.preview.endlesslygreene.com/mccartyroofing/",
    name: "McCarty Roofing",
    trade: "Roofing",
    line: "A Lynchburg specialty-roofing site built around standing seam, slate, and custom metal work—with project proof and a direct estimate path.",
    imageKey: "mccarty-roofing" as const,
    alt: "McCarty Roofing website front page featuring a residential home hero and specialty metal roofing messaging",
  },
  {
    id: "dillon-roofing" as const,
    href: "https://www.preview.endlesslygreene.com/dillonroofing/",
    name: "Dillon Roofing",
    trade: "Roofing",
    line: "A father-and-son Franklin County site that leads with local story, then splits visitors into replacement or repair estimate requests.",
    imageKey: "dillon-roofing" as const,
    alt: "Dillon Roofing website front page featuring company trucks and father-and-son roofing story",
  },
];

function ProjectCard({
  project,
  index,
  displayClass,
  canAnimate,
}: {
  project: (typeof work)[number];
  index: number;
  displayClass: string;
  canAnimate: boolean;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLIFrameElement | null>(null);
  const panSignalRef = useRef<PanSignal | null>(null);
  const rafRef = useRef<number | null>(null);
  const [inView, setInView] = useState(false);
  const [frameReady, setFrameReady] = useState(false);
  const [metrics, setMetrics] = useState({
    scale: 0.25,
    offsetX: 0,
    frameHeight: DESKTOP_HEIGHT,
  });
  const media = conceptImages[project.imageKey];
  const embedSrc = `/embed/work/${project.id as WorkPreviewSlug}?v=8`;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setInView(true);
          trackPortfolioProjectView({
            project_id: project.id,
            project_name: project.name,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "200px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [project.id, project.name]);

  useEffect(() => {
    const node = mediaRef.current;
    if (!node || typeof ResizeObserver === "undefined") return;

    const sync = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (width <= 0 || height <= 0) return;
      // Zoom out to the full desktop width (both sides), fill the media box.
      const scale = width / DESKTOP_WIDTH;
      const frameHeight = Math.max(
        DESKTOP_HEIGHT,
        Math.ceil(height / scale) + 1,
      );
      const offsetX = (width - DESKTOP_WIDTH * scale) / 2;
      setMetrics({ scale, offsetX, frameHeight });
    };

    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const getEmbedBody = useCallback(() => {
    return frameRef.current?.contentDocument?.body ?? null;
  }, []);

  const getSectionStops = useCallback(() => {
    const win = frameRef.current?.contentWindow;
    const doc = frameRef.current?.contentDocument;
    const body = doc?.body;
    if (!win || !doc || !body) return null;

    // Measure from a clean top so transformed leftover state can't skew tops.
    body.style.transition = "none";
    body.style.transform = "translate3d(0, 0, 0)";

    const pageHeight = Math.max(
      doc.documentElement.scrollHeight,
      body.scrollHeight,
    );
    const end = Math.min(0, win.innerHeight - pageHeight);
    if (end >= 0) return null;

    const minGap = win.innerHeight * MIN_STOP_GAP;
    const stops: number[] = [];
    const sections = doc.querySelectorAll("main section, body > section");

    for (const section of sections) {
      if (!(section instanceof HTMLElement)) continue;
      if (SKIP_SECTION.test(section.className)) continue;
      // Skip thin utility strips.
      if (section.offsetHeight < win.innerHeight * 0.28) continue;

      const top = sectionDocumentTop(section, body);
      // Already resting on the hero / first screen.
      if (top < win.innerHeight * 0.55) continue;

      // Park the section near the top of the miniature frame.
      const y = Math.max(end, -(top - 20));
      const prev = stops[stops.length - 1];
      if (prev != null && Math.abs(prev - y) < minGap) continue;
      stops.push(y);
    }

    // Always finish at the true bottom.
    const last = stops[stops.length - 1];
    if (last == null || last > end + 64) stops.push(end);
    else stops[stops.length - 1] = end;

    // Fallback: if sections didn't resolve, use a few even rests so we
    // never collapse into one full-page swipe.
    if (stops.length < 3) {
      const fallback = [
        end * 0.28,
        end * 0.55,
        end * 0.78,
        end,
      ].map((y) => Math.round(y));
      return fallback;
    }

    return stops.map((y) => Math.round(y));
  }, []);

  const stopPan = useCallback(() => {
    if (panSignalRef.current) {
      panSignalRef.current.cancelled = true;
      panSignalRef.current.wake?.();
    }
    panSignalRef.current = null;
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const revealInView = useCallback(() => {
    const win = frameRef.current?.contentWindow;
    const doc = frameRef.current?.contentDocument;
    if (!win || !doc) return;

    const viewH = win.innerHeight;
    doc.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      const rect = node.getBoundingClientRect();
      // Only while resting: fade blocks that are clearly on screen.
      if (rect.top < viewH * 0.82 && rect.bottom > viewH * 0.1) {
        // Force a fresh transition start.
        void node.offsetWidth;
        node.classList.add("is-visible");
      }
    });
  }, []);

  const resetReveals = useCallback(() => {
    const win = frameRef.current?.contentWindow;
    const doc = frameRef.current?.contentDocument;
    if (!win || !doc) return;

    const viewH = win.innerHeight;
    doc.querySelectorAll("[data-reveal]").forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      const rect = node.getBoundingClientRect();
      const onFirstScreen =
        rect.top < viewH * 0.7 && rect.bottom > viewH * 0.08;
      if (onFirstScreen) {
        node.classList.add("is-visible");
      } else {
        node.classList.remove("is-visible");
      }
    });
  }, []);

  const setBodyY = useCallback(
    (y: number) => {
      const body = getEmbedBody();
      if (!body) return;
      body.style.transition = "none";
      body.style.transform = `translate3d(0, ${y}px, 0)`;
    },
    [getEmbedBody],
  );

  const animateFlick = useCallback(
    (from: number, to: number, duration: number, signal: PanSignal) =>
      new Promise<void>((resolve) => {
        const started = performance.now();
        const tick = (now: number) => {
          if (signal.cancelled) {
            rafRef.current = null;
            resolve();
            return;
          }
          const t = Math.min(1, (now - started) / duration);
          setBodyY(from + (to - from) * easeInOutSoft(t));
          if (t < 1) {
            rafRef.current = requestAnimationFrame(tick);
          } else {
            rafRef.current = null;
            resolve();
          }
        };
        rafRef.current = requestAnimationFrame(tick);
      }),
    [setBodyY],
  );

  const resetPan = useCallback(() => {
    stopPan();
    setBodyY(0);
    resetReveals();
  }, [resetReveals, setBodyY, stopPan]);

  const startPan = useCallback(() => {
    if (!canAnimate) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }

    const stops = getSectionStops();
    if (!stops?.length) return;

    stopPan();
    const signal = { cancelled: false };
    panSignalRef.current = signal;
    setBodyY(0);
    // Hide below-fold blocks so each section stop can fade them in.
    resetReveals();

    void (async () => {
      let y = 0;
      for (let i = 0; i < stops.length; i++) {
        if (signal.cancelled) return;
        const next = stops[i]!;
        // Move first with no reveal triggers — body transform updates kill CSS fades.
        await animateFlick(y, next, flickDuration(next - y), signal);
        if (signal.cancelled) return;
        y = next;
        // Body is resting: now play the section fade-ins.
        revealInView();
        if (i < stops.length - 1) {
          await wait(SECTION_PAUSE_MS, signal);
        }
      }
    })();
  }, [
    animateFlick,
    canAnimate,
    getSectionStops,
    resetReveals,
    revealInView,
    setBodyY,
    stopPan,
  ]);

  useEffect(() => () => stopPan(), [stopPan]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    node.addEventListener("pointerenter", startPan);
    node.addEventListener("pointerleave", resetPan);
    node.addEventListener("focusin", startPan);
    node.addEventListener("focusout", resetPan);

    return () => {
      node.removeEventListener("pointerenter", startPan);
      node.removeEventListener("pointerleave", resetPan);
      node.removeEventListener("focusin", startPan);
      node.removeEventListener("focusout", resetPan);
    };
  }, [resetPan, startPan]);

  const stageStyle = {
    "--preview-scale": metrics.scale,
    "--preview-offset-x": `${metrics.offsetX}px`,
    "--frame-height": `${metrics.frameHeight}px`,
  } as CSSProperties;

  return (
    <m.a
      ref={ref}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: canAnimate ? 0.85 : 0,
        delay: canAnimate ? index * 0.12 : 0,
        ease,
      }}
    >
      <div ref={mediaRef} className={styles.cardMedia}>
        <div className={styles.cardPoster} aria-hidden={frameReady}>
          <Picture
            alt={project.alt}
            sources={[...media.sources]}
            sizes={portfolioSizes}
            width={media.width}
            height={media.height}
            decoding="async"
          />
        </div>
        {inView ? (
          <div className={styles.cardPreview}>
            <div className={styles.cardStage} style={stageStyle}>
              <iframe
                ref={frameRef}
                className={styles.cardFrame}
                src={embedSrc}
                title={`${project.name} live website preview`}
                tabIndex={-1}
                onLoad={() => {
                  setFrameReady(true);
                  resetPan();
                  // Let the first-screen reveals play after the miniature mounts.
                  window.setTimeout(() => revealInView(), 80);
                }}
              />
            </div>
          </div>
        ) : null}
      </div>
      <div>
        <p>Website demo · {project.trade}</p>
        <h3 className={displayClass}>{project.name}</h3>
        <span>{project.line}</span>
      </div>
    </m.a>
  );
}

export function Work({ displayClass }: { displayClass: string }) {
  const { canAnimate } = useMotionPreference();

  return (
    <section id="work" className={styles.block}>
      <m.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-12% 0px" }}
        transition={{ duration: canAnimate ? 0.8 : 0, ease }}
      >
        <p className={styles.kicker}>Work</p>
        <h2 className={displayClass}>Selected work.</h2>
        <p className={styles.intro}>
          Strong contractor websites show completed work clearly, keep services
          easy to scan, and feel credible on a phone. The concepts below are
          original EndlesslyGreene directions for roofing and related
          home-service businesses—visual proof of how we approach layout, story,
          and conversion paths. Explore a live miniature, then tell us what your
          company needs to communicate.
        </p>
      </m.div>
      <div className={styles.cards}>
        {work.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            displayClass={displayClass}
            canAnimate={canAnimate}
          />
        ))}
      </div>
    </section>
  );
}
