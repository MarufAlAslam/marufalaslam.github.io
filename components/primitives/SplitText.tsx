"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ease } from "@/lib/motion";

/**
 * Letter-by-letter reveal. Letters inherit their state from one wrapper, so the
 * whole line animates together (on mount, or when scrolled into view).
 * With `scatter`, letters start displaced and snap into place.
 */
export function SplitText({
  text,
  className = "",
  delay = 0,
  stagger = 0.035,
  inView = false,
  scatter = false,
  letterClassName = "",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
  scatter?: boolean;
  /** Classes applied to each letter (e.g. a gradient, so letters that fly outside the line keep their colour). */
  letterClassName?: string;
}) {
  const reduce = useReducedMotion();

  const wrapper: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const letter: Variants = {
    hidden: { y: "110%", opacity: 0, rotateX: -80 },
    show: { y: "0%", opacity: 1, rotateX: 0, transition: { duration: 0.8, ease } },
  };

  const words = text.split(" ");
  let n = 0;

  return (
    <motion.span
      className={className}
      aria-label={text}
      style={{ perspective: 600 }}
      variants={wrapper}
      initial={reduce ? false : "hidden"}
      {...(inView ? { whileInView: "show", viewport: { once: true } } : { animate: "show" })}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap" aria-hidden="true">
          {Array.from(word).map((ch) => {
            const i = n++;
            const variants: Variants = scatter
              ? {
                  // Broken letters start visible, stacked in a column above the name, then drop into place one by one.
                  hidden: {
                    x: 0,
                    y: -(24 + (i % 4) * 18),
                    rotate: ((i % 3) - 1) * 10,
                    opacity: 1,
                  },
                  show: { x: 0, y: 0, rotate: 0, opacity: 1, transition: { duration: 0.6, ease } },
                }
              : letter;
            return (
              <span key={i} className={scatter ? "inline-block" : "inline-block overflow-hidden align-bottom"}>
                <motion.span className={`inline-block ${letterClassName}`} variants={variants}>
                  {ch}
                </motion.span>
              </span>
            );
          })}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}
