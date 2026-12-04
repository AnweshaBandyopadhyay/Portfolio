"use client";

import { useEffect, useRef } from "react";

/*
  Gently drifting crimson cherry-blossom petals on a canvas that fills its
  parent. Only animates while the parent is on screen, and not at all for
  people who ask for reduced motion.
*/

interface FallingPetal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayAmplitude: number;
  swayFrequency: number;
  phase: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  color: string;
}

const PALETTE = [
  "rgba(185, 28, 28, 0.58)", // deep sakura crimson
  "rgba(200, 62, 59, 0.52)", // vermilion wash
  "rgba(153, 27, 27, 0.45)", // sumi-red
  "rgba(220, 38, 38, 0.36)", // soft translucent petal
] as const;

export default function SakuraCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const createPetal = (initial = false): FallingPetal => ({
      // Mostly from the upper-left branch and the top edge.
      x: initial ? Math.random() * width : Math.random() * (width * 0.85) - 40,
      y: initial ? Math.random() * height : -20 - Math.random() * 80,
      size: 4.5 + Math.random() * 5.5,
      speedY: 0.45 + Math.random() * 0.65,
      speedX: 0.25 + Math.random() * 0.55,
      swayAmplitude: 0.6 + Math.random() * 1.1,
      swayFrequency: 0.012 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.025,
      flip: Math.random() * Math.PI,
      flipSpeed: 0.02 + Math.random() * 0.025,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? PALETTE[0],
    });

    const petals = Array.from({ length: width < 640 ? 14 : 24 }, () => createPetal(true));

    const drawPetal = (p: FallingPetal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      // Flutter: squash vertically as the petal turns.
      ctx.scale(1, Math.max(0.35, Math.abs(Math.cos(p.flip))));
      const s = p.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.85, -s * 0.6, s * 0.9, s * 0.45, 0, s);
      ctx.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.85, -s * 0.6, 0, -s);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    };

    let raf = 0;
    const frame = () => {
      ctx.clearRect(0, 0, width, height);
      petals.forEach((p, i) => {
        p.phase += p.swayFrequency;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * p.swayAmplitude;
        p.rotation += p.rotationSpeed;
        p.flip += p.flipSpeed;
        drawPetal(p);
        if (p.y > height + 25 || p.x > width + 30) petals[i] = createPetal(false);
      });
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      raf = entry?.isIntersecting ? requestAnimationFrame(frame) : 0;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
