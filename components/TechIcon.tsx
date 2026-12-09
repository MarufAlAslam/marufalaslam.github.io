/** Simplified tech marks in each technology's brand colours, for the rotating ring in the hero. */
export const RING_TECH = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Laravel"] as const;

export function TechIcon({ name, className = "" }: { name: (typeof RING_TECH)[number]; className?: string }) {
  const common = { viewBox: "0 0 32 32", className, "aria-hidden": true as const };
  switch (name) {
    case "React":
      return (
        <svg {...common}>
          <g fill="none" stroke="#61dafb" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="13" ry="5" />
            <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
          </g>
          <circle cx="16" cy="16" r="2.4" fill="#61dafb" />
        </svg>
      );
    case "Next.js":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="15" fill="#0b0b18" stroke="#e5e7eb" strokeWidth="1" />
          <text x="16" y="21" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">N</text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...common}>
          <rect x="2" y="2" width="28" height="28" rx="4" fill="#3178c6" />
          <text x="16" y="21" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">TS</text>
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...common}>
          <path d="M5 13 Q8.5 7.5 12 13 Q15.5 18.5 19 13 Q22.5 7.5 27 13" fill="none" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "Node.js":
      return (
        <svg {...common}>
          <polygon points="16,2 28.5,9 28.5,23 16,30 3.5,23 3.5,9" fill="#539e43" />
          <text x="16" y="21" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">n</text>
        </svg>
      );
    case "Laravel":
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="15" fill="#ff2d20" />
          <text x="16" y="21.5" textAnchor="middle" fontSize="16" fontWeight="700" fill="#ffffff" fontFamily="sans-serif">L</text>
        </svg>
      );
  }
}
