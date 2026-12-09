"use client";

import { motion } from "motion/react";
import type { Dictionary } from "@/dictionaries";
import { TECH_STACK } from "@/lib/tech";
import { chipVariants, containerVariants } from "@/lib/motion";
import { Reveal } from "./primitives/Reveal";
import { SectionHeading } from "./primitives/SectionHeading";
import { TiltCard } from "./primitives/TiltCard";

export function Skills({ dict }: { dict: Dictionary }) {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={dict.skills.eyebrow} title={dict.skills.title} robotTitle="skills" />
      </div>

      {/* Two opposing marquees, edges faded out */}
      <div className="space-y-4 overflow-hidden py-4 mask-[linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <Marquee items={TECH_STACK} />
        <Marquee items={[...TECH_STACK].reverse()} reverse />
      </div>

      <div data-robot-anchor="skills" className="mx-auto mt-20 grid max-w-6xl gap-6 px-6 md:grid-cols-2">
        {dict.skills.categories.map((cat, i) => (
          <Reveal key={cat.name} delay={i * 0.1}>
            <TiltCard className="glass h-full rounded-3xl p-8" max={7}>
              <h3 className="font-display text-xl font-semibold">{cat.name}</h3>
              <motion.ul
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="mt-6 flex flex-wrap gap-2"
              >
                {cat.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={chipVariants}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="cursor-default rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-zinc-200 transition-colors hover:border-violet-400/60 hover:bg-violet-500/15"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Two identical copies; the track moves exactly -50% for a seamless loop.
  const doubled = [...items, ...items];
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        {doubled.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="mr-4 rounded-full border border-white/10 bg-white/3 px-6 py-3 font-display text-2xl whitespace-nowrap text-zinc-300 md:text-3xl"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
