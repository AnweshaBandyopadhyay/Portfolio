"use client";

import { useEffect, useRef, useState } from "react";

/*
 * Full-screen loading screen shown while the page loads.
 * Video: public/loader/loader.mp4. Poster (its first frame) shows until
 * the video starts playing.
 */
const VIDEO_SRC = "/loader/loader.mp4";
const POSTER_SRC = "/loader/poster.webp";

// The video's background as Chrome renders it, so the edges blend in.
const BG = "#fdf5ea";

const MIN_VISIBLE_MS = 900; // avoid a flash when the page loads instantly
const MAX_VISIBLE_MS = 8000; // never block the page longer than this
const FADE_MS = 700;

// Fades the video's rectangular edges into the background.
const EDGE_MASK = "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)";

type Phase = "show" | "hiding" | "gone";

export default function Loader() {
  const [phase, setPhase] = useState<Phase>("show"); // show -> hiding -> gone
  const videoRef = useRef<HTMLVideoElement>(null);

  // React doesn't always put `muted` in server HTML, and browsers only
  // autoplay muted videos, so set it and start playback explicitly.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {}); // poster stays visible if playback is blocked
  }, []);

  useEffect(() => {
    const start = performance.now();
    const root = document.documentElement;
    root.style.overflow = "hidden";

    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let goneTimer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - start));
      hideTimer = setTimeout(() => {
        setPhase("hiding");
        root.style.overflow = "";
        goneTimer = setTimeout(() => setPhase("gone"), FADE_MS);
      }, wait);
    };

    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    const failsafe = setTimeout(finish, MAX_VISIBLE_MS);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(failsafe);
      clearTimeout(hideTimer);
      clearTimeout(goneTimer);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="site-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity ease-out ${
        phase === "hiding" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ backgroundColor: BG, transitionDuration: `${FADE_MS}ms` }}
    >
      <video
        ref={videoRef}
        className="aspect-[544/720] h-[min(78svh,125vw)] object-cover"
        style={{ maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
        src={VIDEO_SRC}
        poster={POSTER_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      <p className="absolute bottom-[8svh] font-hand text-2xl text-[#7a6a58]">
        loading<span className="inline-block w-6 animate-pulse text-left">...</span>
      </p>
    </div>
  );
}
