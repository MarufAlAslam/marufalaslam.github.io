"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Dictionary } from "@/dictionaries";
import { containerVariants, itemVariants } from "@/lib/motion";
import { SectionHeading } from "./primitives/SectionHeading";
import { TiltCard } from "./primitives/TiltCard";

export function Experience({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.8"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" ref={ref} className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading eyebrow={dict.experience.eyebrow} title={dict.experience.title} robotTitle="experience" />

      <div className="relative">
        {/* Track + line that draws itself as you scroll */}
        <div className="absolute top-0 left-4 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
        <motion.div
          style={{ scaleY: line }}
          className="absolute top-0 left-4 h-full w-px origin-top bg-linear-to-b from-violet-500 via-cyan-400 to-pink-400 md:left-1/2 md:-translate-x-1/2"
        />

        <ol className="space-y-16">
          {dict.experience.items.map((item, i) => {
            const onLeft = i % 2 === 0;
            return (
              <li
                key={`${item.company}-${item.period}`}
                data-robot-anchor={`experience-${i}`}
                className="relative pl-12 md:grid md:grid-cols-2 md:gap-x-10 md:pl-0"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.15 }}
                  className="absolute top-2 left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_20px_4px_rgba(139,92,246,0.6)] md:left-1/2"
                />

                <motion.div
                  initial={{ opacity: 0, x: onLeft ? -90 : 90, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className={onLeft ? "md:col-start-1" : "md:col-start-2"}
                >
                  <TiltCard className="glass rounded-3xl p-7 md:p-8" max={6}>
                    <p className="font-mono text-xs text-zinc-400">
                      {item.period} · {item.location}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-semibold">{item.role}</h3>
                    <p className="text-violet-300">{item.company}</p>

                    <motion.ul
                      variants={containerVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, margin: "-60px" }}
                      className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-300"
                    >
                      {item.bullets.map((b) => (
                        <motion.li key={b} variants={itemVariants} className="flex gap-3">
                          <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-cyan-400" />
                          <span>{b}</span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </TiltCard>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
