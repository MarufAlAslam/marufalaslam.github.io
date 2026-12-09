"use client";

import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import { Fragment, useRef } from "react";
import type { Dictionary } from "@/dictionaries";
import { CountUp } from "./primitives/CountUp";
import { Reveal } from "./primitives/Reveal";
import { SectionHeading } from "./primitives/SectionHeading";
import { TiltCard } from "./primitives/TiltCard";

export function About({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const words = dict.about.profile.split(" ");

  return (
    <section id="about" ref={ref} className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading eyebrow={dict.about.eyebrow} title={dict.about.title} robotTitle="about" />

      {/* Words light up one by one as you scroll */}
      <p
        data-robot-anchor="about"
        className="max-w-4xl font-display text-2xl leading-snug text-zinc-200 md:text-4xl md:leading-[1.3]"
      >
        {words.map((word, i) => (
          <Fragment key={i}>
            <ScrollWord word={word} index={i} total={words.length} progress={scrollYProgress} />{" "}
          </Fragment>
        ))}
      </p>

      <div className="mt-20 grid gap-6 md:grid-cols-3">
        {dict.about.highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 0.1}>
            <TiltCard className="glass h-full rounded-3xl p-7">
              <p className="font-mono text-xs tracking-widest text-violet-300 uppercase">{h.label}</p>
              <p className="mt-3 font-display text-xl">{h.value}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      <div data-robot-anchor="stats" className="mt-44 grid grid-cols-3 gap-6 border-y border-white/10 py-14 text-center">
        {dict.about.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <p data-robot-stat={i} className="font-display text-5xl font-bold text-gradient md:text-7xl">
              <CountUp to={s.value} />
            </p>
            <p className="mt-2 text-xs text-zinc-400 md:text-sm">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.8;
  const opacity = useTransform(progress, [start, start + 0.2], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}
