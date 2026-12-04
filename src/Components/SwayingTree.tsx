"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";

/**
 * A blossom branch that sways on its own and leans a little toward the
 * cursor, pivoting from the edge where the branch enters the frame.
 *
 * Motion is tunable per branch so two branches never move in lockstep:
 *  - lean:   max rotation (deg) as the cursor crosses the screen
 *  - drift:  max [x, y] offset (px); negative values move against the cursor
 *  - follow: seconds the branch takes to catch up with the cursor
 *  - sway:   idle sway animation class (see globals.css)
 */
interface SwayingTreeProps {
  src: StaticImageData;
  /** transform-origin of the branch, e.g. "0% 30%". */
  origin?: string;
  lean?: number;
  drift?: [x: number, y: number];
  follow?: number;
  sway?: string;
  sizes?: string;
  className?: string;
}

export default function SwayingTree({
  src,
  origin = "0% 30%",
  lean = 2.5,
  drift = [10, 6],
  follow = 1.2,
  sway = "animate-sway",
  sizes = "30vw",
  className = "",
}: SwayingTreeProps) {
  const ref = useRef<HTMLDivElement>(null);

  const [driftX, driftY] = drift;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // -1 … 1 across the viewport
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        el.style.setProperty("--lean", `${(x * lean).toFixed(2)}deg`);
        el.style.setProperty("--shift-x", `${(x * driftX).toFixed(1)}px`);
        el.style.setProperty("--shift-y", `${(y * driftY).toFixed(1)}px`);
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [lean, driftX, driftY]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        transform:
          "translate3d(var(--shift-x, 0px), var(--shift-y, 0px), 0) rotate(var(--lean, 0deg))",
        transformOrigin: origin,
        transition: `transform ${follow}s cubic-bezier(0.2, 0.7, 0.2, 1)`,
      }}
    >
      <Image
        src={src}
        alt=""
        priority
        sizes={sizes}
        className={`h-auto w-full ${sway}`}
        style={{ transformOrigin: origin }}
      />
    </div>
  );
}
