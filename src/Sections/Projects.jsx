import Image from "next/image";
import Reveal from "@/Components/Reveal";
import { LoopArrow, Sparkle } from "@/Components/Doodles";
import bill from "@/assets/BILL.png";
import res from "@/assets/RES.png";
import sky from "@/assets/Sky.png";
import bike from "@/assets/bike.png";

const projects = [
  {
    title: "Sconto App",
    tag: "Fintech · Android + iOS",
    description:
      "Sole frontend developer on a live React Native fintech app. Built student verification (KYS), prepaid-card KYC, rewards, refer-and-earn, an expense tracker and hardware-backed device binding.",
    tech: "React Native · Kotlin · Amplitude",
    cover: { kind: "art", tone: "bg-ember", label: "KYS · KYC · Scoins" },
  },
  {
    title: "sconto.ai",
    tag: "Company website",
    description:
      "Rebuilt the company website with scroll-driven animations and interactive sliders.",
    tech: "Next.js · Tailwind CSS",
    href: "https://sconto.ai",
    cover: { kind: "art", tone: "bg-sky", label: "scroll · slide · ship" },
  },
  {
    title: "RITS Billing Suite",
    tag: "SaaS · Billing",
    description:
      "Billing platform with reusable forms, tables and dropdowns, API-driven billing workflows and invoice generation.",
    tech: "React · Redux Toolkit · Tailwind CSS",
    cover: { kind: "image", src: bill },
  },
  {
    title: "RITS Restaurant Suite",
    tag: "SaaS · Restaurant POS",
    description:
      "POS and order management with KOT, Admin, Customer and Waiter interfaces, covering an order from creation to invoice.",
    tech: "React · Redux Toolkit · Tailwind CSS",
    cover: { kind: "image", src: res },
  },
  {
    title: "SkyTeller",
    tag: "Product interface",
    description:
      "A production interface for Revappayya IT Services, designed for dense data and an easy flow.",
    tech: "React · Tailwind CSS",
    cover: { kind: "image", src: sky },
  },
  {
    title: "Cradiac Bikes",
    tag: "Web experience",
    description: "A responsive product site focused on smooth interaction and clean API syncing.",
    tech: "React · Tailwind CSS",
    cover: { kind: "image", src: bike },
  },
];

function Cover({ cover, title }) {
  if (cover.kind === "image") {
    return (
      <Image
        src={cover.src}
        alt={`Screenshot of ${title}`}
        fill
        sizes="(min-width: 768px) 45vw, 100vw"
        placeholder="blur"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
    );
  }
  return (
    <div className={`absolute inset-0 ${cover.tone} flex flex-col justify-between p-4 text-cream`}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(currentColor 1px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />
      <Sparkle className="relative h-5 w-5 self-end" />
      <div className="relative">
        <p className="font-display text-3xl uppercase leading-none">{title}</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-cream/85">{cover.label}</p>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative flex min-h-svh flex-col justify-center px-5 pb-20 pt-12 sm:px-10"
    >
      <div className="mx-auto w-full max-w-7xl">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
              Chapter 02 · Selected work
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.75rem,min(6vw,9svh),4.75rem)] uppercase leading-[0.9]">
              Things I&apos;ve <span className="text-ember">built</span>
            </h2>
          </div>
          <div className="flex items-end gap-2 text-ink-soft">
            <p className="max-w-[14rem] font-hand text-2xl leading-tight">
              apps people actually tap, swipe and pay with
            </p>
            <LoopArrow className="h-10 w-20 rotate-12 text-ember" />
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const Wrapper = project.href ? "a" : "div";
            const wrapperProps = project.href
              ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
              : {};
            return (
              <Reveal as="li" key={project.title} delay={(i % 3) * 90}>
                <Wrapper {...wrapperProps} className="group block">
                  <div className="rounded-sm bg-cream p-2 shadow-[5px_5px_0_rgba(31,27,22,0.1)] transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="relative aspect-2/1 overflow-hidden rounded-sm bg-paper-deep">
                      <Cover cover={project.cover} title={project.title} />
                    </div>
                  </div>

                  <div className="mt-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">
                      <span className="text-ember">EP_{String(i + 1).padStart(2, "0")}</span> · {project.tag}
                    </p>
                    <h3 className="mt-1 font-display text-2xl uppercase leading-none">
                      {project.title}
                      {project.href && (
                        <span className="ml-1.5 inline-block text-lg text-ember transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                          ↗
                        </span>
                      )}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-ink-soft">
                      {project.description}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-sky-deep">{project.tech}</p>
                  </div>
                </Wrapper>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
