"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { Magnetic } from "./primitives/Magnetic";
import { Reveal } from "./primitives/Reveal";
import { SectionHeading } from "./primitives/SectionHeading";

export function Contact({ dict }: { dict: Dictionary }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(dict.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable: the mailto link still works.
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-32">
      <SectionHeading eyebrow={dict.contact.eyebrow} title={dict.contact.title} robotTitle="contact" />

      <Reveal>
        <p className="max-w-2xl text-lg text-zinc-400">{dict.contact.text}</p>
      </Reveal>

      <Reveal delay={0.15}>
        <a
          href={`mailto:${dict.contact.email}`}
          data-cursor
          data-robot-anchor="contact"
          className="group relative mt-12 inline-block font-display text-[clamp(1.5rem,5vw,3.75rem)] font-semibold break-all"
        >
          <span className="text-gradient">{dict.contact.email}</span>
          <span className="absolute -bottom-2 left-0 h-0.5 w-full origin-left scale-x-0 bg-linear-to-r from-violet-400 to-cyan-300 transition-transform duration-500 group-hover:scale-x-100" />
        </a>
      </Reveal>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <Magnetic>
          <button
            type="button"
            onClick={copyEmail}
            data-cursor
            className="glass relative min-w-44 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-colors hover:bg-white/10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -14, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="inline-block"
              >
                {copied ? dict.contact.copied : dict.contact.copy}
              </motion.span>
            </AnimatePresence>
          </button>
        </Magnetic>

        {dict.contact.social.map((s) => (
          <Magnetic key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="glass inline-flex rounded-full px-6 py-3 text-sm font-medium transition-colors hover:bg-white/10"
            >
              {s.label} ↗
            </a>
          </Magnetic>
        ))}
      </div>

      <Reveal delay={0.2}>
        <p className="mt-16 font-mono text-xs text-zinc-500">{dict.contact.location}</p>
      </Reveal>
    </section>
  );
}
