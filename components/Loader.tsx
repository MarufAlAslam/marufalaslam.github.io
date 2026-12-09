"use client";

import { animate, AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { Logo } from "./Logo";
import { RobotFigure } from "./robot/RobotFigure";

const SEEN_KEY = "intro-seen";
const LOAD_MS = 2400;

/** Intro screen: the guide robot welcomes the visitor while the page loads. Shown once per tab session. */
export function Loader({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [taps, setTaps] = useState(0);
  const [look, setLook] = useState(0);
  const robotRef = useRef<HTMLDivElement>(null);
  const jumping = useRef(false);

  // Skip the intro for reduced motion or a repeat visit in the same tab.
  useEffect(() => {
    if (!reduce && sessionStorage.getItem(SEEN_KEY)) {
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }
    if (reduce) {
      const t = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(t);
    }
  }, [reduce]);

  // Keep the page still behind the intro.
  useEffect(() => {
    if (!visible) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [visible]);

  // Progress bar, then leave.
  useEffect(() => {
    if (!visible) return;
    let leave: ReturnType<typeof setTimeout> | undefined;
    const controls = animate(0, 100, {
      duration: LOAD_MS / 1000,
      ease: "easeInOut",
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: () => {
        sessionStorage.setItem(SEEN_KEY, "1");
        leave = setTimeout(() => setVisible(false), 500);
      },
    });
    return () => {
      controls.stop();
      clearTimeout(leave);
    };
  }, [visible]);

  // The robot's eyes follow the pointer.
  useEffect(() => {
    if (!visible) return;
    const onMove = (e: PointerEvent) => {
      const half = window.innerWidth / 2 || 1;
      setLook(Math.max(-1, Math.min(1, (e.clientX - half) / half)));
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [visible]);

  const skip = () => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setVisible(false);
  };

  // Clicking the robot makes it hop and say something new.
  const tap = () => {
    if (jumping.current || !robotRef.current) return;
    jumping.current = true;
    setTaps((t) => t + 1);
    animate(robotRef.current, { y: [0, -50, 0] }, { duration: 0.6, ease: "easeOut" }).then(() => {
      jumping.current = false;
    });
  };

  const message = dict.loader.welcome[Math.min(taps, dict.loader.welcome.length - 1)];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          role="status"
          aria-live="polite"
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0b0b12]"
        >
          <div className="relative flex w-64 flex-col items-center md:w-72">
            <AnimatePresence mode="wait">
              <motion.p
                key={message}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="glass mb-4 rounded-2xl px-4 py-3 text-center text-sm text-zinc-100"
              >
                {message}
              </motion.p>
            </AnimatePresence>

            <div ref={robotRef} onClick={tap} className="w-40 cursor-pointer select-none md:w-48" role="button" aria-label="Robot">
              <RobotFigure pose="wave" mood="happy" look={look} className="w-full" />
            </div>

            <Logo className="mt-8 h-10 w-10" />

            <div className="mt-6 w-full">
              <div className="mb-2 flex justify-between font-mono text-xs text-zinc-400">
                <span>{dict.loader.loading}</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-linear-to-r from-violet-500 to-cyan-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={skip}
              className="mt-6 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {dict.loader.skip}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
