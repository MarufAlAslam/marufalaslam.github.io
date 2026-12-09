"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Fixed backdrop: drifting aurora blobs plus an interactive particle network. */
export function Background() {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    type Particle = { x: number; y: number; vx: number; vy: number };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(85, Math.floor((width * height) / 19000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      const LINK = 14000;
      const MOUSE = 26000;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        ctx.fillStyle = "rgba(196,181,253,0.7)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.2, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
          if (d < LINK) {
            ctx.strokeStyle = `rgba(139,92,246,${(1 - d / LINK) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const md = (a.x - mouse.x) ** 2 + (a.y - mouse.y) ** 2;
        if (md < MOUSE) {
          ctx.strokeStyle = `rgba(34,211,238,${(1 - md / MOUSE) * 0.45})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -top-40 -left-32 h-[38rem] w-[38rem] rounded-full bg-violet-600/25 blur-[120px]"
        animate={reduce ? undefined : { x: [0, 120, -60, 0], y: [0, 80, 160, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-cyan-500/20 blur-[120px]"
        animate={reduce ? undefined : { x: [0, -140, 40, 0], y: [0, 120, -60, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/3 h-[32rem] w-[32rem] rounded-full bg-pink-500/15 blur-[120px]"
        animate={reduce ? undefined : { x: [0, 90, -110, 0], y: [0, -100, 40, 0], scale: [1, 1.2, 1, 1] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-80" />
    </div>
  );
}
