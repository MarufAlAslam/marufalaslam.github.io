/** Brand mark: the robot head, in the same colours as the guide robot. */
export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-grad" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <line x1="24" y1="11" x2="24" y2="6" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="5" r="2.8" fill="#f472b6" />
      <rect x="7" y="11" width="34" height="27" rx="11" fill="url(#logo-grad)" />
      <rect x="12.5" y="17" width="23" height="14" rx="6" fill="#0b0b18" />
      <circle cx="19" cy="24" r="2.6" fill="#67e8f9" />
      <circle cx="29" cy="24" r="2.6" fill="#67e8f9" />
      <rect x="16" y="39" width="16" height="5" rx="2.5" fill="#8b5cf6" />
    </svg>
  );
}
