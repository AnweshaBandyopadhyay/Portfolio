import { Heart } from "./Doodles";

const links = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Work", href: "#projects" },
  { name: "Journey", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export default function NavBar() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/15 bg-paper/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-8">
        <a
          href="#hero"
          className="hidden shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] md:flex"
        >
          Anwesha.B
          <Heart className="h-3 w-3 text-ember" />
        </a>

        <ul className="flex flex-1 items-center justify-between overflow-x-auto font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft sm:justify-center sm:tracking-[0.18em] [scrollbar-width:none]">
          {links.map((link, i) => (
            <li key={link.name} className={`items-center ${i === 0 ? "hidden sm:flex" : "flex"}`}>
              {i > 0 && <span className="hidden px-3 text-ink/25 sm:inline lg:px-5">|</span>}
              <a
                href={link.href}
                className="whitespace-nowrap px-1.5 py-1 transition-colors hover:text-ember"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/resume.pdf"
          download="Anwesha_Bandyopadhyay_Resume.pdf"
          className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft transition-colors hover:text-ember md:block"
        >
          Resume ↓
        </a>
      </div>
    </nav>
  );
}
