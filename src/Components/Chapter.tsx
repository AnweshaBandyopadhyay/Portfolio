"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/*
  A section that "opens" once, the first time it is well into view.
  Children play their entrance through `[data-open="true"]` in CSS
  (.ap-item, .ap-word, .ap-ink) or by reading `useChapterOpen()`.
*/

const OpenContext = createContext(true);

// Chapters that have already opened during this visit. Coming back to the
// page from a project shows them open straight away instead of replaying
// the entrance (which would also hide the picture morphing back in).
// Only ever filled in the browser, so the server render always starts closed.
const opened = new Set<string>();
export const useChapterOpen = (): boolean => useContext(OpenContext);

interface ChapterProps {
  id: string;
  className?: string;
  children: ReactNode;
}

export default function Chapter({ id, className = "", children }: ChapterProps) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(() => opened.has(id));

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // 40% of the section is visible, or (for sections taller than the
        // screen) it fills 40% of the screen.
        if (!entry) return;
        const fills = entry.intersectionRect.height >= window.innerHeight * 0.4;
        if (entry.isIntersecting && (entry.intersectionRatio >= 0.4 || fills)) {
          opened.add(id);
          setOpen(true);
          observer.disconnect();
        }
      },
      { threshold: [0, 0.1, 0.2, 0.3, 0.4] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, open]);

  return (
    <OpenContext.Provider value={open}>
      <section id={id} ref={ref} data-open={open} className={className}>
        {children}
      </section>
    </OpenContext.Provider>
  );
}
