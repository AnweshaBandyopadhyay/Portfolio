import type { ReactElement } from "react";
import Chapter from "@/Components/Chapter";

/*
  Chapter 04 · Toolkit, in the same washi & sumi-e style as Chapter 02.
  Each group is a hanging scroll (kakemono) that unrolls when the chapter
  opens. Paper by default; hovering one washes it in ink.
*/

interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

const groups: SkillGroup[] = [
  {
    title: "Mobile & Web",
    note: "my home turf",
    items: ["React Native", "Expo", "Kotlin", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Languages",
    note: "fluent-ish",
    items: ["TypeScript", "JavaScript"],
  },
  {
    title: "State & Data",
    note: "keeping it tidy",
    items: ["Redux Toolkit", "React Query", "Zustand"],
  },
  {
    title: "Tools",
    note: "daily drivers",
    items: ["Git", "Figma", "Amplitude", "Google Play Console"],
  },
];

const pad = (n: number): string => String(n).padStart(2, "0");

/* Faint bamboo grove in the bottom-left corner. */
const STALKS = [
  { x: 46, w: 11, top: 40, seg: 74, o: 0.16 },
  { x: 92, w: 8, top: 120, seg: 66, o: 0.11 },
  { x: 14, w: 6, top: 190, seg: 58, o: 0.08 },
];
/** [x, y, rotate, scale] */
const LEAVES: [number, number, number, number][] = [
  [57, 120, -28, 1], [57, 126, 18, 0.9], [57, 260, -40, 1.1], [57, 268, 8, 0.85],
  [100, 190, -22, 0.9], [100, 196, 24, 0.8], [100, 330, -34, 1], [20, 260, -30, 0.7],
  [46, 182, 200, 0.95], [46, 340, 215, 0.8], [92, 250, 205, 0.85],
];

function Bamboo() {
  return (
    <div
      className="kake-grove pointer-events-none absolute bottom-0 left-0 z-0 h-[70%] w-[38%] max-w-[340px]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 520" preserveAspectRatio="xMinYMax meet" className="h-full w-full" fill="#1C1917">
        {STALKS.map((s) => {
          const segs: ReactElement[] = [];
          for (let y = 520; y > s.top; y -= s.seg) {
            const h = Math.min(s.seg - 3, y - s.top);
            segs.push(
              <g key={y}>
                <rect x={s.x} y={y - h} width={s.w} height={h} rx={s.w / 3} />
                <rect x={s.x - 1.5} y={y - h - 2} width={s.w + 3} height={2.2} rx={1} />
              </g>,
            );
          }
          return (
            <g key={s.x} opacity={s.o}>
              {segs}
            </g>
          );
        })}
        {LEAVES.map(([x, y, rot, sc], i) => (
          <path
            key={i}
            d="M0 0 C 18 -7, 46 -6, 68 3 C 46 3, 20 5, 0 0 Z"
            transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`}
            opacity={0.14}
          />
        ))}
      </svg>
    </div>
  );
}

function Scroll({ group, i }: { group: SkillGroup; i: number }) {
  return (
    <li style={{ "--i": i }} className="kake flex flex-col items-center">
      {/* Cord to the nail */}
      <svg viewBox="0 0 100 24" className="h-5 w-1/2 overflow-visible sm:h-6" aria-hidden="true">
        <path d="M4 24 L 50 2 L 96 24" fill="none" stroke="#1C1917" strokeOpacity="0.45" strokeWidth="1.2" />
        <circle cx="50" cy="2" r="2.4" fill="#1C1917" />
      </svg>
      <div className="kake-rod w-full" />

      <div className="kake-body w-[90%]">
        <div className="min-h-0 overflow-hidden">
          {/* Light paper by default; the ink layer washes over it on hover. */}
          <div className="kake-paper px-4 pb-7 pt-5 sm:px-6 sm:pb-8 sm:pt-6">
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="hanko-seal font-serif-editorial flex h-6 w-6 -rotate-3 items-center justify-center rounded-[3px] text-[11px] font-semibold italic leading-none">
                  {pad(i + 1)}
                </span>
                <span className="kake-note font-mono-tech text-right text-[9px] uppercase tracking-[0.2em] sm:text-[10px]">
                  {group.note}
                </span>
              </div>

              <h3 className="kake-title font-serif-editorial mt-4 text-[1.6rem] font-normal leading-[1.05] tracking-[-0.01em] sm:text-3xl">
                {group.title}
              </h3>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" />
                <span className="h-px flex-1 bg-linear-to-r from-[#B91C1C]/45 to-transparent" />
              </div>

              <ul className="mt-4 space-y-1.5 sm:space-y-2">
                {group.items.map((item, j) => (
                  <li
                    key={item}
                    style={{ "--j": j }}
                    className="kake-item flex items-baseline gap-2.5 text-[13px] sm:text-[15px]"
                  >
                    <span className="kake-num font-mono-tech text-[9px]">{pad(j + 1)}</span>
                    <span className="kake-word">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="kake-rod kake-rod--bottom w-full" />
    </li>
  );
}

export default function Skills() {
  return (
    <Chapter
      id="skills"
      className="washi-texture sumi-section relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-20 pt-14 selection:bg-[#B91C1C] selection:text-[#F4EFE6] sm:px-10 lg:px-16"
    >
      <Bamboo />

      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <header className="ap-item">
          <div className="mb-3 flex items-center gap-3">
            <span className="inline-block h-[1.5px] w-6 bg-[#B91C1C]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#6E675F] sm:text-xs">
              CHAPTER 04 <span className="mx-1 text-[#B91C1C]">•</span> TOOLKIT
            </span>
            <span className="hanko-seal font-serif-editorial flex h-7 w-7 shrink-0 rotate-2 items-center justify-center rounded-[3px] text-[13px] font-semibold italic leading-none opacity-85">
              04
            </span>
          </div>
          <h2 className="font-serif-editorial text-4xl font-normal leading-[1.08] tracking-[-0.015em] text-[#1C1917] sm:text-5xl md:text-[3.65rem]">
            Skills &amp;{" "}
            <span className="relative inline-block pr-1 font-medium italic text-[#B91C1C]">
              powers.
              <svg
                className="absolute -bottom-2 left-0 h-3.5 w-full overflow-visible"
                viewBox="0 0 140 16"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 10.5C34 5.2 92 4.8 137 9.8" stroke="#B91C1C" strokeWidth="2.6" strokeLinecap="round" />
                <path d="M12 13.2C52 9.4 98 9.2 129 12.1" stroke="#1C1917" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="font-serif-editorial mt-4 text-lg italic text-[#6E675F]">always learning more.</p>
        </header>

        {/* The hanging scrolls */}
        <ul className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-6 sm:mt-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {groups.map((group, i) => (
            <Scroll key={group.title} group={group} i={i} />
          ))}
        </ul>

        <p className="font-mono-tech mt-10 flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#8C837A]">
          <span className="h-[1.5px] w-6 bg-[#B91C1C]" />
          Figma → code → release, end to end
        </p>
      </div>
    </Chapter>
  );
}
