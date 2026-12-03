import Reveal from "@/Components/Reveal";

/*
  Final chapter · Say hi, in the washi & sumi-e style: a short letter on
  paper, signed with a red hanko stamp that opens an email.
*/

const EMAIL = "anweshabanerjee181@gmail.com";

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anwesha-20" },
  { label: "GitHub", href: "https://github.com/AnweshaBandyopadhyay" },
  { label: "Resume", href: "/resume.pdf", download: "Anwesha_Bandyopadhyay_Resume.pdf" },
];

/* Low ink hills along the bottom edge, fading up into the paper. */
function InkHills() {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className="contact-hills pointer-events-none absolute inset-x-0 bottom-0 z-0 h-40 w-full sm:h-52"
      aria-hidden="true"
    >
      <path d="M0 220 L0 150 C 180 110, 320 128, 470 100 C 620 72, 760 118, 920 96 C 1080 74, 1240 60, 1440 92 L1440 220 Z" fill="#1C1917" fillOpacity="0.05" />
      <path d="M0 220 L0 182 C 220 150, 420 170, 640 146 C 860 122, 1060 160, 1260 140 C 1340 132, 1400 136, 1440 140 L1440 220 Z" fill="#1C1917" fillOpacity="0.07" />
      <line x1="120" y1="200" x2="320" y2="200" stroke="#1C1917" strokeOpacity="0.08" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="180" y1="208" x2="420" y2="208" stroke="#1C1917" strokeOpacity="0.05" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export default function Contacts() {
  return (
    <section
      id="contact"
      className="washi-texture sumi-section relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-20 pt-14 selection:bg-[#B91C1C] selection:text-[#F4EFE6] sm:px-10 lg:px-16"
    >
      <InkHills />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <span className="inline-block h-[1.5px] w-6 bg-[#B91C1C]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#6E675F] sm:text-xs">
              FINAL CHAPTER <span className="mx-1 text-[#B91C1C]">•</span> SAY HI
            </span>
            <span className="hanko-seal font-serif-editorial flex h-7 w-7 shrink-0 rotate-2 items-center justify-center rounded-[3px] text-[13px] font-semibold italic leading-none opacity-85">
              05
            </span>
          </div>
          <h2 className="font-serif-editorial text-[clamp(2.75rem,min(7vw,11svh),5.75rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#1C1917]">
            Let&apos;s make
            <br />
            something{" "}
            <span className="relative inline-block pr-1 font-medium italic text-[#B91C1C]">
              kind.
              <svg
                className="absolute -bottom-1 left-0 h-[0.18em] w-full overflow-visible"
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
        </Reveal>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <Reveal delay={100}>
            <p className="max-w-xl text-[15px] font-light leading-[1.8] text-[#5C554E] sm:text-base">
              I&apos;m open to frontend and React Native roles, freelance work and
              interesting collaborations. Drop a line. I&apos;d love to hear what
              you&apos;re building.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8C837A]">Write to</span>
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="contact-mail font-serif-editorial mt-2 inline-block break-all text-2xl italic text-[#1C1917] transition-colors duration-300 hover:text-[#B91C1C] sm:text-[2.1rem]"
            >
              {EMAIL}
            </a>

            <ul className="mt-8 flex flex-wrap gap-3">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.download
                      ? { download: link.download }
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    className="font-mono-tech group inline-flex items-center gap-2.5 rounded-full border border-[#1C1917]/25 bg-[#FAF7F2]/70 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#1C1917] shadow-xs transition-all duration-300 hover:border-[#1C1917] hover:bg-[#1C1917] hover:text-[#FAF7F2] sm:text-[11px]"
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="text-[#B91C1C] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      {link.download ? "↓" : "↗"}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Hanko stamp that opens an email */}
          <Reveal delay={200} className="relative justify-self-center lg:justify-self-end">
            <p className="font-serif-editorial absolute -top-12 right-full mr-2 hidden whitespace-nowrap text-right text-lg italic leading-snug text-[#6E675F] sm:block">
              psst… it sends
              <br />
              an email
            </p>
            <svg
              viewBox="0 0 60 40"
              className="absolute -left-14 -top-3 hidden h-10 w-14 text-[#B91C1C] sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path d="M4 6 C 22 4, 44 12, 52 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M44 27 L 52 31 L 54 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <a
              href={`mailto:${EMAIL}?subject=Hi%20Anwesha!`}
              className="contact-stamp font-serif-editorial flex h-36 w-36 flex-col items-center justify-center rounded-[10px] text-center sm:h-40 sm:w-40"
            >
              <span className="text-4xl font-medium italic leading-none sm:text-[2.75rem]">Say hi</span>
              <span className="font-mono-tech mt-3 text-[9px] uppercase tracking-[0.3em] opacity-80">Stamp to send</span>
            </a>
          </Reveal>
        </div>
      </div>

      <footer className="font-mono-tech relative z-10 mx-auto mt-14 flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[#1C1917]/15 pt-5 text-[10px] uppercase tracking-[0.22em] text-[#8C837A]">
        <p>© {new Date().getFullYear()} Anwesha Bandyopadhyay</p>
      </footer>
    </section>
  );
}
