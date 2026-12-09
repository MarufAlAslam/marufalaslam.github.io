"use client";

import { motion } from "motion/react";
import type { Dictionary } from "@/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-white/10 px-6 pt-20 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12">
        {/* The companion robot points at this button once the reader reaches the bottom */}
        <motion.a
          href="#top"
          data-cursor
          data-robot-anchor="footer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{ boxShadow: ["0 0 0 0 rgba(139,92,246,0.5)", "0 0 0 16px rgba(139,92,246,0)"] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="glass rounded-full px-7 py-3.5 text-sm font-semibold"
        >
          {dict.footer.backToTop} ↑
        </motion.a>

        <div className="flex w-full flex-col items-center justify-between gap-4 text-xs text-zinc-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Maruf Hossain · {dict.footer.rights}
          </p>
          <p className="font-mono">{dict.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
