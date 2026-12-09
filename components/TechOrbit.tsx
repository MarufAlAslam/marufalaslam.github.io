"use client";

import { motion, useReducedMotion } from "motion/react";
import { RING_TECH, TechIcon } from "./TechIcon";

// Deterministic pseudo-random in [0, 1), so server and client render the same layout.
const rand = (i: number, salt: number) => {
  const r = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return r - Math.floor(r);
};

/** Tech logos scattered around the hero orb, each drifting on its own loop. */
export function TechOrbit() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {RING_TECH.map((tech, i) => {
        const angle = rand(i, 1) * Math.PI * 2;
        const radius = 50 + rand(i, 2) * 12; // % of the orb's size, just outside the glass
        const left = 50 + Math.cos(angle) * radius;
        const top = 50 + Math.sin(angle) * radius;
        const drift = 14 + rand(i, 3) * 14; // px
        const duration = 6 + rand(i, 4) * 4; // s
        return (
          <motion.div
            key={tech}
            className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2"
            // Rounded so the server and the browser render identical markup.
            style={{ left: `${left.toFixed(2)}%`, top: `${top.toFixed(2)}%` }}
            animate={
              reduce
                ? undefined
                : {
                    x: [0, drift, -drift * 0.6, 0],
                    y: [0, -drift * 0.8, drift * 0.7, 0],
                    rotate: [0, 12, -10, 0],
                  }
            }
            transition={{ duration, repeat: Infinity, ease: "easeInOut", delay: rand(i, 5) * -duration }}
          >
            <div className="glass flex h-full w-full items-center justify-center rounded-full p-2">
              <TechIcon name={tech} className="h-full w-full" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
