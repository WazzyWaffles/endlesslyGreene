"use client";

import { m } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { trackPortfolioProjectView } from "../../lib/tracking";
import styles from "../home.module.css";
import { conceptImages, portfolioSizes } from "./media";
import { Picture } from "./Picture";
import { useMotionPreference } from "./useMotionPreference";

const ease = [0.22, 1, 0.36, 1] as const;

const work = [
  {
    id: "atelier",
    href: "/work/atelier",
    name: "Atelier",
    trade: "Architecture",
    line: "An architectural website concept with premium photography, structured services, and a responsive layout shown in the hero.",
    imageKey: "arch-hero-cubic" as const,
    alt: "Atelier architecture website concept featuring a modern building exterior",
  },
  {
    id: "hart-copper",
    href: "/work/hart-copper",
    name: "Hart & Copper",
    trade: "Plumbing",
    line: "A plumbing website concept with a refined visual identity, considered typography, and a polished, mobile-ready experience.",
    imageKey: "bath-brass" as const,
    alt: "Hart & Copper plumbing website concept featuring brass bathroom fixtures",
  },
  {
    id: "groundwork",
    href: "/work/groundwork",
    name: "Groundwork",
    trade: "Landscape",
    line: "A landscape website concept focused on atmosphere, clarity, and a responsive presentation of outdoor project work.",
    imageKey: "terrace-stone" as const,
    alt: "Groundwork landscape website concept featuring a stone outdoor terrace",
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
  const ref = useRef<HTMLElement | null>(null);
  const media = conceptImages[project.imageKey];

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          trackPortfolioProjectView({
            project_id: project.id,
            project_name: project.name,
          });
          observer.disconnect();
        }
      },
      { threshold: 0.45, rootMargin: "0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [project.id, project.name]);

  return (
    <m.article
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      whileHover={canAnimate ? { y: -8 } : undefined}
      transition={{
        duration: canAnimate ? 0.85 : 0,
        delay: canAnimate ? index * 0.12 : 0,
        ease,
      }}
    >
      <m.div
        className={styles.cardMedia}
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        whileHover={canAnimate ? { scale: 1.045 } : undefined}
        viewport={{ once: true }}
        transition={{ duration: canAnimate ? 0.9 : 0, ease }}
      >
        <Picture
          alt={project.alt}
          sources={[...media.sources]}
          sizes={portfolioSizes}
          width={media.width}
          height={media.height}
          decoding="async"
        />
      </m.div>
      <div>
        <p>Independent concept · {project.trade}</p>
        <h3 className={displayClass}>
          <Link href={project.href}>{project.name}</Link>
        </h3>
        <span>{project.line}</span>
      </div>
    </m.article>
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
          Explore our approach to website design across the home-service industry.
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
