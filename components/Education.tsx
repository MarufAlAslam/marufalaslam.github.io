"use client";

import { motion } from "motion/react";
import type { Dictionary } from "@/dictionaries";
import { Reveal } from "./primitives/Reveal";
import { SectionHeading } from "./primitives/SectionHeading";
import { TiltCard } from "./primitives/TiltCard";

export function Education({ dict }: { dict: Dictionary }) {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading eyebrow={dict.education.eyebrow} title={dict.education.title} anchor="education" />

      <div className="grid gap-6 md:grid-cols-2">
        {dict.education.items.map((item, i) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, rotateX: -35, y: 50 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1200 }}
          >
            <TiltCard className="glass h-full rounded-3xl p-8" max={6}>
              {item.current && (
                <span className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {item.period}
                </span>
              )}
              {!item.current && <p className="mb-4 font-mono text-xs text-zinc-400">{item.period}</p>}
              <h3 className="font-display text-2xl font-semibold">{item.degree}</h3>
              <p className="mt-2 text-zinc-300">{item.school}</p>
              {item.detail && <p className="mt-4 text-sm leading-relaxed text-zinc-400">{item.detail}</p>}
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <Reveal className="mt-20">
        <h3 className="font-display text-2xl font-semibold">{dict.education.languagesTitle}</h3>
      </Reveal>
      <div data-robot-anchor="languages" className="mt-8 grid gap-8 md:grid-cols-3">
        {dict.education.languages.map((lang, li) => (
          <Reveal key={lang.name} delay={li * 0.1}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-xl">{lang.name}</span>
              <span className="text-right font-mono text-xs text-zinc-400">{lang.level}</span>
            </div>
            <div data-robot-lang={li} className="mt-4 flex gap-1.5">
              {Array.from({ length: 6 }, (_, i) => (
                <motion.span
                  key={i}
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: li * 0.15 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-2 flex-1 origin-bottom rounded-full ${
                    i < lang.dots ? "bg-linear-to-r from-violet-500 to-cyan-400" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
