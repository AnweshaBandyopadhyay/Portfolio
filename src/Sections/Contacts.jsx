import Reveal from "@/Components/Reveal";
import { CurvedArrow, Heart, Sparkle } from "@/Components/Doodles";

const EMAIL = "anweshabanerjee181@gmail.com";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anwesha-20" },
  { label: "GitHub", href: "https://github.com/AnweshaBandyopadhyay" },
  { label: "Resume", href: "/resume.pdf", download: "Anwesha_Bandyopadhyay_Resume.pdf" },
];

export default function Contacts() {
  return (
    <section id="contact" className="relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-20 pt-12 sm:px-10">
      <div className="mx-auto w-full max-w-7xl">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
            Final chapter · Say hi
          </p>
          <h2 className="mt-2 font-display text-[clamp(3rem,min(8vw,12svh),6.5rem)] uppercase leading-[0.92]">
            Let&apos;s make
            <br />
            something{" "}
            <span className="whitespace-nowrap text-ember">
              kind
              <Sparkle className="ml-2 inline h-[0.35em] w-[0.35em] -translate-y-[0.45em] text-ink" />
            </span>
          </h2>
        </Reveal>

        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal delay={100}>
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              I&apos;m open to frontend and React Native roles, freelance work and
              interesting collaborations. Drop a line. I&apos;d love to hear what
              you&apos;re building.
            </p>

            <a
              href={`mailto:${EMAIL}`}
              className="mt-8 inline-block break-all font-mono text-lg font-medium text-ink underline decoration-ember decoration-2 underline-offset-8 transition-colors hover:text-ember sm:text-2xl"
            >
              {EMAIL}
            </a>

            <ul className="mt-7 flex flex-wrap gap-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.download
                      ? { download: link.download }
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-ink hover:text-cream"
                  >
                    {link.label}
                    <span aria-hidden="true">{link.download ? "↓" : "↗"}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* "Boop" button */}
          <Reveal delay={200} className="relative justify-self-center lg:justify-self-end">
            <p className="absolute -left-36 -top-10 hidden font-hand text-2xl leading-tight text-ember sm:block">
              psst...
              <br />
              it sends an email
            </p>
            <CurvedArrow className="absolute -left-16 top-2 hidden h-12 w-16 text-ember sm:block" />
            <a
              href={`mailto:${EMAIL}?subject=Hi%20Anwesha!`}
              className="group grid h-40 w-40 place-items-center rounded-full bg-ink text-center text-cream shadow-[0_0_0_10px_var(--color-paper),0_0_0_12px_rgba(31,27,22,0.2)] hover:animate-wiggle"
            >
              <span className="font-mono text-sm font-semibold uppercase tracking-[0.25em]">
                Say
                <br />
                hi
                <Heart className="mx-auto mt-2 h-5 w-5 text-ember transition-transform group-hover:scale-125" />
              </span>
            </a>
          </Reveal>
        </div>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-faint">
          <p>© {new Date().getFullYear()} Anwesha Bandyopadhyay</p>
          <p>Built with Next.js, Tailwind &amp; a pixel cat</p>
        </footer>
      </div>
    </section>
  );
}
