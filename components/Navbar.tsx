"use client";

import { Logo } from "./Logo";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { locales, type Locale } from "@/lib/i18n";
import { ease } from "@/lib/motion";

const SECTION_IDS = ["about", "experience", "skills", "education", "contact"] as const;

export function Navbar({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > previous && latest > 240);
  });

  // Highlight the section currently in the middle of the viewport.
  useEffect(() => {
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: hidden && !open ? -140 : 0, opacity: 1 }}
      transition={{ duration: 0.8, ease }}
      className="fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4"
    >
      <nav
        aria-label="Main"
        className="glass flex w-full max-w-4xl items-center justify-between rounded-full px-3 py-2"
      >
        <Link href={`/${locale}/`} className="pl-3 font-display text-sm font-semibold tracking-wide">
          <span className="flex items-center gap-2"><Logo className="h-7 w-7" /><span>Maruf<span className="text-violet-400">.</span></span></span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {SECTION_IDS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative block rounded-full px-3 py-1.5 text-sm transition-colors ${
                  active === id ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{dict.nav[id]}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LangSwitch locale={locale} label={dict.nav.switchLabel} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? dict.nav.close : dict.nav.menu}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 block h-px w-4 bg-white transition-transform duration-300 ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-px w-4 bg-white transition-transform duration-300 ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.35, ease }}
            className="glass mt-3 w-full max-w-4xl rounded-3xl p-3 md:hidden"
          >
            <ul>
              {SECTION_IDS.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 font-display text-xl hover:bg-white/5"
                  >
                    {dict.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  return (
    <nav aria-label={label} className="flex items-center rounded-full border border-white/10 p-0.5 font-mono text-xs">
      {locales.map((l) => (
        // Plain anchors on purpose: a full load always lands at the top of the page.
        <a
          key={l}
          href={`/${l}/`}
          hrefLang={l}
          aria-current={locale === l ? "true" : undefined}
          className={`relative rounded-full px-2.5 py-1 uppercase transition-colors ${
            locale === l ? "text-black" : "text-zinc-400 hover:text-white"
          }`}
        >
          {locale === l && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative">{l}</span>
        </a>
      ))}
    </nav>
  );
}
