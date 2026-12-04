"use client";

import { useEffect, useState } from "react";
import { useChapterOpen } from "@/Components/Chapter";

const GLYPHS = "▮▯/\\<>_#+=01";

/** Text that decodes left to right, like a readout, once its chapter opens. */
interface ScrambleTextProps {
  text: string;
  className?: string;
  /** ms before decoding starts. */
  delay?: number;
  /** ms between letters. */
  step?: number;
}

export default function ScrambleText({ text, className = "", delay = 150, step = 28 }: ScrambleTextProps) {
  const open = useChapterOpen();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      let done = true;
      const next = [...text]
        .map((ch, i) => {
          if (ch === " " || t >= i * step + 220) return ch;
          done = false;
          return t < 0 ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        })
        .join("");
      setShown(next);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, text, delay, step]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}
