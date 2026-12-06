"use client";

import { motion } from "motion/react";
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
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: canAnimate ? 0.85 : 0, ease }}
    >
      {children}
    </motion.section>
  );
}

export function Chips() {
  const { canAnimate } = useMotionPreference();
  const items = ["Website design", "Development", "Hosting", "Maintenance"];

  return (
    <>
      <motion.p
        className={styles.strip}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: canAnimate ? 0.7 : 0, ease }}
      >
        Website design, development, hosting, and maintenance.
      </motion.p>
      <motion.ul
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
          <motion.li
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
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
}
