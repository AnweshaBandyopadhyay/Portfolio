"use client";

import { useEffect, useRef } from "react";

/*
  The ink-painted cat on a plum branch (public/cat_tail_swing.mp4), blended
  into the page: the bottom strip (seal + mark) is cropped off, the painting's
  paper is toned to match ours, and its edges fade out like an ink wash.
*/
export default function CatVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React doesn't always render `muted`, and browsers only autoplay muted video.
    video.muted = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only play while on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`cat-video ${className}`}>
      <video
        ref={ref}
        src="/cat_tail_swing.mp4"
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Ink painting of a black cat resting on a plum-blossom branch, swinging its tail"
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}
