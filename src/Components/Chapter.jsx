"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

/*
  A section that "opens" once, the first time it is well into view.
  Children play their entrance through `[data-open="true"]` in CSS
  (.ap-item, .ap-word, .ap-ink) or by reading `useChapterOpen()`.
*/

const OpenContext = createContext(true);
export const useChapterOpen = () => useContext(OpenContext);

export default function Chapter({ id, className = "", children }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <OpenContext.Provider value={open}>
      <section id={id} ref={ref} data-open={open} className={className}>
        {children}
      </section>
    </OpenContext.Provider>
  );
}
