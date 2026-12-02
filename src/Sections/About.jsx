import Chapter from "@/Components/Chapter";
import ScrambleText from "@/Components/ScrambleText";
import { Cloud, IconBriefcase, IconCap, IconPin, Sparkle } from "@/Components/Doodles";

const cards = [
  {
    Icon: IconPin,
    title: "Based in",
    body: "Kolkata, India. Open to relocation.",
  },
  {
    Icon: IconBriefcase,
    title: "Right now",
    body: "React Native developer at Sconto, a fintech app on Android and iOS.",
  },
  {
    Icon: IconCap,
    title: "Studied",
    body: "B.Tech, Electronics & Communication. Techno India University, CGPA 8.53.",
  },
];

const headline = [
  ["look", "closer."],
  ["stay", "curious."],
];

export default function About() {
  return (
    <Chapter
      id="about"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-20 pt-12 text-ink sm:px-10"
    >
      {/* Drifting clouds */}
      <Cloud className="pointer-events-none absolute left-0 top-16 w-56 animate-drift text-sky/20 [animation-duration:70s]" />
      <Cloud className="pointer-events-none absolute left-0 top-1/3 w-80 animate-drift text-sky/10 [animation-delay:-30s] [animation-duration:95s]" />
      <Cloud className="pointer-events-none absolute left-0 top-2/3 w-40 animate-drift text-sky/15 [animation-delay:-50s] [animation-duration:60s]" />

      <div className="wind-in relative mx-auto w-full max-w-7xl">
        <div>
          <p className="ap-item font-mono text-[11px] uppercase tracking-[0.25em] text-ink-faint">
            <ScrambleText text="Chapter 01 · About" />
          </p>
          <h2
            aria-label="look closer. stay curious."
            className="mt-3 font-sans text-[clamp(2.75rem,min(7vw,10svh),5.5rem)] font-bold lowercase leading-[0.9] tracking-[-0.04em]"
          >
            {headline.map((line, l) => (
              <span key={l} aria-hidden="true" className="block">
                {line.map((word, j) => {
                  const i = l * line.length + j;
                  const last = word === "curious.";
                  return (
                    <span key={word} className="ap-word mr-[0.22em]">
                      <span style={{ "--i": i }} className={last ? "relative" : undefined}>
                        {word}
                        {last && (
                          <svg
                            viewBox="0 0 200 14"
                            preserveAspectRatio="none"
                            className="ap-ink absolute -bottom-[0.06em] left-0 h-[0.14em] w-[92%] text-ember"
                          >
                            <path
                              d="M2 9 C 40 2, 70 13, 105 7 S 170 3, 198 8"
                              pathLength="1"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="3.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </span>
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
          <p style={{ "--i": 5 }} className="ap-item mt-3 font-hand text-2xl text-ink-soft">
            notes on code, calm interfaces, and the quiet kind of craft.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div style={{ "--i": 6 }} className="ap-item max-w-xl space-y-3 text-base leading-relaxed text-ink-soft">
            <p>
              I&apos;m a frontend developer with 1+ year of experience building
              production apps across mobile (React Native) and web (React,
              Next.js).
            </p>
            <p>
              I like owning features end to end: from the Figma file to the
              release build. Most of my recent work lives in fintech, in
              identity verification, payments and app security, including
              native Android work in Kotlin.
            </p>
          </div>

          <div style={{ "--i": 7 }} className="ap-item relative lg:justify-self-end">
            <Sparkle className="absolute -left-6 -top-6 h-8 w-8 text-sky" />
            <blockquote className="max-w-sm rotate-1 rounded-md bg-cream p-5 text-ink shadow-[6px_6px_0_rgba(31,27,22,0.15)]">
              <p className="font-display text-4xl leading-none text-ember">&ldquo;</p>
              <p className="font-mono text-sm leading-relaxed">
                Good interfaces are invisible. Great ones are felt.
              </p>
              <p className="mt-3 text-right font-hand text-2xl text-ink-soft">keep building.</p>
            </blockquote>
          </div>
        </div>

        {/* Card strip */}
        <ul style={{ "--i": 8 }} className="ap-item mt-8 grid overflow-hidden rounded-xl border border-ink/10 bg-cream text-ink shadow-[0_10px_40px_-15px_rgba(31,27,22,0.4)] sm:grid-cols-3">
          {cards.map(({ Icon, title, body }, i) => (
            <li
              key={title}
              className={`flex gap-4 p-5 ${i > 0 ? "border-t border-ink/10 sm:border-l sm:border-t-0" : ""}`}
            >
              <Icon className="mt-0.5 h-8 w-8 shrink-0 text-sky-deep" />
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em]">
                  {title}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-ink-soft">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}
