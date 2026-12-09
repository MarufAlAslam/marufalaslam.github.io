"use client";

import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/dictionaries";
import { type Held, type Mood, type Pose, RobotFigure, SpeechBubble } from "./RobotFigure";

// One robot for the whole page. It floats next to the section in view and jumps to the next one.
const W = 112; // robot width at scale 1
const H = 131; // robot height at scale 1
const MARGIN = 8;

type Place = "right" | "left" | "above" | "above-title" | "under" | "seat-line" | "title-right" | "line-right" | "line-left" | "corner";
type Jump = "walk" | "hop" | "bounce" | "leap" | "dive" | "fly";

// Each jump style has its own arc height, length, squash and spin.
const WALK_SPEED = 90; // px per second while walking along a language bar

const JUMP: Record<Jump, { duration: number; arc: number; dip: number; spin: number; bounce?: boolean }> = {
  walk: { duration: 0.9, arc: 24, dip: 1, spin: 0 },
  hop: { duration: 0.7, arc: 90, dip: 1, spin: 0 },
  bounce: { duration: 1.1, arc: 70, dip: 1, spin: 0, bounce: true },
  leap: { duration: 1.2, arc: 230, dip: 0.6, spin: 0 },
  dive: { duration: 1, arc: 160, dip: 0.2, spin: 0 },
  fly: { duration: 1.2, arc: 130, dip: 1, spin: 360 },
};

// Experience items alternate sides; each one gets a different jump so the timeline never repeats.
const EXPERIENCE_JUMPS: Jump[] = ["leap", "hop", "bounce", "fly"];

// Sections where the robot visits several targets inside one section: the element attribute it visits and how often.
const CYCLES: Record<string, { attr: string; ms: number }> = {
  stats: { attr: "data-robot-stat", ms: 1500 },
};

type Step = {
  pose: Pose;
  mood: Mood;
  held: Held;
  place: Place;
  jump: Jump;
  xFrac?: number;
  dy?: number;
  scale?: number;
  scan?: boolean;
  flip?: boolean; // upside-down
  still?: boolean; // no idle bobbing (sitting on a line, hanging from a bar)
  bubble?: boolean; // false hides the speech bubble (small screens)
  below?: boolean; // speech bubble hangs below the robot
  message: string;
};

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const BUBBLE_W = 240; // matches the w-60 class on the speech bubble

// The bubble opens away from the content the robot stands next to, so it never covers that content.
const bubbleAnchor = (place: Place): "left" | "right" =>
  place === "left" || place === "line-left" || place === "corner" ? "right" : "left";

function stepFor(id: string, heroDone: boolean, dict: Dictionary, sub = 0, mobile = false): Step {
  if (mobile && id === "experience") {
    // Small screens: the robot stays above the section title and explains that it can't follow every item.
    return { pose: "point-right", mood: "focused", held: "none", place: "above-title", jump: "hop", message: dict.robot.experienceMobile };
  }
  if (id.startsWith("experience-")) {
    // Card on the left of the timeline -> robot on the right of the line, and vice versa.
    const i = Number(id.slice("experience-".length));
    const cardOnLeft = i % 2 === 0;
    return {
      pose: cardOnLeft ? "point-left" : "point-right",
      mood: cardOnLeft ? "happy" : "proud",
      held: "none",
      place: cardOnLeft ? "line-right" : "line-left",
      jump: EXPERIENCE_JUMPS[i % EXPERIENCE_JUMPS.length],
      message: dict.experience.items[i]?.says ?? "",
    };
  }
  switch (id) {
    case "hero":
      // Beside the first word of the name, nudged up so it stays off the second line and the intro text.
      return {
        pose: heroDone ? "wave" : "work",
        mood: heroDone ? "happy" : "focused",
        held: heroDone ? "none" : "wrench",
        place: "right",
        dy: -24,
        jump: "bounce",
        bubble: !mobile,
        message: heroDone ? dict.robot.hero.done : dict.robot.hero.working,
      };
    case "about":
      return {
        pose: "read",
        mood: "neutral",
        held: "book",
        place: mobile ? "title-right" : "right",
        jump: "walk",
        scale: mobile ? 1 : 1.5,
        message: dict.robot.about.reading,
      };
    case "stats": {
      // Hops from number to number; a new line on every jump.
      const lines = dict.robot.stats;
      return {
        pose: "balance",
        mood: "happy",
        held: "none",
        place: "above",
        jump: "hop",
        message: lines[sub % lines.length],
      };
    }
    case "skills":
      return {
        pose: "thumb",
        mood: "happy",
        held: "none",
        place: mobile ? "above-title" : "right",
        jump: "fly",
        message: dict.robot.skills.done,
      };
    case "education":
      return {
        pose: "sit",
        mood: "focused",
        held: "book",
        place: "seat-line",
        jump: "walk",
        scan: true,
        still: true,
        message: dict.robot.education,
      };
    case "languages":
      // Hangs upside-down under each language bar and hops to the next one.
      return {
        pose: "walk",
        mood: "happy",
        held: "none",
        place: "under",
        jump: "hop",
        flip: true,
        below: true,
        still: true,
        message: dict.robot.languages,
      };
    case "contact":
      return {
        pose: "point-left",
        mood: "happy",
        held: "gun",
        place: mobile ? "title-right" : "right",
        jump: "leap",
        scale: 1.3,
        message: dict.robot.contact,
      };
    default:
      return { pose: "point-right", mood: "happy", held: "none", place: "left", jump: "dive", message: dict.robot.thanks };
  }
}

