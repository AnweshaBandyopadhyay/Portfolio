import Reveal from "@/Components/Reveal";
import { Heart, Squiggle } from "@/Components/Doodles";

const journey = [
  {
    arc: "Arc 03",
    role: "React Native Developer",
    place: "Sconto",
    when: "Apr 2026 — Present",
    current: true,
    points: [
      "Sole frontend developer on a fintech app live on Android and iOS. I own the Android native work and Google Play releases.",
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
    <section
      id="experience"
      className="relative flex min-h-svh flex-col justify-center px-5 pb-20 pt-12 sm:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <Reveal className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
            Chapter 03 · The journey
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.75rem,min(6vw,9svh),4.75rem)] uppercase leading-[0.9]">
            Story <span className="text-sky-deep">so far</span>
          </h2>
          <Squiggle className="mx-auto mt-3 h-3 w-28 text-ember" />
        </Reveal>

        <ol className="relative mt-10 grid gap-8 border-t-2 border-dashed border-ink/20 pt-8 lg:grid-cols-3">
          {journey.map((step, i) => (
            <Reveal as="li" key={step.role} delay={i * 80} className="relative">
              <span
                className={`absolute -top-[calc(2rem+9px)] left-0 grid h-4 w-4 place-items-center rounded-full border-2 border-ink ${
                  step.current ? "bg-ember" : "bg-cream"
                }`}
              />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ember">
                  {step.arc}
                  {step.current && (
                    <span className="ml-2 rounded-full bg-ember px-2 py-0.5 text-cream">Now</span>
                  )}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink-soft">{step.when}</p>
              </div>

              <h3 className="mt-2 font-display text-2xl uppercase leading-tight">{step.role}</h3>
              <p className="font-hand text-xl text-sky-deep">@ {step.place}</p>

              <ul className="mt-3 space-y-2">
                {step.points.slice(0, 3).map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-snug text-ink-soft">
                    <Heart className="mt-1 h-3 w-3 shrink-0 text-ember/70" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
