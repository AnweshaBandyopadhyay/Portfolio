import Chapter from "@/Components/Chapter";
import ScrambleText from "@/Components/ScrambleText";
import Blossom from "@/Components/Blossom";

const journey = [
  {
    arc: "Arc 03",
    role: "React Native Developer",
    place: "Sconto",
    when: "Apr 2026 — Present",
    current: true,
    points: [
      "Sole frontend developer on a fintech app live on Android and iOS, owning the Android native work and Google Play releases.",
      "Built Know Your Student (KYS): a 3-step verification flow (DigiLocker Aadhaar, college ID, selfie face-match) with status polling and rejection recovery.",
      "Built hardware-backed device binding with a custom Kotlin module (Android Keystore/StrongBox), plus MPIN, screen guards and idle auto-lock.",
      "Built the analytics layer from scratch on Amplitude: 154 typed events across 12 modules, with funnel timing that excludes background time.",
      "Spotted image loading as the cause of marketplace lag and drove the move to CDN-served images.",
    ],
  },
  {
    arc: "Arc 02",
    role: "Front-End Developer",
    place: "Revappayya IT Services",
    when: "Aug 2025 — Mar 2026",
    points: [
      "Built features for a billing platform and a restaurant POS using React, Tailwind CSS and React Native.",
      "Made reusable forms, dropdowns and tables, and managed state with Redux Toolkit.",
      "Shipped KOT, Admin, Customer and Waiter modules covering an order from creation to invoice.",
      "Built an Android billing app in Expo with barcode/QR scanning and PDF invoices.",
    ],
  },
  {
    arc: "Arc 01",
    role: "B.Tech, Electronics & Communication",
    place: "Techno India University",
    when: "Aug 2019 — Jul 2023",
    points: ["Graduated with a CGPA of 8.53/10."],
  },
];

export default function Experience() {
  return (
    <Chapter
      id="experience"
      className="relative flex min-h-svh flex-col justify-center px-5 pb-20 pt-12 sm:px-10"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        {/* Left: the chapter heading, held in place while the branch scrolls */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="ap-item flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
            <span className="h-px w-8 bg-plum/50" />
            <ScrambleText text="Chapter 03 · The journey" />
          </p>
          <h2
            aria-label="Story so far."
            className="mt-4 font-serif text-[clamp(2.75rem,min(6vw,10svh),5.5rem)] font-medium leading-[0.95] tracking-[-0.01em]"
          >
            <span aria-hidden="true">
              <span className="ap-word mr-[0.22em]">
                <span style={{ "--i": 0 }}>Story</span>
              </span>
              <br />
              <span className="ap-word mr-[0.22em]">
                <span style={{ "--i": 1 }} className="italic text-plum">so</span>
              </span>
              <span className="ap-word">
                <span style={{ "--i": 2 }} className="relative italic text-plum">
                  far.
                  <svg
                    viewBox="0 0 200 14"
                    preserveAspectRatio="none"
                    className="ap-ink absolute -bottom-[0.02em] left-[2%] h-[0.16em] w-[90%] text-ink/80"
                  >
                    <path
                      d="M2 9 C 40 2, 70 13, 105 7 S 170 3, 198 8"
                      pathLength="1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h2>
          <p
            style={{ "--i": 3 }}
            className="ap-item mt-5 max-w-sm font-serif text-xl italic leading-snug text-ink-faint sm:text-2xl"
          >
            every branch grows a little crooked. that&apos;s the good part.
          </p>
        </div>

        {/* Right: the branch. An ink stroke draws down; a blossom marks each stop. */}
        <ol className="relative">
          <span aria-hidden="true" className="journey-stem" />
          {journey.map((step, i) => (
            <li
              key={step.role}
              style={{ "--i": 4 + i }}
              className="ap-item relative pb-12 pl-12 last:pb-0 sm:pl-16"
            >
              <span className="absolute left-0 top-0.5 grid h-8 w-8 place-items-center">
                {step.current && <span aria-hidden="true" className="journey-pulse" />}
                <Blossom open={step.current} className="relative h-8 w-8 text-plum" />
              </span>

              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-faint">
                <span>{step.when}</span>
                {step.current && (
                  <span className="border border-plum/60 px-1.5 py-0.5 text-plum">now</span>
                )}
              </p>
              <h3 className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] font-medium leading-tight">
                {step.role}
              </h3>
              <p className="mt-0.5 font-serif text-xl italic text-plum">at {step.place}</p>

              <ul className="mt-4 max-w-2xl space-y-2.5">
                {step.points.slice(0, 3).map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-plum/60" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Chapter>
  );
}
