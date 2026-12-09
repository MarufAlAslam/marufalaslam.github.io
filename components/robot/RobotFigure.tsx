"use client";

import { motion } from "motion/react";

export type Pose =
  | "stand"
  | "walk"
  | "wave"
  | "work"
  | "read"
  | "sit"
  | "balance"
  | "magnify"
  | "point-left"
  | "point-right"
  | "thumb";
export type Mood = "happy" | "proud" | "neutral" | "focused" | "surprised" | "confused";
export type Held = "none" | "wrench" | "book" | "magnifier" | "gun";

const MOUTH: Record<Exclude<Mood, "surprised">, string> = {
  happy: "M50 66 Q60 75 70 66",
  proud: "M50 65 Q60 78 70 65",
  neutral: "M52 68 L68 68",
  focused: "M53 68 Q60 65 67 68",
  confused: "M52 70 Q56 66 60 69 T68 67",
};

/** Cute guide robot. Pose (arms and legs) comes from data-pose, styled in globals.css. */
export function RobotFigure({
  pose = "stand",
  mood = "happy",
  held = "none",
  look = 0,
  scan = false,
  className = "",
}: {
  pose?: Pose;
  mood?: Mood;
  held?: Held;
  look?: number;
  scan?: boolean;
  className?: string;
}) {
  const eyeRy = mood === "happy" || mood === "proud" ? 5 : mood === "surprised" ? 9 : 8;

  return (
    <div data-pose={pose} className={`relative ${className}`}>
      <svg
        viewBox="0 0 120 140"
        className="block h-auto w-full overflow-visible drop-shadow-[0_0_20px_rgba(139,92,246,0.5)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="robot-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        <rect className="robot-seat" x="30" y="131" width="60" height="8" rx="4" fill="#1e1b3a" stroke="#8b5cf6" strokeOpacity="0.6" />

        <line x1="60" y1="22" x2="60" y2="11" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round" />
        <circle className="robot-antenna" cx="60" cy="8" r="5" fill="#f472b6" />

        <rect x="18" y="22" width="84" height="66" rx="28" fill="url(#robot-body)" />
        <rect x="28" y="36" width="64" height="38" rx="16" fill="#0b0b18" />

        <g className={scan ? "robot-scan" : undefined} style={{ transform: `translateX(${look * 2.5}px)` }}>
          <ellipse className="robot-eye" cx="46" cy="55" rx="6" ry={eyeRy} fill="#67e8f9" />
          <ellipse className="robot-eye" cx="74" cy="55" rx="6" ry={eyeRy} fill="#67e8f9" />
        </g>
        <circle cx="36" cy="66" r="4" fill="#f9a8d4" opacity="0.55" />
        <circle cx="84" cy="66" r="4" fill="#f9a8d4" opacity="0.55" />
        {mood === "surprised" ? (
          <ellipse cx="60" cy="68" rx="4" ry="5" fill="#67e8f9" />
        ) : (
          <path d={MOUTH[mood]} fill="none" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
        )}

        <rect x="34" y="92" width="52" height="34" rx="16" fill="#1e1b3a" stroke="#8b5cf6" strokeOpacity="0.6" />
        <circle className="robot-antenna" cx="60" cy="108" r="4" fill="#f472b6" />

        <rect className="robot-arm-l" x="22" y="94" width="11" height="26" rx="5.5" fill="#8b5cf6" />
        <rect className="robot-arm-r" x="87" y="94" width="11" height="26" rx="5.5" fill="#8b5cf6" />

        {held === "book" && (
          <g>
            <rect x="46" y="100" width="28" height="18" rx="2" fill="#f472b6" />
            <rect x="60" y="101" width="13" height="16" rx="1" fill="#fef3c7" />
          </g>
        )}
        {held === "magnifier" && (
          <g>
            <circle cx="117" cy="110" r="8" fill="rgba(103,232,249,0.15)" stroke="#67e8f9" strokeWidth="3" />
            <line x1="123" y1="116" x2="129" y2="122" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}
        {held === "wrench" && <path d="M96 118 l10 -10 a4 4 0 0 1 6 6 l-10 10 z" fill="#22d3ee" />}
        {held === "gun" && (
          // Pistol in the pointing hand (left arm in point-left), aimed left.
          <g transform="translate(2 96)" fill="#f8fafc" stroke="#0b0b18" strokeWidth="1">
            <rect x="-24" y="-4" width="26" height="7" rx="2" />
            <rect x="-2" y="3" width="6" height="11" rx="2" transform="rotate(-12 1 3)" />
          </g>
        )}

        <rect className="robot-leg robot-leg-l" x="42" y="122" width="12" height="14" rx="6" fill="#8b5cf6" />
        <rect className="robot-leg robot-leg-r" x="66" y="122" width="12" height="14" rx="6" fill="#8b5cf6" />
      </svg>
    </div>
  );
}

/** Speech bubble. `anchor` picks which edge of the parent it hangs from. */
export function SpeechBubble({
  children,
  className = "w-56",
  anchor = "left",
  below = false,
}: {
  children: React.ReactNode;
  className?: string;
  anchor?: "left" | "right";
  below?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className={`glass pointer-events-none absolute z-10 rounded-2xl p-3 text-xs leading-relaxed text-zinc-100 ${
        below ? "top-full mt-3" : "bottom-full mb-3"
      } ${anchor === "left" ? "left-0" : "right-0"} ${className}`}
    >
      {children}
    </motion.div>
  );
}
