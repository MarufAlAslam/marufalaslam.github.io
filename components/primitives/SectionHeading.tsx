"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";
import { Reveal } from "./Reveal";
import { SplitText } from "./SplitText";

export function SectionHeading({
  eyebrow,
  title,
  anchor,
  robotTitle,
}: {
  eyebrow: string;
  title: string;
  anchor?: string;
  /** Where the robot stands on small screens (beside or above this title). */
  robotTitle?: string;
}) {
  return (
    <div data-robot-block={robotTitle} className="mb-16">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
      </Reveal>
      <h2 data-robot-anchor={anchor} data-robot-title={robotTitle} className="mt-4 w-fit font-display text-4xl font-bold tracking-tight md:text-6xl">
        <SplitText text={title} inView stagger={0.025} />
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
        data-robot-line={anchor}
        className="mt-6 h-px origin-left bg-linear-to-r from-violet-500 via-cyan-400 to-transparent"
      />
    </div>
  );
}