/** Highest y the robot may take: just below the fixed navbar when it is on screen. */
function topLimit(): number {
  // Use the navbar's resting layout (not its animated transform), so the limit holds while it slides in or out.
  const nav = document.querySelector<HTMLElement>('nav[aria-label="Main"]');
  const header = nav?.parentElement;
  if (!nav || !header) return MARGIN;
  return Math.max(MARGIN, header.offsetTop + nav.offsetHeight + 12);
}

/** The element the robot stands next to. Small screens prefer a section's title when it has one. */
function anchorElement(id: string, sub: number, mobile: boolean): HTMLElement | null {
  const cycle = CYCLES[id];
  if (cycle) return document.querySelector<HTMLElement>(`[${cycle.attr}="${sub}"]`);
  if (mobile) {
    const title = document.querySelector<HTMLElement>(`[data-robot-title="${id}"]`);
    if (title) return title;
  }
  return document.querySelector<HTMLElement>(`[data-robot-anchor="${id}"]`);
}

/** Where the robot should stand for a given anchor, in viewport pixels. `sub` picks the element inside a cycling section. */
function targetFor(id: string, step: Step, sub = 0, mobile = false): { x: number; y: number } | null {
  const el = anchorElement(id, sub, mobile);
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const s = step.scale ?? 1;
  const w = W * s;
  const h = H * s;
  const desktop = vw >= 768;
  const dy = step.dy ?? 0;

  let x: number;
  let y: number;
  switch (step.place) {
    case "right":
      x = r.right + 16;
      y = r.top + dy;
      break;
    case "left":
      x = r.left - w - 16;
      y = r.top + dy;
      break;
    case "above":
      x = r.left + r.width / 2 - w / 2;
      y = r.top - h + 14;
      break;
    case "above-title": {
      // Standing on top of the whole section header (eyebrow included), centred over the title.
      const block = document.querySelector<HTMLElement>(`[data-robot-block="${id}"]`);
      const top = block ? block.getBoundingClientRect().top : r.top;
      x = r.left + r.width / 2 - w / 2;
      y = top - h - 8;
      break;
    }
    case "title-right":
      // Beside a section title, feet on its baseline.
      x = r.right + 12;
      y = r.bottom - h * 0.99;
      break;
    case "under":
      // Upside-down: the feet (top of the figure) touch the underside of the bar.
      x = r.left + r.width / 2 - w / 2;
      y = r.bottom - 4;
      break;
    case "seat-line": {
      // Sitting on the underline of the section heading: the seat (bottom of the figure) rests on the line.
      const line = document.querySelector<HTMLElement>(`[data-robot-line="${id}"]`);
      const lineTop = line ? line.getBoundingClientRect().top : r.bottom;
      x = r.right + 16;
      y = lineTop - h * 0.99;
      break;
    }
    case "line-right":
      x = desktop ? vw / 2 + 36 : vw - w - MARGIN;
      y = r.top + 40;
      break;
    case "line-left":
      x = desktop ? vw / 2 - 36 - w : MARGIN;
      y = r.top + 40;
      break;
    case "corner":
      x = vw - w - 40;
      y = r.top + 60;
      break;
  }
  return { x: clamp(x, MARGIN, vw - w - MARGIN), y: clamp(y, topLimit(), vh - h - MARGIN) };
}

