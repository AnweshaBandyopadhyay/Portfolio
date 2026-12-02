import Reveal from "@/Components/Reveal";
import { CurvedArrow, Sparkle } from "@/Components/Doodles";

const groups = [
  {
    title: "Frontend",
    note: "my home turf",
    color: "bg-ember text-cream",
    items: ["React Native", "React.js", "Next.js", "Expo", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Languages",
    note: "fluent-ish",
    color: "bg-sky text-cream",
    items: ["TypeScript", "JavaScript", "Kotlin"],
  },
  {
    title: "State & Data",
    note: "keeping it tidy",
    color: "bg-lilac text-cream",
    items: ["Redux Toolkit", "React Query", "Zustand"],
  },
  {
    title: "Tools",
    note: "daily drivers",
    color: "bg-ink text-cream",
    items: ["Amplitude", "Git", "Postman", "Figma", "Google Play Console"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative flex min-h-svh flex-col justify-center px-5 pb-20 pt-12 sm:px-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="rounded-[2rem] bg-cream p-7 shadow-[0_20px_60px_-30px_rgba(31,27,22,0.45)] sm:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
                Chapter 04 · Toolkit
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.5rem,min(5.5vw,8svh),4.25rem)] uppercase leading-[0.9]">
                Skills &amp; <span className="text-lilac">powers</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 text-ink-soft">
              <p className="font-hand text-2xl">always learning more</p>
              <CurvedArrow className="h-8 w-12 rotate-90 text-ember" />
            </div>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {groups.map((group, i) => (
              <Reveal key={group.title} delay={i * 90}>
                <div className="flex items-baseline gap-3">
                  <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.2em]">
                    {group.title}
                  </h3>
                  <span className="font-hand text-xl text-ink-faint">({group.note})</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {group.items.map((item, j) => (
                    <li
                      key={item}
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:rotate-[-2deg] ${
                        j === 0 ? group.color : "border border-ink/20 bg-paper/60"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            <Sparkle className="h-4 w-4 text-ember" />
            Figma → code → release, end to end
          </p>
        </Reveal>
      </div>
    </section>
  );
}
