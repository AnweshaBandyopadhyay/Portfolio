"use client";

import { useEffect, useRef, type ElementType, type HTMLAttributes } from "react";

/** Fades/slides its children in the first time they scroll into view. */
interface RevealProps extends HTMLAttributes<HTMLElement> {
  /** The element to render, e.g. "li" inside a list. */
  as?: "div" | "li" | "section" | "article" | "span";
  /** Entrance delay in ms. */
  delay?: number;
}

export default function Reveal({ as = "div", delay = 0, className = "", children, ...rest }: RevealProps) {
  // Widened so TypeScript accepts one ref for any of the allowed tags.
  const Tag = as as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