export function Companion({ dict }: { dict: Dictionary }) {
  const reduce = useReducedMotion();
  const [id, setId] = useState("hero");
  const [heroDone, setHeroDone] = useState(false);
  const [sub, setSub] = useState(0);
  const [side, setSide] = useState<"left" | "right">("left");
  const [mobileUI, setMobileUI] = useState(false);

  const idRef = useRef("hero");
  const subRef = useRef(0);
  const sideRef = useRef<"left" | "right">("left");
  const mobileRef = useRef(false);
  const heroRef = useRef(false);
  const flying = useRef(false);
  const flightId = useRef(0);
  const controls = useRef<AnimationPlaybackControls[]>([]);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dive = useMotionValue(1);
  const spin = useMotionValue(0);
  const alpha = useMotionValue(0);

  // Hero: the robot repairs the name letter by letter (last letter lands ~5.0s), then waves.
  useEffect(() => {
    const t = setTimeout(() => {
      heroRef.current = true;
      setHeroDone(true);
    }, 5300);
    return () => clearTimeout(t);
  }, []);

  // Follow the section in the middle of the viewport and glide toward its anchor (also while scrolling).
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const tick = () => {
      const vh = window.innerHeight;
      const mobile = window.innerWidth < 768;
      if (mobile !== mobileRef.current) {
        mobileRef.current = mobile;
        setMobileUI(mobile);
      }
      // Small screens: a section starts when its title appears; the experience items share the title's position.
      const pairs = Array.from(document.querySelectorAll<HTMLElement>(mobile ? "[data-robot-anchor], [data-robot-title]" : "[data-robot-anchor]"))
        .map((el) => {
          const anchor = el.dataset.robotAnchor;
          const id = !mobile
            ? anchor ?? ""
            : el.dataset.robotTitle || (anchor?.startsWith("experience-") ? "experience" : anchor === "skills" ? "" : anchor ?? "");
          return { el, id };
        })
        .filter((p) => p.id);
      let active: { el: HTMLElement; id: string } | undefined = pairs[0];
      for (const p of pairs) if (p.el.getBoundingClientRect().top <= vh * 0.7) active = p;
      // At the very bottom, nothing can reach the upper part of the screen: stay on the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = pairs[pairs.length - 1];
      }
      const next = active?.id;
      if (next && next !== idRef.current) {
        idRef.current = next;
        subRef.current = 0;
        setSub(0);
        setId(next);
      }
      const t = targetFor(idRef.current, stepFor(idRef.current, heroRef.current, dict, subRef.current, mobile), subRef.current, mobile);
      if (t && !flying.current) {
        if (mobile) {
          // Small screens: stay exactly on the target (no floating over the items).
          x.set(t.x);
          y.set(t.y);
        } else {
          x.set(x.get() + (t.x - x.get()) * 0.12);
          y.set(y.get() + (t.y - y.get()) * 0.12);
        }
      }
      // Hide the robot while its section's title is off screen (it stays beside the title, never over other content), unless it is flying.
      if (mobile) {
        const el = anchorElement(idRef.current, subRef.current, true);
        const r = el?.getBoundingClientRect();
        const visible = !!r && r.bottom > 0 && r.top < vh;
        alpha.set(flying.current || visible ? 1 : 0);
      } else {
        alpha.set(1);
      }
      // Keep the bubble on screen: use the preferred side unless it would leave the viewport.
      const cur = stepFor(idRef.current, heroRef.current, dict, subRef.current);
      const sc = cur.scale ?? 1;
      const preferred = bubbleAnchor(cur.place);
      let want: "left" | "right" = preferred;
      if (preferred === "left" && x.get() + BUBBLE_W > window.innerWidth - MARGIN) want = "right";
      else if (preferred === "right" && x.get() + W * sc - BUBBLE_W < MARGIN) want = "left";
      if (want !== sideRef.current) {
        sideRef.current = want;
        setSide(want);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce, dict, x, y, alpha]);

  // Inside a cycling section (counters, languages), move to the next element on a timer.
  useEffect(() => {
    const cycle = CYCLES[id];
    if (reduce || !cycle) return;
    const count = document.querySelectorAll(`[${cycle.attr}]`).length || 1;
    const t = setInterval(() => {
      subRef.current = (subRef.current + 1) % count;
      setSub(subRef.current);
    }, cycle.ms);
    return () => clearInterval(t);
  }, [id, reduce]);

  // Jump to the next section (or the next element of a cycling section) with that step's jump style.
  useEffect(() => {
    if (reduce || id === "languages") return;
    const mobile = window.innerWidth < 768;
    const step = stepFor(id, heroRef.current, dict, sub, mobile);
    const t = targetFor(id, step, sub, mobile);
    if (!t) return;
    const j = JUMP[step.jump];

    const my = ++flightId.current;
    controls.current.forEach((c) => c.stop());
    flying.current = true;

    const startY = y.get();
    const limit = topLimit();
    const top = Math.max(Math.min(startY, t.y) - j.arc, limit);
    // Bounce: launch, land, bounce back up a smaller arc, settle.
    const yKeys = j.bounce ? [startY, top, t.y, Math.max(t.y - j.arc * 0.35, limit), t.y] : [startY, top, t.y];
    controls.current = [
      animate(x, t.x, { duration: j.duration, ease: "easeInOut" }),
      animate(y, yKeys, { duration: j.duration, ease: "easeInOut" }),
      animate(dive, [1, j.dip, 1], { duration: j.duration, ease: "easeInOut" }),
      animate(spin, [0, j.spin], { duration: j.duration, ease: "easeInOut" }),
    ];
    Promise.all(controls.current).then(() => {
      if (my === flightId.current) {
        flying.current = false;
        spin.set(0);
      }
    });
  }, [id, sub, reduce, dict, x, y, dive, spin]);

  // Language bars: walk the length of one bar (upside-down), and jump to the next bar only when the current one ends.
  useEffect(() => {
    if (reduce || id !== "languages" || window.innerWidth < 768) return;
    let cancelled = false;
    let running: AnimationPlaybackControls[] = [];
    const bars = () => Array.from(document.querySelectorAll<HTMLElement>("[data-robot-lang]"));
    const maxX = () => window.innerWidth - W - MARGIN;
    const barStart = (r: DOMRect) => clamp(r.left, MARGIN, maxX());
    const barEnd = (r: DOMRect) => clamp(r.right - W, MARGIN, maxX());
    const barY = (r: DOMRect) => r.bottom - 4;
    const glide = (tx: number, ty: number, duration: number, ease: "linear" | "easeInOut") => {
      running = [animate(x, tx, { duration, ease }), animate(y, ty, { duration, ease })];
      return Promise.all(running);
    };
    const hop = (tx: number, ty: number, fromY: number) => {
      const j = JUMP.hop;
      const top = Math.max(Math.min(fromY, ty) - j.arc, topLimit());
      running = [
        animate(x, tx, { duration: j.duration, ease: "easeInOut" }),
        animate(y, [fromY, top, ty], { duration: j.duration, ease: "easeInOut" }),
      ];
      return Promise.all(running);
    };

    flying.current = true;
    const run = async () => {
      let k = 0;
      while (!cancelled) {
        const list = bars();
        if (list.length === 0) return;
        const bar = list[k % list.length].getBoundingClientRect();
        const sx = barStart(bar);
        const sy = barY(bar);

        // Arriving from another section: hop onto the first bar. Otherwise walk the short distance to its start.
        const dx = Math.abs(x.get() - sx);
        const dy = Math.abs(y.get() - sy);
        if (dx > 60 || dy > 60) await hop(sx, sy, y.get());
        else if (dx > 2 || dy > 2) await glide(sx, sy, Math.max(dx, 1) / WALK_SPEED, "easeInOut");
        if (cancelled) return;

        // Walk the full length of the bar.
        const ex = barEnd(bar);
        await glide(ex, sy, Math.max(ex - sx, 1) / WALK_SPEED, "linear");
        if (cancelled) return;

        // The bar has ended: jump to the start of the next one.
        const next = list[(k + 1) % list.length].getBoundingClientRect();
        const nx = barStart(next);
        const ny = barY(next);
        await hop(nx, ny, sy);
        k++;
      }
    };
    void run();

    return () => {
      cancelled = true;
      running.forEach((c) => c.stop());
      flying.current = false;
    };
  }, [id, reduce, x, y]);

  if (reduce) return null;

  const step = stepFor(id, heroDone, dict, sub, mobileUI);
  const anchor = side;

  return (
    <motion.div
      style={{ x, y, opacity: alpha }}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30"
    >
      {/* Float: gentle bob while idle */}
      <motion.div
        style={{ scale: dive, rotate: spin }}
        animate={{ y: step.still ? 0 : [0, -10, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-28"
      >
        <motion.div
          animate={{ scale: step.scale ?? 1 }}
          transition={{ duration: 0.6 }}
          style={{ transformOrigin: "0 0" }}
          className="relative"
        >
          {step.bubble !== false && (
          <AnimatePresence mode="wait">
            <SpeechBubble
              key={step.message}
              className="w-60"
              anchor={anchor}
              below={step.below}
            >
              {step.message}
            </SpeechBubble>
          </AnimatePresence>
          )}
          <RobotFigure
            pose={step.pose}
            mood={step.mood}
            held={step.held}
            scan={step.scan}
            className={step.flip ? "w-full rotate-180" : "w-full"}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
