"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

/** Smooth wheel, trackpad, keyboard and #anchor scrolling. Off when the user prefers reduced motion. */
export function SmoothScroll() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Keyboard scrolling: animate the same steps the browser would take.
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable='true']")) return;

      const page = window.innerHeight * 0.85;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const current = lenis.targetScroll;
      let to: number | null = null;

      switch (e.key) {
        case "ArrowDown":
          to = current + 80;
          break;
        case "ArrowUp":
          to = current - 80;
          break;
        case "PageDown":
          to = current + page;
          break;
        case "PageUp":
          to = current - page;
          break;
        case " ":
          // Space on a focused button or link should still activate it.
          if (target.closest("a, button, [role='button']")) return;
          to = e.shiftKey ? current - page : current + page;
          break;
        case "Home":
          to = 0;
          break;
        case "End":
          to = max;
          break;
        default:
          return;
      }

      e.preventDefault();
      lenis.scrollTo(Math.max(0, Math.min(max, to)), { duration: 0.8 });
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduce]);

  return null;
}
