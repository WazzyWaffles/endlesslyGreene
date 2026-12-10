"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import styles from "../home.module.css";
import { useMotionPreference } from "./useMotionPreference";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const { canAnimate } = useMotionPreference();

  return (
    <m.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: canAnimate ? 0.85 : 0, ease }}
    >
      {children}
    </m.section>
  );
}

export function Chips() {
  const { canAnimate } = useMotionPreference();
  const items = [
    "Website design",
    "Development",
    "Redesign",
    "Hosting",
    "Maintenance",
  ];

  return (
    <>
      <m.p
        className={styles.strip}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: canAnimate ? 0.7 : 0, ease }}
      >
        Website design, development, redesign, hosting, and maintenance for
        contractors.
      </m.p>
      <m.ul
        className={styles.chips}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: canAnimate ? 0.08 : 0,
            },
          },
        }}
      >
        {items.map((item) => (
          <m.li
            key={item}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: {
                opacity: 1,
                y: 0,
                transition: { duration: canAnimate ? 0.5 : 0, ease },
              },
            }}
          >
            {item}
          </m.li>
        ))}
      </m.ul>
    </>
  );
}
