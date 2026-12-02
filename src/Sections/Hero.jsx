"use client";

import { TypeAnimation } from "react-type-animation";
import SwayingTree from "@/Components/SwayingTree";
import treeLeft from "@/assets/tree.png";
import treeRight from "@/assets/tree-right.png";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col overflow-hidden px-5 pb-20 pt-6 sm:px-10"
    >
      {/* Blossom branches. Each moves differently so they never sway in lockstep:
          the left one leans toward the cursor quickly, the right one drifts
          against it more slowly, which reads as depth. */}
      <SwayingTree
        src={treeLeft}
        origin="0% 0%"
        lean={2.5}
        drift={[10, 6]}
        follow={1.2}
        sway="animate-sway"
        sizes="(min-width: 1024px) 34vw, 44vw"
        className="absolute -left-6 -top-2 -z-5 w-[min(44vw,11rem)] sm:-left-8 sm:w-[min(34vw,15rem)] lg:-left-[10vw] lg:w-[min(34vw,34rem,72svh)]"
      />
      <SwayingTree
        src={treeRight}
        origin="100% 15%"
        lean={-1.6}
        drift={[-7, -4]}
        follow={1.9}
        sway="animate-sway-alt"
        sizes="(min-width: 1024px) 40vw, 70vw"
        className="absolute -right-4 -top-2 -z-5 w-[min(70vw,20rem)] lg:w-[min(40vw,36rem,62svh)]"
      />

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center pt-40 text-center sm:pt-32 lg:pt-12">
        <p className="font-serif text-2xl italic text-ink-soft sm:text-3xl">
          well hello there, i&apos;m
        </p>

        {/* The name is the headline */}
        <h1 className="mt-2 font-serif text-[clamp(2.75rem,min(6.5vw,10svh),6rem)] font-medium leading-[0.95] tracking-[-0.01em] text-ink">
          Anwesha
          <br />
          <span className="italic text-plum">Bandyopadhyay</span>
          {/* Artist's seal: box sized from the headline, label sized inside it */}
          <span
            aria-hidden="true"
            className="ml-[0.18em] inline-grid h-[0.42em] w-[0.42em] -rotate-6 place-items-center rounded-[3px] bg-plum align-[0.1em] shadow-[inset_0_0_0_2px_var(--color-paper),inset_0_0_0_3px_var(--color-plum)]"
          >
            <span className="font-serif text-[0.17em] font-semibold not-italic leading-none tracking-wide text-paper">
              AB
            </span>
          </span>
        </h1>

        {/* Role */}
        <p className="mt-6 flex items-center gap-4 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-ink sm:text-sm">
          <span className="h-px w-8 bg-plum/50" />
          Frontend Developer
          <span className="h-px w-8 bg-plum/50" />
        </p>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
          Turning pristine Figma files into slightly{" "}
          {/* the word itself is a little off, on purpose */}
          <span className="inline-block -rotate-3 translate-y-0.5 text-ink">misaligned</span>{" "}
          reality, on phones and on the web.{" "}
          <span className="whitespace-nowrap text-ink-faint">(I fix it before release. Mostly.)</span>
        </p>

        <p className="mt-3 h-14 max-w-md font-serif text-xl italic leading-snug text-ink sm:h-8 sm:max-w-none sm:text-2xl">
          <span className="text-ink-faint">currently </span>
          <TypeAnimation
            sequence={[
              "shipping a fintech app at Sconto",
              2200,
              "trying not to get murdered by my 3 cats",
              2000,
              "writing React Native & praying Android behaves",
              2000,
              "running on 90% coffee and 10% hope",
              2200,
            ]}
            speed={55}
            deletionSpeed={70}
            repeat={Infinity}
            className="text-plum"
          />
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-paper transition-colors hover:bg-plum"
          >
            See my work
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="/resume.pdf"
            download="Anwesha_Bandyopadhyay_Resume.pdf"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft underline decoration-plum decoration-2 underline-offset-8 transition-colors hover:text-plum"
          >
            Download resume
          </a>
        </div>

      </div>

      {/* Leads straight into the About section */}
      <a
        href="#about"
        className="group mx-auto mt-6 flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint transition-colors hover:text-plum"
      >
        get to know me
        <span className="text-sm transition-transform group-hover:translate-y-1">↓</span>
      </a>
    </section>
  );
}
