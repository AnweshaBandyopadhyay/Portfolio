import Chapter from "@/Components/Chapter";
import ScrambleText from "@/Components/ScrambleText";
import CatVideo from "@/Components/CatVideo";
import { IconBriefcase, IconCap, IconPin } from "@/Components/Doodles";

const cards = [
  {
    Icon: IconPin,
    title: "Based in",
    body: "Kolkata, India.",
  },
  {
    Icon: IconBriefcase,
    title: "Right now",
    body: "React Native developer at Sconto, a fintech app on Android and iOS.",
  },
  {
    Icon: IconCap,
    title: "Studied",
    body: "B.Tech, Electronics & Communication. Techno India University.",
  },
];

const headline = [
  ["yes,", "i", "fixed"],
  ["the", "padding."],
];

export default function About() {
  return (
    <Chapter
      id="about"
      className="about-paper relative flex min-h-svh flex-col overflow-hidden text-ink lg:flex-row"
    >
      <div className="wind-in relative z-10 flex flex-col justify-center px-5 pb-12 pt-12 sm:px-10 lg:w-[calc(100%-var(--cat-w))] lg:pb-20 lg:pl-[max(2.5rem,calc((100vw-80rem)/2))] lg:pr-12">
        {/* Left: words */}
        <div className="max-w-2xl">
          <div>
            <p className="ap-item flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
              <span className="h-px w-8 bg-plum/50" />
              <ScrambleText text="Chapter 01 · About" />
            </p>
            <h2
              aria-label="yes, i fixed. the padding"
              className="mt-4 font-serif text-[clamp(2.75rem,min(6vw,10svh),5.5rem)] font-medium lowercase leading-[0.95] tracking-[-0.01em]"
            >
              {headline.map((line, l) => (
                <span key={l} aria-hidden="true" className={`block ${l === 1 ? "italic text-plum" : ""}`}>
                  {line.map((word, j) => {
                    const i = headline.slice(0, l).flat().length + j;
                    const last = word === "padding.";
                    return (
                      <span key={word} className="ap-word mr-[0.22em]">
                        <span style={{ "--i": i }} className={last ? "relative" : undefined}>
                          {word}
                          {last && (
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
                          )}
                        </span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>
            <p style={{ "--i": 5 }} className="ap-item mt-5 font-serif text-xl italic text-ink-faint sm:text-2xl">
              and the API integration, and the mobile build, and the security layer. you’re welcome.
            </p>
          </div>

          <div style={{ "--i": 6 }} className="ap-item mt-8 max-w-xl space-y-3 text-base leading-relaxed text-ink-soft">
            <p>
              Designers make it pretty; I make it real. I’m a frontend and mobile developer who turns Figma handoffs into fast, responsive products using React, React Native, and Next.js—handling complex API integrations, state management, and animations that don&apos;t tank your frame rate.
            </p>
            {/* <p>
              I like owning features end to end: from the Figma file to the
              release build. Most of my recent work lives in fintech, in
              identity verification, payments and app security, including
              native Android work in Kotlin.
            </p> */}
          </div>

          {/* Notes, ruled in ink like the margin of a scroll */}
          <ul style={{ "--i": 7 }} className="ap-item mt-10 grid border-t border-ink/15 sm:grid-cols-3">
            {cards.map(({ Icon, title, body }, i) => (
              <li
                key={title}
                className={`flex gap-3 py-5 sm:flex-col sm:gap-2 sm:py-6 ${i > 0 ? "border-t border-ink/15 sm:border-l sm:border-t-0 sm:pl-6" : ""} ${i < 2 ? "sm:pr-6" : ""}`}
              >
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-plum" />
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                    {title}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: the cat painting, flush to the edge, quote pinned onto it */}
      <div
        style={{ "--i": 6 }}
        className="ap-item relative h-[min(125vw,80svh)] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-(--cat-w)"
      >
        <CatVideo className="h-full w-full" />
        <div className="absolute bottom-8 left-5 z-10 lg:bottom-14 lg:left-0 lg:-translate-x-1/3">
          <blockquote className="max-w-[16rem] -rotate-2 border border-ink/10 bg-paper/90 px-5 py-4 text-ink shadow-[0_12px_30px_-18px_rgba(31,27,22,0.5)] backdrop-blur-sm">
            <p className="font-serif text-lg italic leading-snug">
              <span className="text-plum">&ldquo;</span>Everything looks effortless when you ignore
              the git history.<span className="text-plum">&rdquo;</span>
            </p>
            <p className="mt-3 flex items-center justify-end gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-faint">
              <span className="h-px w-5 bg-plum/50" />
              keep building
            </p>
          </blockquote>
        </div>
      </div>
    </Chapter>
  );
}
