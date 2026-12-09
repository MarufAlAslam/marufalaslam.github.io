"use client";

import { Logo } from "./Logo";
import { TechOrbit } from "./TechOrbit";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { Dictionary } from "@/dictionaries";
import { ease } from "@/lib/motion";
import { Magnetic } from "./primitives/Magnetic";
import { SplitText } from "./primitives/SplitText";
import { TiltCard } from "./primitives/TiltCard";
import { Typewriter } from "./primitives/Typewriter";

export function Hero({ dict }: { dict: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -140]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh items-center overflow-hidden px-6 pt-32 pb-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.35fr_1fr]">
        <motion.div style={{ y: textY, opacity: textOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8, ease }}
            className="glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {dict.hero.badge}
          </motion.div>

          <p className="mb-3 font-mono text-sm text-cyan-300">
            <SplitText text={dict.hero.greeting} delay={0.1} stagger={0.03} />
          </p>

          <h1
            className="font-display text-[clamp(3.25rem,9vw,7.5rem)] leading-[0.92] font-bold tracking-tight"
          >
            {/* Anchor spans both lines so the robot clears the widest line of the name. */}
            <span data-robot-anchor="hero" className="inline-block">
              <span className="block">
                <SplitText text={dict.hero.name[0]} delay={1.6} stagger={0.22} scatter />
              </span>
              <span className="block">
                <SplitText text={dict.hero.name[1]} delay={3.2} stagger={0.22} scatter letterClassName="text-gradient" />
              </span>
            </span>
          </h1>

          <div className="mt-6 h-9 font-display text-xl text-zinc-300 md:text-2xl">
            <Typewriter words={dict.hero.roles} className="text-violet-300" />
          </div>

          <motion.p
            initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ delay: 1.1, duration: 1, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
          >
            {dict.hero.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Magnetic>
              <a
                href="#contact"
                data-cursor
                className="group relative inline-flex overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
                  {dict.hero.ctaPrimary}
                </span>
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-violet-400 via-cyan-300 to-pink-400 transition-transform duration-500 group-hover:translate-x-0" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#experience"
                data-cursor
                className="glass inline-flex rounded-full px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                {dict.hero.ctaSecondary}
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: orbY }} className="relative mx-auto aspect-square w-full max-w-md">
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease, delay: 0.4 }}
            className="h-full w-full"
          >
            <TiltCard className="h-full w-full rounded-full" max={8}>
              <div className="absolute inset-[4%] rounded-full bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,#f472b6,#8b5cf6)] opacity-50 blur-3xl spin-slow" />
              <div className="glass absolute inset-[8%] flex items-center justify-center overflow-hidden rounded-full">
                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="w-[45%]">
                  <Logo className="h-full w-full drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]" />
                </motion.div>
              </div>
              <svg viewBox="0 0 200 200" className="spin-slow pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <path id="ring-path" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0" />
                </defs>
                <text className="fill-zinc-400 font-mono" fontSize="10.5" letterSpacing="2">
                  <textPath href="#ring-path" textLength="520" lengthAdjust="spacing">
                    {dict.hero.ring}
                  </textPath>
                </text>
              </svg>
              <TechOrbit />

              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -top-2 left-6 rounded-2xl px-4 py-2.5 font-mono text-xs text-cyan-200"
              >
                React
              </motion.div>
              <motion.div
                animate={{ y: [0, 14, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="glass absolute right-0 bottom-[12%] rounded-2xl px-4 py-2.5 font-mono text-xs text-violet-200 md:-right-10"
              >
                Next.js
              </motion.div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="glass absolute -bottom-4 left-10 rounded-2xl px-4 py-2.5 font-mono text-xs text-pink-200"
              >
                TypeScript
              </motion.div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 font-mono text-xs text-zinc-500"
      >
        <span>{dict.hero.scroll}</span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 pt-1.5">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-white"
          />
        </span>
      </motion.div>
    </section>
  );
}
