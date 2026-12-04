"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  ViewTransition,
  type PointerEvent as ReactPointerEvent,
} from "react";
import SakuraCanvas from "@/Components/SakuraCanvas";
import { BLOSSOM_CLUSTERS } from "@/data/sakuraBlossoms";
import type { Project } from "@/data/projects";

/*
  Chapter 02 · Selected work, in the washi & sumi-e style: a row of ink
  cards running edge to edge across the screen, the active one centred with
  its neighbours peeking in at the sides. Drag or swipe the row (it follows
  your finger), use the arrows, the brush-stroke bars, ← → keys (while the
  section is on screen), or click a side card to bring it to the middle.
  "View project" opens /work/<slug>, the card morphing into that page's
  header picture.
*/

const GAP = 28;

// The slide you opened, so coming back lands on it. Module state: lives for
// the visit, and a fresh page load always starts at the first project.
let lastIndex = 0;

const pad = (n: number): string => String(n).padStart(2, "0");
const dots = (s: string): string => s.replaceAll("·", "•");

/** An in-progress drag: where it started, and whether it's a horizontal drag or a page scroll. */
interface DragState {
  x: number;
  y: number;
  t: number;
  locked: "x" | "y" | null;
  id: number;
}

// A screenshot in a small browser window. Sits right above the card's
// hairline, which cuts across its bottom edge (see .sumi-browser in globals.css).
function BrowserShot({ shot }: { shot: NonNullable<Project["cardShot"]> }) {
  return (
    <div className="sumi-line sumi-browser" style={{ "--d": 0 }}>
      <div className="sumi-browser-bar" aria-hidden="true">
        <span className="sumi-browser-dots">
          <span />
          <span />
          <span />
        </span>
        <span className="sumi-browser-url font-mono-tech">{shot.url ?? ""}</span>
      </div>
      <div className="sumi-browser-screen">
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          draggable={false}
          sizes="(min-width: 640px) 31rem, 90vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

// The petals of one sakura flower: five notched petals around an ink centre.
const PETAL = "M0 0 C -2.8 -4.5, -4.6 -10.5, -1.6 -13.2 L 0 -11.4 L 1.6 -13.2 C 4.6 -10.5, 2.8 -4.5, 0 0 Z";
const STAMEN_ENDS = [25, 145, 265].map((deg) => {
  const a = (deg * Math.PI) / 180;
  return [+(Math.cos(a) * 5.2).toFixed(1), +(Math.sin(a) * 5.2).toFixed(1)];
});

function SakuraTree() {
  return (
    <div
      className="pointer-events-none absolute left-0 top-0 z-0 h-[460px] w-full overflow-hidden sm:h-[540px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 540"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMinYMin slice"
        className="h-full w-full"
      >
        <defs>
          {/* Ink bleed and dry-brush edges */}
          <filter id="sumi-ink-bleed" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="4" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.5" xChannelSelector="R" yChannelSelector="G" result="displaced" />
            <feGaussianBlur in="displaced" stdDeviation="0.55" result="softInk" />
            <feMerge>
              <feMergeNode in="softInk" />
              <feMergeNode in="displaced" />
            </feMerge>
          </filter>
          {/* Watery wash for the shadow limbs */}
          <filter id="sumi-water-wash" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="5" result="washNoise" />
            <feDisplacementMap in="SourceGraphic" in2="washNoise" scale="9" result="washDisp" />
            <feGaussianBlur in="washDisp" stdDeviation="4.5" />
          </filter>
          {/* Watercolour halo under each blossom cluster */}
          <filter id="blossom-wash-blur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>

          <linearGradient id="trunkMainGrad" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#14110F" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#26201C" stopOpacity="0.88" />
            <stop offset="78%" stopColor="#3E352E" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#5C5046" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id="trunkShadowWash" x1="0%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#2E2823" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#4A4038" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6E675F" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="moonHaloGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF9" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#FAF6EE" stopOpacity="0.82" />
            <stop offset="88%" stopColor="#F4EFE6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Pale full moon behind the branch */}
        <circle cx="332" cy="148" r="64" fill="url(#moonHaloGrad)" />
        <circle cx="332" cy="148" r="46" fill="#FFFDF8" fillOpacity="0.72" stroke="#1C1917" strokeOpacity="0.045" strokeWidth="0.8" />

        {/* Dilute ink shadow limbs for depth */}
        <g filter="url(#sumi-water-wash)">
          <path d="M-35 55 C 48 82, 102 152, 185 182 C 265 210, 340 185, 435 212" stroke="url(#trunkShadowWash)" strokeWidth="24" strokeLinecap="round" />
          <path d="M52 125 C 92 215, 108 305, 76 415" stroke="url(#trunkShadowWash)" strokeWidth="18" strokeLinecap="round" />
          <path d="M210 175 C 265 128, 325 102, 395 92" stroke="url(#trunkShadowWash)" strokeWidth="12" strokeLinecap="round" />
        </g>

        {/* Gnarled trunk and limbs */}
        <g filter="url(#sumi-ink-bleed)">
          <path
            d="M-30 -18 C 12 22, 42 78, 86 112 C 134 148, 198 142, 256 168 C 312 192, 368 184, 432 162 C 478 146, 522 154, 568 172 L 566 176 C 518 160, 476 154, 430 171 C 365 196, 306 206, 246 182 C 188 158, 126 166, 74 128 C 28 94, -2 38, -42 -2 Z"
            fill="url(#trunkMainGrad)"
          />
          <path
            d="M36 68 C 68 134, 82 212, 66 296 C 56 346, 36 392, 18 432 L 23 434 C 44 394, 66 348, 78 296 C 95 212, 82 132, 48 64 Z"
            fill="url(#trunkMainGrad)"
          />
          <path
            d="M162 146 C 208 106, 264 76, 332 68 C 384 62, 434 74, 482 58 L 480 54 C 432 68, 384 55, 330 61 C 260 69, 202 98, 154 140 Z"
            fill="#1C1917"
            fillOpacity="0.82"
          />

          {/* Twigs */}
          <path d="M276 178 C 316 214, 356 242, 408 252" stroke="#1C1917" strokeOpacity="0.72" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M342 228 C 374 222, 404 226, 434 218" stroke="#26201C" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
          <path d="M386 68 C 418 42, 454 28, 496 24" stroke="#1C1917" strokeOpacity="0.64" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M472 160 C 514 134, 558 118, 608 116" stroke="#26201C" strokeOpacity="0.54" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M532 164 C 568 184, 604 196, 642 194" stroke="#3E352E" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M72 214 C 106 238, 138 252, 174 248" stroke="#1C1917" strokeOpacity="0.66" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M58 296 C 34 324, 16 348, -6 368" stroke="#26201C" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" />

          {/* Dry-brush bark striations */}
          <path d="M12 28 C 46 68, 76 102, 118 124" stroke="#F4EFE6" strokeOpacity="0.22" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="14 8 4 10" />
          <path d="M142 148 C 194 156, 238 172, 288 186" stroke="#F4EFE6" strokeOpacity="0.18" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="18 9 6 12" />
          <path d="M54 114 C 72 168, 74 224, 64 276" stroke="#F4EFE6" strokeOpacity="0.2" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="10 7 3 9" />
        </g>

        {/* Crimson blossom clusters along the limbs */}
        <g>
          {BLOSSOM_CLUSTERS.map((c, ci) => (
            <g key={ci}>
              <circle cx={c.x} cy={c.y} r={c.r} fill="#B91C1C" fillOpacity="0.14" filter="url(#blossom-wash-blur)" />
              {c.flowers.map(([x, y, rot, scale, color, opacity, stamens], fi) => (
                <g key={fi} transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
                  {[0, 72, 144, 216, 288].map((r) => (
                    <path key={r} d={PETAL} fill={color} fillOpacity={opacity} transform={`rotate(${r})`} />
                  ))}
                  <circle cx="0" cy="0" r="1.6" fill="#1C1917" fillOpacity="0.75" />
                  {stamens === 1 &&
                    STAMEN_ENDS.map(([sx, sy]) => (
                      <line key={sx} x1="0" y1="0" x2={sx} y2={sy} stroke="#FAF6EE" strokeOpacity="0.7" strokeWidth="0.55" />
                    ))}
                </g>
              ))}
              {c.buds.map(([x, y, rot], bi) => (
                <ellipse
                  key={`b${bi}`}
                  cx={x}
                  cy={y}
                  rx="2.1"
                  ry="3.6"
                  fill="#7A1318"
                  fillOpacity="0.82"
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              ))}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

/*
  Bottom-right landscape: soft layered peaks in mist, a cliff with a
  three-tier pagoda, a small veranda with a stone lantern, and two black
  pines. Its left and top edges fade into the paper (see .sumi-landscape).
*/
function SumiMountains() {
  return (
    <div
      className="sumi-landscape pointer-events-none absolute bottom-0 right-0 z-0 h-[300px] w-full sm:h-[380px] md:w-[78%] lg:w-[62%]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 840 400" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMaxYMax slice" className="h-full w-full">
        <defs>
          <linearGradient id="mountainFarWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C1917" stopOpacity="0.1" />
            <stop offset="55%" stopColor="#2D2824" stopOpacity="0.045" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="mountainMidWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C1917" stopOpacity="0.16" />
            <stop offset="62%" stopColor="#2A2521" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cliffStoneWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#231F1C" stopOpacity="0.42" />
            <stop offset="68%" stopColor="#3B3530" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ochreSlopeWash" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9A5B3E" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="morningMistBank" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4EFE6" stopOpacity="0.92" />
            <stop offset="65%" stopColor="#F4EFE6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F4EFE6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B91C1C" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#B91C1C" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant range */}
        <path
          d="M110 400 C 210 315, 295 255, 395 272 C 485 288, 565 190, 675 182 C 745 177, 795 202, 845 215 L 845 400 Z"
          fill="url(#mountainFarWash)"
        />
        {/* Mist between the ranges */}
        <ellipse cx="450" cy="295" rx="220" ry="42" fill="url(#morningMistBank)" />

        {/* Middle peak */}
        <path d="M270 400 C 365 328, 455 242, 555 252 C 640 260, 715 195, 845 188 L 845 400 Z" fill="url(#mountainMidWash)" />

        {/* Warm wash on the temple hillside */}
        <ellipse cx="725" cy="285" rx="135" ry="52" fill="url(#ochreSlopeWash)" />

        {/* Cliff the temple stands on */}
        <path
          d="M545 400 C 562 342, 588 292, 622 276 L 675 274 C 708 258, 745 232, 795 224 L 845 220 L 845 400 Z"
          fill="url(#cliffStoneWash)"
        />

        {/* Mist drifting across the cliff base */}
        <ellipse cx="630" cy="330" rx="250" ry="46" fill="url(#morningMistBank)" />

        {/* Pagoda: three sweeping roofs and a spire */}
        <g transform="translate(722, 112)" opacity="0.72" fill="#1C1917">
          <line x1="56" y1="0" x2="56" y2="26" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" />
          <circle cx="56" cy="7" r="2.2" />
          <line x1="50" y1="12" x2="62" y2="12" stroke="#1C1917" strokeWidth="1.2" />
          <line x1="49" y1="16" x2="63" y2="16" stroke="#1C1917" strokeWidth="1.2" />
          <line x1="48" y1="20" x2="64" y2="20" stroke="#1C1917" strokeWidth="1.2" />

          <path d="M16 40 Q 38 38 56 24 Q 74 38 96 40 Q 86 45 56 41 Q 26 45 16 40 Z" />
          <rect x="36" y="42" width="40" height="16" fillOpacity="0.72" />
          <rect x="41" y="45" width="7" height="10" fill="#F4EFE6" fillOpacity="0.55" />
          <rect x="52.5" y="45" width="7" height="10" fill="#F4EFE6" fillOpacity="0.55" />
          <rect x="64" y="45" width="7" height="10" fill="#F4EFE6" fillOpacity="0.55" />
          <line x1="31" y1="58" x2="81" y2="58" stroke="#1C1917" strokeWidth="1.5" />

          <path d="M8 73 Q 34 70 56 56 Q 78 70 104 73 Q 92 79 56 74 Q 20 79 8 73 Z" />
          <rect x="31" y="75" width="50" height="19" fillOpacity="0.78" />
          <rect x="37" y="79" width="8" height="12" fill="#F4EFE6" fillOpacity="0.5" />
          <rect x="52" y="79" width="8" height="12" fill="#F4EFE6" fillOpacity="0.5" />
          <rect x="67" y="79" width="8" height="12" fill="#F4EFE6" fillOpacity="0.5" />
          <line x1="26" y1="94" x2="86" y2="94" stroke="#1C1917" strokeWidth="1.6" />

          <path d="M0 110 Q 30 106 56 92 Q 82 106 112 110 Q 98 117 56 111 Q 14 117 0 110 Z" />
          <rect x="25" y="112" width="62" height="24" fillOpacity="0.82" />
          <rect x="33" y="117" width="10" height="15" fill="#F4EFE6" fillOpacity="0.45" />
          <rect x="51" y="117" width="10" height="15" fill="#F4EFE6" fillOpacity="0.45" />
          <rect x="69" y="117" width="10" height="15" fill="#F4EFE6" fillOpacity="0.45" />
        </g>

        {/* Veranda on the cliff edge, with a stone lantern */}
        <g transform="translate(612, 248)" opacity="0.66" fill="#1C1917">
          <rect x="6" y="16" width="68" height="3" />
          <line x1="12" y1="19" x2="12" y2="32" stroke="#1C1917" strokeWidth="1.6" />
          <line x1="34" y1="19" x2="34" y2="30" stroke="#1C1917" strokeWidth="1.6" />
          <line x1="56" y1="19" x2="56" y2="28" stroke="#1C1917" strokeWidth="1.6" />
          <line x1="6" y1="10" x2="72" y2="10" stroke="#1C1917" strokeWidth="1.2" />
          <line x1="10" y1="10" x2="10" y2="16" stroke="#1C1917" strokeWidth="1.1" />
          <line x1="26" y1="10" x2="26" y2="16" stroke="#1C1917" strokeWidth="1.1" />
          <line x1="42" y1="10" x2="42" y2="16" stroke="#1C1917" strokeWidth="1.1" />
          <line x1="58" y1="10" x2="58" y2="16" stroke="#1C1917" strokeWidth="1.1" />
          <g transform="translate(15, -8)">
            <circle cx="6" cy="7.5" r="9" fill="url(#lanternGlow)" className="sumi-lantern" />
            <polygon points="6,0 0,5 12,5" />
            <rect x="3" y="5" width="6" height="5" />
            <rect x="4" y="6.5" width="4" height="2.5" fill="#B91C1C" fillOpacity="0.65" />
            <rect x="4.5" y="10" width="3" height="11" />
            <rect x="2" y="21" width="8" height="3" />
          </g>
        </g>

        {/* Black pines on the ledges */}
        <g transform="translate(684, 210)" opacity="0.66">
          <path d="M28 52 C 20 38, 8 28, -8 24 M 18 36 C 28 24, 42 18, 54 16" stroke="#1C1917" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <ellipse cx="-10" cy="22" rx="18" ry="4.5" fill="#1C1917" fillOpacity="0.72" />
          <ellipse cx="-16" cy="20" rx="11" ry="3.2" fill="#1C1917" fillOpacity="0.55" />
          <ellipse cx="14" cy="14" rx="16" ry="4" fill="#1C1917" fillOpacity="0.68" />
          <ellipse cx="52" cy="15" rx="17" ry="4.2" fill="#1C1917" fillOpacity="0.7" />
        </g>
        <g transform="translate(718, 305)" opacity="0.6">
          <path d="M45 36 C 30 22, 12 14, -14 14 M 22 22 C 32 10, 46 6, 62 6" stroke="#1C1917" strokeWidth="3" strokeLinecap="round" fill="none" />
          <ellipse cx="-16" cy="13" rx="22" ry="5" fill="#1C1917" fillOpacity="0.75" />
          <ellipse cx="-6" cy="10" rx="14" ry="3.6" fill="#1C1917" fillOpacity="0.55" />
          <ellipse cx="26" cy="6" rx="18" ry="4.2" fill="#1C1917" fillOpacity="0.68" />
          <ellipse cx="62" cy="5" rx="19" ry="4.5" fill="#1C1917" fillOpacity="0.72" />
        </g>

        {/* Still water in the lower mist */}
        <line x1="340" y1="364" x2="455" y2="364" stroke="#1C1917" strokeOpacity="0.09" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="370" y1="373" x2="495" y2="373" stroke="#1C1917" strokeOpacity="0.06" strokeWidth="1" strokeLinecap="round" />
        <line x1="325" y1="382" x2="425" y2="382" stroke="#1C1917" strokeOpacity="0.045" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function ArrowIcon({ dir }: { dir: -1 | 1 }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform duration-300 ${dir < 0 ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {dir < 0 ? (
        <>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </>
      ) : (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </>
      )}
    </svg>
  );
}

export default function SelectedWork({ projects }: { projects: Project[] }) {
  const count = projects.length;
  const [index, setIndex] = useState(lastIndex);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [width, setWidth] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<DragState | null>(null);
  const suppressClick = useRef(false);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  useEffect(() => {
    lastIndex = index;
  }, [index]);

  // ← → move between projects while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let inView = false;
    const io = new IntersectionObserver(([entry]) => (inView = entry?.isIntersecting ?? false), { threshold: 0.4 });
    io.observe(el);
    const onKey = (e: KeyboardEvent) => {
      if (!inView || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      document.removeEventListener("keydown", onKey);
    };
  }, [next, prev]);

  // Measure before the first paint (so a page arriving by navigation already
  // shows the row in place), then keep it up to date.
  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Dragging / swiping the row.
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || (e.target instanceof Element && e.target.closest("button"))) return;
    dragState.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, locked: null, id: e.pointerId };
    suppressClick.current = false;
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = dragState.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    // Decide once whether this gesture is a horizontal drag or a page scroll.
    if (s.locked === null) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      s.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (s.locked === "x") {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }
    }
    if (s.locked !== "x") return;
    suppressClick.current = true;
    // Resist past the first and last card.
    const atEdge = (index === 0 && dx > 0) || (index === count - 1 && dx < 0);
    setDrag(atEdge ? dx * 0.35 : dx);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = dragState.current;
    if (!s || s.id !== e.pointerId) return;
    dragState.current = null;
    if (s.locked !== "x") return;
    const dx = e.clientX - s.x;
    const velocity = dx / Math.max(1, e.timeStamp - s.t);
    const threshold = Math.min(120, width * 0.15);
    if ((dx < -threshold || velocity < -0.5) && index < count - 1) setIndex(index + 1);
    else if ((dx > threshold || velocity > 0.5) && index > 0) setIndex(index - 1);
    setDrag(0);
    setDragging(false);
  };

  // Geometry: the active card is centred in the full-width row.
  const slideW = width ? Math.min(896, width < 640 ? width * 0.86 : width * 0.7) : 0;
  const offset = width ? (width - slideW) / 2 - index * (slideW + GAP) + drag : 0;

  const project = projects[index];
  if (!project) return null;
  const category = dots(project.tag).toUpperCase();

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="washi-texture sumi-section relative flex min-h-svh w-full flex-col justify-between overflow-hidden px-5 pb-20 pt-8 selection:bg-[#B91C1C] selection:text-[#F4EFE6] sm:px-10 sm:pt-10 lg:px-16"
    >
      {/* Layer 1: ink-wash artwork and drifting petals */}
      <SakuraTree />
      <SumiMountains />
      <SakuraCanvas className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

      {/* Layer 2: heading, right-aligned to stay clear of the tree */}
      <header className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="flex flex-col items-end text-right">
          <div className="mb-3 flex items-center justify-end gap-3">
            {/* Seal stamp with the chapter number */}
            <div
              aria-hidden="true"
              className="hanko-seal font-serif-editorial flex h-7 w-7 shrink-0 -rotate-2 items-center justify-center rounded-[3px] text-[13px] font-semibold italic leading-none opacity-85"
            >
              02
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#6E675F] sm:text-xs">
              CHAPTER 02 <span className="mx-1 text-[#B91C1C]">•</span> SELECTED WORK
            </span>
            <span className="inline-block h-[1.5px] w-6 bg-[#B91C1C]" />
          </div>

          <h2 className="font-serif-editorial text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#1C1917] sm:text-5xl md:text-[3.65rem]">
            Things that got{" "}
            <span className="relative inline-block pr-1 font-medium italic text-[#B91C1C]">
              built.
              <svg
                className="absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                viewBox="0 0 140 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 10.5C34 5.2 92 4.8 137 9.8" stroke="#B91C1C" strokeWidth="2.6" strokeLinecap="round" />
                <path
                  d="M12 13.2C52 9.4 98 9.2 129 12.1"
                  stroke="#1C1917"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
        </div>
      </header>

      {/* Layer 3: the carousel */}
      <div
        className="relative z-20 mx-auto my-auto w-full max-w-6xl pt-6 sm:pt-8"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
      >
        {/* Category of the centred project */}
        <div className="mx-auto mb-1 flex max-w-4xl items-baseline justify-end px-1">
          <div
            key={`cat-${index}`}
            className="font-mono-tech animate-ink-reveal text-[10px] uppercase tracking-[0.22em] text-[#5C554E] sm:text-[11px]"
          >
            {category}
          </div>
        </div>

        {/* The row: breaks out of the column to run edge to edge */}
        <div
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (suppressClick.current) {
              e.preventDefault();
              e.stopPropagation();
              suppressClick.current = false;
            }
          }}
          data-dragging={dragging}
          className="sumi-viewport relative ml-[calc(50%-50vw)] w-screen select-none overflow-hidden py-4"
          style={{ touchAction: "pan-y" }}
        >
          <ul
            className="sumi-track flex items-stretch"
            style={{
              gap: `${GAP}px`,
              transform: `translate3d(${offset}px,0,0)`,
              transition: dragging ? "none" : undefined,
              visibility: width ? "visible" : "hidden",
            }}
          >
            {projects.map((p, i) => {
              const active = i === index;
              const pno = pad(i + 1);
              const pcat = dots(p.tag).toUpperCase();
              // Cards with a picture (`cardArt`) use the showcase layout on large
              // screens: text stacked on the left, the picture large on the right.
              const art = p.cardArt;
              // Cards with a screenshot (`cardShot`) show it in a browser window
              // at the top, cut off by the hairline, in place of the watermark.
              const shot = p.cardShot;
              return (
                <li
                  key={p.slug}
                  data-active={active}
                  aria-hidden={!active}
                  className="sumi-slide flex shrink-0"
                  style={{
                    width: slideW || "86%",
                    "--tilt": active && dragging ? `${Math.max(-1.5, Math.min(1.5, drag * -0.005))}deg` : "0deg",
                  }}
                  onClick={() => !active && go(i)}
                >
                  <ViewTransition name={active ? `work-${p.slug}` : undefined} share="morph" default="none">
                    <article
                      aria-roledescription="slide"
                      aria-label={`${pno} of ${pad(count)}: ${p.title}`}
                      data-shot={shot ? "" : undefined}
                      className={`sumi-card flex min-h-[min(340px,48svh)] w-full flex-col justify-between rounded-2xl p-7 sm:min-h-[clamp(300px,44svh,395px)] sm:p-9 md:p-10 ${art ? "lg:justify-center" : ""}`}
                    >
                      {/* Showcase picture on the right (large screens only: below that the text needs the full width). */}
                      {art && (
                        <div
                          className="pointer-events-none absolute right-[4%] top-1/2 z-20 hidden w-[56%] lg:block"
                          // maxHeight keeps tall pictures (e.g. a desktop monitor) inside the card; the image scales to fit.
                          style={{ aspectRatio: `${art.src.width} / ${art.src.height}`, maxHeight: "78%", translate: "0 -54%" }}
                        >
                          {/* Inner box animates with the text (.sumi-line sets `translate`, so it can't share the positioning box). */}
                          <div className="sumi-line relative h-full w-full" style={{ "--d": 2 }}>
                            <Image
                              src={art.src}
                              alt={art.alt}
                              fill
                              draggable={false}
                              sizes="(min-width: 1024px) 50vw, 1px"
                              className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]"
                              style={{ objectPosition: "right center" }}
                            />
                          </div>
                        </div>
                      )}

                      {shot ? (
                        <BrowserShot shot={shot} />
                      ) : (
                        /* Watermark title + keywords (left out of the showcase layout, where the picture takes its place) */
                        <div
                          className={`sumi-line relative z-10 flex flex-col items-end text-right ${art ? "lg:hidden" : ""}`}
                          style={{ "--d": 0 }}
                        >
                          <div className="font-serif-editorial pointer-events-none text-4xl italic leading-none tracking-tight text-[#F4EFE6]/14 sm:text-6xl md:text-[4.25rem]">
                            {p.title}
                          </div>
                          <div className="font-mono-tech mt-2 text-[9px] uppercase tracking-[0.26em] text-[#F4EFE6]/30 sm:text-[10px]">
                            {dots(p.keywords ?? "")}
                          </div>
                        </div>
                      )}

                      {/* Hairline divider */}
                      <div className={`sumi-rule relative z-10 my-4 flex items-center gap-3 opacity-60 sm:my-5 ${art ? "lg:hidden" : ""}`}>
                        <span className="h-2 w-2 rounded-full bg-[#B91C1C]" />
                        <div className="h-px flex-1 bg-linear-to-r from-[#B91C1C]/40 via-[#F4EFE6]/10 to-transparent" />
                      </div>

                      {/* Details + stack and button */}
                      <div
                        className={`relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-end ${art ? "lg:w-[40%] lg:flex-col lg:items-start lg:justify-center lg:gap-6" : ""}`}
                      >
                        <div className="max-w-xl">
                          <div
                            className="sumi-line font-mono-tech mb-2.5 text-[10px] uppercase tracking-[0.22em] text-[#D6CFC7]/75 sm:text-[11px]"
                            style={{ "--d": 1 }}
                          >
                            {pcat}
                          </div>
                          <h3
                            className="sumi-line font-serif-editorial mb-3.5 text-3xl font-normal leading-tight tracking-[-0.01em] text-[#FAF7F2] sm:text-4xl md:text-[2.65rem]"
                            style={{ "--d": 2 }}
                          >
                            {p.title}
                          </h3>
                          <p
                            className="sumi-line text-xs font-light leading-[1.7] text-[#D6CFC7]/85 sm:text-[13.5px]"
                            style={{ "--d": 3 }}
                          >
                            {p.description}
                          </p>
                        </div>

                        <div
                          className={`sumi-line flex shrink-0 flex-col items-start justify-between gap-4 sm:flex-row sm:items-center md:flex-col md:items-end md:justify-end ${art ? "lg:items-start lg:gap-5" : ""}`}
                          style={{ "--d": 4 }}
                        >
                          <div className="font-mono-tech text-[10px] tracking-[0.12em] text-[#D6CFC7]/65 sm:text-[11px]">
                            {dots(p.tech)}
                          </div>
                          <Link
                            href={`/work/${p.slug}`}
                            transitionTypes={["nav-forward"]}
                            tabIndex={active ? 0 : -1}
                            draggable={false}
                            onClick={(e) => {
                              // On a side card, the button just brings it to the middle.
                              if (!active) {
                                e.preventDefault();
                                go(i);
                              }
                            }}
                            className="font-mono-tech group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#F4EFE6]/30 bg-[#F4EFE6]/3 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF7F2] shadow-xs transition-all duration-300 hover:border-[#B91C1C] hover:bg-[#B91C1C] sm:text-[11px]"
                          >
                            <span>VIEW PROJECT</span>
                            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </Link>
                        </div>
                      </div>
                    </article>
                  </ViewTransition>
                </li>
              );
            })}
          </ul>

          {/* Arrows over the peeking neighbours */}
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between px-4 sm:flex lg:px-8">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="group pointer-events-auto z-30 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1C1917]/20 bg-[#F4EFE6]/80 text-[#1C1917] shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-[#B91C1C] hover:bg-[#FAF7F2] hover:text-[#B91C1C] active:scale-95"
            >
              <ArrowIcon dir={-1} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="group pointer-events-auto z-30 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#1C1917]/20 bg-[#F4EFE6]/85 text-[#1C1917] shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-[#B91C1C] hover:bg-[#FAF7F2] hover:text-[#B91C1C] active:scale-95"
            >
              <ArrowIcon dir={1} />
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="mt-4 flex items-center justify-center gap-5 sm:hidden">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1917]/25 bg-[#F4EFE6] text-[#1C1917] transition-colors active:border-[#B91C1C] active:text-[#B91C1C]"
          >
            ←
          </button>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6E675F]">Swipe or Tap</span>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1917]/25 bg-[#F4EFE6] text-[#1C1917] transition-colors active:border-[#B91C1C] active:text-[#B91C1C]"
          >
            →
          </button>
        </div>

        {/* Brush-stroke pagination */}
        <div className="mt-5 flex items-center justify-center gap-2.5 sm:mt-6" role="tablist" aria-label="Project slides">
          {projects.map((p, i) => {
            const active = i === index;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to project ${pad(i + 1)}: ${p.title}`}
                onClick={() => go(i)}
                className={`h-0.75 cursor-pointer rounded-full transition-all duration-400 ${
                  active
                    ? "w-8 bg-[#B91C1C] shadow-[0_0_8px_rgba(185,28,28,0.4)]"
                    : "w-4 bg-[#B91C1C]/25 hover:bg-[#B91C1C]/55"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Footer whisper (desktop: a keyboard hint) */}
      <footer className="font-mono-tech relative z-20 mx-auto hidden w-full max-w-6xl pt-2 text-[11px] text-[#8C837A] sm:block">
        <span className="uppercase tracking-[0.18em]">Use ← / → arrow keys to navigate</span>
      </footer>
    </section>
  );
}
