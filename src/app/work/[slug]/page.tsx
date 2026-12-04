import { ViewTransition, type ReactNode, type ViewTransitionClassPerType } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Chapter from "@/Components/Chapter";
import Reveal from "@/Components/Reveal";
import ProjectCover from "@/Components/ProjectCover";
import { getProject, projects, type Project, type ProjectHighlight } from "@/data/projects";

type Params = Promise<{ slug: string }>;

// Only the projects listed in src/data/projects.js have pages.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Anwesha Bandyopadhyay`,
    description: project.description,
  };
}

const slide: ViewTransitionClassPerType = { "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" };

function Label({ no, children }: { no: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
      <span className="text-plum">{no}</span>
      <span className="h-px w-8 bg-plum/50" />
      {children}
    </p>
  );
}

/** The numbered grid of points under "Key highlights" (or a platform). */
function HighlightGrid({ highlights }: { highlights: ProjectHighlight[] }) {
  return (
    <ol className="mt-10 grid gap-px overflow-hidden rounded-[22px] border border-ink/15 bg-ink/15 sm:grid-cols-2">
      {highlights.map((h, k) => (
        <Reveal
          as="li"
          key={h.title}
          delay={(k % 2) * 120}
          className={`work-point group relative bg-paper p-7 sm:p-9 ${
            highlights.length % 2 === 1 && k === highlights.length - 1 ? "sm:col-span-2" : ""
          }`}
        >
          <span className="font-mono text-xs font-semibold text-plum">{String(k + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 font-serif text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight transition-colors duration-300 group-hover:text-plum">
            {h.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-[15px]">{h.body}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/** The "Built with" pills. */
function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {stack.map((t, k) => (
        <Reveal
          as="li"
          key={t}
          delay={k * 70}
          className="rounded-full border border-ink/20 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-ink-soft transition-colors duration-300 hover:border-plum hover:text-plum"
        >
          {t}
        </Reveal>
      ))}
    </ul>
  );
}

/*
  The project's picture, kept modest: the cut-out mockup (`cardArt`) as is,
  otherwise the screenshot (`cardShot`, or the cover) in a small browser window.
*/
function ProjectPicture({ project }: { project: Project }) {
  const { cardArt: art, cardShot: shot, cover } = project;
  // Projects without a mockup (SkyTeller, Cradiac Bikes) keep their large
  // full-width cover picture.
  if (!art && cover.kind === "image") {
    return (
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-[22px] bg-ink shadow-[0_40px_80px_-40px_rgba(31,27,22,0.7)] sm:aspect-16/10 lg:aspect-2/1">
        <ProjectCover project={project} priority sizes="(min-width: 1280px) 80rem, 100vw" className="work-hero-img" />
      </div>
    );
  }
  if (art) {
    return (
      <div className="relative h-[min(24rem,60vw)] w-full max-w-3xl">
        <Image
          src={art.src}
          alt={art.alt}
          fill
          priority
          draggable={false}
          sizes="(min-width: 768px) 48rem, 100vw"
          className="object-contain drop-shadow-[0_20px_25px_rgba(31,27,22,0.25)]"
        />
      </div>
    );
  }
  // The cover image (e.g. Sky.png, bike.png) comes first; the card's screenshot is the fallback.
  const src = cover.kind === "image" ? cover.src : shot?.src;
  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-ink/15 bg-paper shadow-[0_24px_48px_-32px_rgba(31,27,22,0.5)]">
      <div aria-hidden="true" className="flex items-center gap-3 border-b border-ink/10 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        </span>
        <span className="truncate font-mono text-[10px] tracking-widest text-ink-faint">{shot?.url ?? ""}</span>
      </div>
      <div className="relative aspect-16/10">
        {src ? (
          <Image
            src={src}
            alt={`Screenshot of ${project.title}`}
            fill
            priority
            draggable={false}
            sizes="(min-width: 768px) 48rem, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <ProjectCover project={project} sizes="(min-width: 768px) 48rem, 100vw" />
        )}
      </div>
    </div>
  );
}

export default async function WorkPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const i = projects.indexOf(project);
  // Wraps around, so there is always a next project.
  const nextProject = projects[(i + 1) % projects.length] ?? project;
  const no = String(i + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");
  const words = project.title.split(" ");
  const highlights = project.highlights ?? [];

  const meta: [string, string | undefined][] = [
    ["Role", project.role],
    ["Where", project.place],
    ["When", project.when],
    ["Type", project.tag],
  ].filter((entry): entry is [string, string] => Boolean(entry[1]));

  let section = 0;
  const nextNo = () => String(++section).padStart(2, "0");

  return (
    <ViewTransition enter={slide} exit={slide} default="none">
      <main className="relative min-h-svh px-5 pb-10 pt-6 sm:px-10 sm:pt-8">
        <div className="mx-auto w-full max-w-7xl">
          {/* Top bar */}
          <nav className="flex items-center justify-between gap-4 border-b border-ink/15 pb-5">
            <Link
              href="/#projects"
              transitionTypes={["nav-back"]}
              className="group inline-flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-ink-soft transition-colors hover:text-plum"
            >
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-full border border-ink/20 transition-[translate,border-color,background-color,color] duration-300 group-hover:-translate-x-1 group-hover:border-plum group-hover:bg-plum group-hover:text-paper"
              >
                ←
              </span>
              All work
            </Link>
            <p className="font-mono text-[11px] font-semibold tracking-[0.25em] text-ink-faint">
              <span className="text-plum">{no}</span> / {total}
            </p>
          </nav>

          {/* Heading */}
          <Chapter id={`work-${project.slug}`} className="pt-12 sm:pt-16">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
              <div>
                <p className="ap-item flex items-center gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-soft">
                  <span className="h-px w-8 bg-plum/50" />
                  Chapter 02 · Selected work
                </p>
                <h1
                  aria-label={project.title}
                  className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.5rem)] font-medium leading-[0.92] tracking-[-0.015em]"
                >
                  <span aria-hidden="true">
                    {words.map((word, w) => (
                      <span key={w} className="ap-word mr-[0.2em] last:mr-0">
                        <span
                          style={{ "--i": w }}
                          className={w === words.length - 1 ? "relative italic text-plum" : undefined}
                        >
                          {word}
                          {w === words.length - 1 && (
                            <svg
                              viewBox="0 0 200 14"
                              preserveAspectRatio="none"
                              className="ap-ink absolute -bottom-[0.04em] left-[2%] h-[0.12em] w-[90%] text-ink/80"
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
                    ))}
                  </span>
                </h1>
                <p
                  style={{ "--i": words.length }}
                  className="ap-item mt-6 max-w-xl font-serif text-xl italic leading-snug text-ink-faint sm:text-2xl"
                >
                  {project.description}
                </p>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ "--i": words.length + 1 }}
                    className="ap-item group mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft transition-colors duration-300 hover:border-plum hover:bg-plum hover:text-paper"
                  >
                    Visit site
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-45">
                      ↗
                    </span>
                  </a>
                )}
              </div>

              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ink/15 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                {meta.map(([k, v], m) => (
                  <div key={k} style={{ "--i": words.length + 1 + m }} className="ap-item">
                    <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-ink-faint">
                      {k}
                    </dt>
                    <dd className="mt-1.5 font-serif text-lg leading-snug sm:text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Chapter>

          {/* The picture: kept small, using the same mockup or screenshot as the card */}
          <div className="mt-12 flex justify-center sm:mt-16">
            <ViewTransition name={`work-${project.slug}`} share="morph" default="none">
              <ProjectPicture project={project} />
            </ViewTransition>
          </div>

          {/* The brief */}
          <section className="grid gap-6 border-b border-ink/15 py-14 sm:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
            <Reveal>
              <Label no={nextNo()}>The brief</Label>
            </Reveal>
            <Reveal delay={120}>
              <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.005em]">
                {project.overview}
              </p>
            </Reveal>
          </section>

          {project.platforms ? (
            // One section per platform (e.g. the website and the mobile app),
            // each with its own intro, points and stack.
            project.platforms.map((platform, n) => (
              <section
                key={platform.name}
                className={`py-14 sm:py-20 ${n < (project.platforms?.length ?? 0) - 1 ? "border-b border-ink/15" : ""}`}
              >
                <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                  <Reveal>
                    <Label no={nextNo()}>{platform.name}</Label>
                  </Reveal>
                  <Reveal delay={120}>
                    <p className="font-serif text-[clamp(1.35rem,2.4vw,2rem)] font-medium leading-[1.2] tracking-[-0.005em]">
                      {platform.intro}
                    </p>
                    {platform.link && (
                      <a
                        href={platform.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft transition-colors duration-300 hover:border-plum hover:bg-plum hover:text-paper"
                      >
                        {platform.link.label}
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-rotate-45">
                          ↗
                        </span>
                      </a>
                    )}
                  </Reveal>
                </div>
                <HighlightGrid highlights={platform.highlights} />
                <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                  <Reveal>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-ink-faint">
                      Built with
                    </p>
                  </Reveal>
                  <StackList stack={platform.stack} />
                </div>
              </section>
            ))
          ) : (
            <>
              {/* Key highlights */}
              {highlights.length > 0 && (
                <section className="border-b border-ink/15 py-14 sm:py-20">
                  <Reveal>
                    <Label no={nextNo()}>Key highlights</Label>
                  </Reveal>
                  <HighlightGrid highlights={highlights} />
                </section>
              )}

              {/* Stack */}
              <section className="grid gap-6 py-14 sm:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
                <Reveal>
                  <Label no={nextNo()}>Built with</Label>
                </Reveal>
                <StackList stack={project.stack ?? []} />
              </section>
            </>
          )}

          {/* Next project */}
          <Link
            href={`/work/${nextProject.slug}`}
            transitionTypes={["nav-forward"]}
            className="group flex items-end justify-between gap-6 border-t border-ink/15 py-10 sm:py-14"
          >
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-faint">
                Next project · {String(((i + 1) % projects.length) + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.75rem)] font-medium leading-[0.95] transition-[color,translate] duration-500 group-hover:translate-x-2 group-hover:text-plum">
                {nextProject.title}
              </p>
            </div>
            <span
              aria-hidden="true"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/20 text-lg transition-[background-color,border-color,color,rotate] duration-500 group-hover:-rotate-45 group-hover:border-plum group-hover:bg-plum group-hover:text-paper sm:h-14 sm:w-14"
            >
              →
            </span>
          </Link>
        </div>
      </main>
    </ViewTransition>
  );
}
