/** A five-petal plum blossom. `open` is the full-bloom version. */
interface BlossomProps {
  open?: boolean;
  className?: string;
}

export default function Blossom({ open = false, className = "" }: BlossomProps) {
  return (
    <svg viewBox="-12 -12 24 24" aria-hidden="true" className={className}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy={open ? -5.6 : -4.4}
          rx={open ? 4.4 : 3.4}
          ry={open ? 5.4 : 4.2}
          transform={`rotate(${deg})`}
          fill="currentColor"
          opacity={open ? 0.95 : 0.8}
        />
      ))}
      <circle r={open ? 2.6 : 2} fill="var(--color-paper)" />
      <circle r={open ? 1.2 : 0.9} fill="currentColor" />
    </svg>
  );
}
