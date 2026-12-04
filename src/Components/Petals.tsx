"use client";

import { useEffect, useRef } from "react";

/*
  The Hero -> About transition: a gust of plum petals.

  Nothing shows on the Hero. As the user scrolls toward About, a wind blows
  a wave of petals in from below the screen; they sweep up and across to the
  far side. While they pass, the screen blurs (as if the air is full of them)
  and About fades in underneath; the blur clears as the wave leaves.

  JS only computes the scroll-linked --gust (0..1, with a little inertia so
  it feels like wind) and --veil (the blur, peaking mid-gust), set on <html>
  so the About section can fade in on the same clock. Each petal turns --gust
  into its own staggered flight in CSS (see .petal-* in globals.css).
*/

// Seeded random, so server and client render identical petals.
function seeded(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Petal {
  x: number;
  y: number;
  w: number;
  dx: number;
  dy: number;
  wob: number;
  s: number;
  d: number;
  c: string;
  fl: number;
  ax: number;
  ay: number;
}

const COLORS = ["#c42a2f", "#b3242a", "#d9545a", "#e98a8f", "#f2b8bb"] as const;
const COUNT = 72;

function makePetals(): Petal[] {
  const r = seeded(7);
  const between = (a: number, b: number): number => +(a + r() * (b - a)).toFixed(3);

  return Array.from({ length: COUNT }, () => {
    const w = between(7, 22);
    const depth = w / 14; // bigger petals feel closer: more sideways drift
    const s = between(0.42, 0.66); // how much of the gust this petal's flight takes
    return {
      x: between(-30, 92), // start below the screen, mostly left of where they end
      y: between(104, 132),
      w,
      dx: between(25, 70) * depth,
      dy: -between(145, 185),
      wob: between(3, 9),
      s,
      d: +(r() * (0.97 - s)).toFixed(3), // stagger, so the wave keeps coming
      c: COLORS[(r() * COLORS.length) | 0] ?? COLORS[0],
      fl: between(1.4, 3.4),
      ax: between(0.2, 1),
      ay: between(0.2, 1),
    };
  });
}

const PETALS = makePetals();

export default function Petals() {
  const layerRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const layer = layerRef.current;
    const veil = veilRef.current;
    if (!layer || !veil) return;
    let target = 0;
    let gust = -1;
    let arrive = 0; // About's fade; only ever moves forward until the Hero is back
    let rewinding = false; // scrolling up: no petals, no blur
    let raf = 0;

    const read = () => {
      const hero = document.getElementById("hero");
      const h = hero ? hero.offsetHeight : window.innerHeight;
      // Starts just after the user begins scrolling, done as About reaches the top.
      target = Math.min(1, Math.max(0, (window.scrollY - h * 0.04) / (h * 0.9)));
    };

    const paint = () => {
      const v = rewinding ? 0 : Math.sin(Math.PI * gust);
      // Back at the top: reset so the next scroll down plays the gust fresh.
      arrive = gust <= 0.001 ? 0 : Math.max(arrive, gust);
      root.style.setProperty("--gust", gust.toFixed(4));
      root.style.setProperty("--veil", v.toFixed(4));
      root.style.setProperty("--arrive", arrive.toFixed(4));
      const active = !rewinding && gust > 0.001 && gust < 0.999;
      layer.style.visibility = active ? "visible" : "hidden";
      veil.style.visibility = v > 0.01 ? "visible" : "hidden";
    };

    const tick = () => {
      gust += (target - gust) * 0.07;
      if (Math.abs(target - gust) < 0.0005) gust = target;
      paint();
      raf = gust === target ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      read();
      if (target < gust - 0.01) {
        // Scrolling back up: skip the animation, just follow the scroll hidden.
        rewinding = true;
        cancelAnimationFrame(raf);
        raf = 0;
        gust = target;
        paint();
        return;
      }
      if (target > gust) rewinding = false;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // First paint jumps straight to wherever the page is (e.g. a reload mid-page).
    read();
    gust = target;
    paint();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      root.style.removeProperty("--gust");
      root.style.removeProperty("--veil");
      root.style.removeProperty("--arrive");
    };
  }, []);

  return (
    <>
      <div ref={veilRef} aria-hidden="true" className="wind-veil" />
      <div ref={layerRef} aria-hidden="true" className="petals">
        {PETALS.map((p, i) => (
          <span
            key={i}
            className="petal-wind"
            style={{
              left: `${p.x}vw`,
              top: `${p.y}vh`,
              "--dx": `${p.dx.toFixed(2)}vw`,
              "--dy": `${p.dy}vh`,
              "--wob": `${p.wob}vw`,
              "--s": p.s,
              "--d": p.d,
            }}
          >
            <span
              className="petal"
              style={{
                "--w": `${p.w}px`,
                "--c": p.c,
                "--ax": p.ax,
                "--ay": p.ay,
                animationDuration: `${p.fl}s`,
                animationDelay: `${(-p.fl * (i % 7)) / 7}s`,
                filter: p.w > 19 ? "blur(1.2px)" : undefined,
              }}
            />
          </span>
        ))}
      </div>
    </>
  );
}
