/* Hand-drawn doodles. All use currentColor so they take the text color. */

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function Sparkle({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M12 2.5c.4 4.6 1.6 6.6 5.6 7.3M12 2.5c-.3 4.7-1.8 6.8-5.8 7.6M6.2 10.1c4 .6 5.3 2.6 5.9 7.6M17.6 9.8c-4 .9-5 3-5.5 7.9" />
      <path d="M19.5 17.5l.4 1.6 1.6.4-1.6.5-.4 1.5-.5-1.5-1.5-.5 1.5-.4z" strokeWidth={strokeWidth * 0.7} />
    </svg>
  );
}

export function CurvedArrow({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 120 80" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M6 10c22-6 60-2 78 18s14 34 6 42" />
      <path d="M78 62l12 9 6-14" />
    </svg>
  );
}

export function LoopArrow({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 140 70" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M4 48c18 8 38 6 52-6 10-9 6-24-6-22-14 3-8 26 14 30 22 4 48-4 66-20" />
      <path d="M118 22l12 8-13 6" />
    </svg>
  );
}

export function Crown({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M5 26l-2-18 11 9 10-14 9 14 12-9-3 18c-12 2-25 2-37 0z" />
    </svg>
  );
}

export function Squiggle({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 120 16" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M2 9c8-8 14-8 20 0s12 8 18 0 12-8 18 0 12 8 18 0 12-8 18 0 12 8 18 0" />
    </svg>
  );
}

export function Burst({ className = "", strokeWidth = 2 }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" {...base} strokeWidth={strokeWidth}>
      <path d="M20 4v7M33 9l-5 5M36 22h-7M7 9l5 5M4 22h7" />
    </svg>
  );
}

export function Heart({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 20.5c-.4 0-.8-.2-1.1-.4C6.6 16.6 3 13.6 3 9.6 3 7 5 5 7.5 5c1.7 0 3.3.9 4.5 2.4C13.2 5.9 14.8 5 16.5 5 19 5 21 7 21 9.6c0 4-3.6 7-7.9 10.5-.3.2-.7.4-1.1.4z"
      />
    </svg>
  );
}

export function Cloud({ className = "" }) {
  return (
    <svg viewBox="0 0 200 80" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M30 70c-16 0-26-10-24-22 2-11 13-17 24-14 3-16 18-26 34-22 8-12 26-16 40-8 10-8 28-6 36 6 18-4 34 8 34 24 14 2 22 12 20 24-1 8-8 12-16 12z"
      />
    </svg>
  );
}

/* Small line icons for stats/cards. */
export function IconCode({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />
    </svg>
  );
}

export function IconPhone({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

export function IconChart({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <path d="M3.5 20.5h17M6.5 16.5v-4M11 16.5v-8M15.5 16.5v-6M20 16.5V5.5" />
    </svg>
  );
}

export function IconPin({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function IconBriefcase({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7M3 12.5h18" />
    </svg>
  );
}

export function IconCap({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base} strokeWidth={1.6}>
      <path d="M2.5 9L12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v5c3 2.5 8 2.5 11 0v-5M21.5 9v5" />
    </svg>
  );
}
