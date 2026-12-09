"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Dot + lagging ring cursor. Hidden via CSS (.custom-cursor) on touch devices;
 * native cursor is only swapped out when the pointer is fine and motion is allowed.
 */
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 50 });
  const dotY = useSpring(y, { stiffness: 900, damping: 50 });
  const ringX = useSpring(x, { stiffness: 180, damping: 20, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 180, damping: 20, mass: 0.6 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setHover(!!target?.closest("a, button, [data-cursor]"));
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [reduce, x, y]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-[60] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        aria-hidden="true"
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-[59] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/70"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hover ? 2 : 1,
          backgroundColor: hover ? "rgba(139,92,246,0.18)" : "rgba(139,92,246,0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </>
  );
}
