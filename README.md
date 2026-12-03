# Portfolio

Anwesha Bandyopadhyay's personal portfolio. Built with [Next.js](https://nextjs.org) 16 (App Router),
React 19 and Tailwind CSS v4, in a hand-made "washi paper & sumi-e ink" style: warm paper,
black ink, plum-red blossoms.

## Getting started

Requires Node.js 20.9+.

```bash
npm install
npm run dev     # dev server at http://localhost:3000
npm run build   # production build (needs internet: fonts are fetched from Google Fonts)
npm run start   # serve the production build
npm run lint    # ESLint (Next.js core-web-vitals rules)
```

Tailwind is pinned to `~4.1.18` on purpose: Tailwind 4.2+ depends on an ESM-only package that
fails to build on Node below 20.19. Once you're on Node 22+, you can upgrade with
`npm install -D tailwindcss@latest @tailwindcss/postcss@latest`.

## Project layout

```
public/                      static files, served from /
  loader/loader.mp4          intro animation for the loading screen
  loader/poster.webp         its first frame, shown until the video plays
  cat_tail_swing.mp4         ink cat on a branch (About section)
  resume.pdf                 linked from the Hero, NavBar and Contact
  favicon.svg

src/
  app/                       routes (Next.js App Router)
    layout.jsx               <html> shell: fonts, site metadata, <Loader>
    page.jsx                 home page: puts the sections in order
    globals.css              Tailwind import, design tokens and all custom CSS
    work/[slug]/page.jsx     one page per project (/work/sconto-app, ...)

  Sections/                  the blocks of the home page, top to bottom
  Components/                reusable pieces and effects used by the sections
  data/
    projects.js              every project: the single source for the carousel and /work pages
    sakuraBlossoms.js        pre-computed flower positions for the sakura tree in Selected work
  assets/                    images imported in code (optimised by next/image)
```

The `@/` import alias points to `src/` (see `jsconfig.json`), so `@/Components/Reveal`
is `src/Components/Reveal.jsx`.

## The home page, section by section

`src/app/page.jsx` renders these in order. The `#id` is what the NavBar links to.

| Section | File | What happens there |
| --- | --- | --- |
| Hero `#hero` | `Sections/Hero.jsx` | Name, typing role line (`react-type-animation`), resume link. Two blossom branches (`SwayingTree`) sway on their own and lean toward the cursor. |
| Petal gust | `Components/Petals.jsx` | Between Hero and About: as you scroll, a wave of plum petals blows across and the screen briefly blurs while About fades in. |
| 01 · About `#about` | `Sections/About.jsx` | Headline, three info cards and the ink cat video (`CatVideo`). |
| 02 · Selected work `#projects` | `Sections/Projects.jsx` → `Components/SelectedWork.jsx` | A draggable carousel of ink cards with a sakura tree and drifting petals (`SakuraCanvas`). "View project" opens `/work/<slug>`. |
| 03 · The journey `#experience` | `Sections/Experience.jsx` | Work and education timeline along a blossom branch. |
| 04 · Toolkit `#skills` | `Sections/Skills.jsx` | Skill groups as hanging scrolls that unroll when the section opens. |
| Say hi `#contact` | `Sections/Contacts.jsx` | A short letter, a red hanko stamp that opens an email, and links. |
| NavBar | `Components/NavBar.jsx` | Fixed bar at the bottom of the screen. |

The full-screen loading screen (`Components/Loader.jsx`) is mounted in `layout.jsx`, so it
covers the page until it has loaded (shown for 0.9–8 s).

## Components

| Component | Used by | What it does |
| --- | --- | --- |
| `Chapter` | About, Experience, Skills, work page | A section that "opens" once, when it is about 40% in view. Its children animate in through `[data-open="true"]` in CSS, or by calling `useChapterOpen()`. Sections that already opened stay open when you come back from a project. |
| `Reveal` | Contacts, work page | Fades and slides its children in the first time they scroll into view. |
| `ScrambleText` | About, Experience | Chapter labels that "decode" from random glyphs when their chapter opens. |
| `SwayingTree` | Hero | A branch image that sways and follows the cursor (on mouse devices only). |
| `Petals` | home page | The Hero → About petal gust (see above). |
| `SelectedWork` | Projects | The project carousel (drag/swipe, arrows, ← → keys). |
| `SakuraCanvas` | SelectedWork | Canvas of falling petals. Runs only while on screen. |
| `ProjectCover` | work page | A project's picture: its screenshot, or an ink/plum plate with the title for projects without one. |
| `CatVideo` | About | The cat video, blended into the paper. Plays only while on screen. |
| `Blossom` | Experience | A small five-petal SVG flower. |
| `Doodles` | NavBar, About | Small hand-drawn SVG icons (`Heart`, `IconPin`, `IconBriefcase`, `IconCap`). |
| `Loader` | layout | The loading screen. |

Every animation respects `prefers-reduced-motion`: videos, canvases and cursor effects stay
still for people who ask for less motion.

## Projects and the /work pages

All project content lives in **`src/data/projects.js`**. To add, edit or reorder a project,
change only that file:

- The carousel uses the short fields: `title`, `tag`, `description`, `tech`, `keywords`, `cover`.
- `/work/<slug>` also shows `role`, `place`, `when`, `overview`, `highlights` and `stack`.
  Fields you leave out are simply not shown.
- `cover` is either `{ kind: "image", src: <imported image> }` (put the image in `src/assets/`)
  or `{ kind: "art", tone: "ink" | "plum", label: "..." }` for a typographic plate.
- `cardArt` (optional) is a cut-out picture with a transparent background, such as device
  mockups. A card with one switches to the showcase layout on screens 1024px and wider: text
  stacked on the left, the picture on the right. The image must have real transparency (not a
  checkerboard painted into the pixels).
- `cardShot` (optional) is a website screenshot, `{ src, url, alt }`. The card shows it in a small
  browser window at the top (with the optional `url` in the address bar), cut off by the card's red hairline,
  in place of the faded watermark title. Styles: `.sumi-browser` in `globals.css`.

`work/[slug]/page.jsx` builds one static page per project at build time
(`generateStaticParams`). Any other slug returns a 404.

**Page transitions:** going from the home page to a project uses React's `<ViewTransition>`.
The active carousel card morphs into the project page's header image (they share the name
`work-<slug>`), while the rest of the page slides sideways. The CSS for this is in the
"Moving between the home page and a project page" block of `globals.css`.

## Styling

There is no `tailwind.config.js`: Tailwind v4 is configured in CSS, in `src/app/globals.css`.

- **`@theme` block (top of the file):** design tokens. Colors (`paper`, `cream`, `ink`,
  `ink-soft`, `ink-faint`, `ember`, `plum`), fonts and the branch sway animations. Each token
  becomes a Tailwind class, such as `bg-paper`, `text-plum`, `font-serif` or `animate-sway`.
- **The rest of the file** holds the custom CSS that utilities can't express easily, grouped by
  section, each block under a comment header: Hero → About wind, Selected work, page transitions,
  Toolkit, Say hi, and the reduced-motion overrides at the end.

Fonts are loaded in `layout.jsx` with `next/font/google` and exposed as CSS variables:

| Font | Class / variable | Used for |
| --- | --- | --- |
| DM Sans | `font-sans` (default) | body text |
| IBM Plex Mono | `font-mono` | labels and small caps |
| Cormorant Garamond | `font-serif` | headings |
| Caveat | `font-hand` | the handwritten line on the loading screen |
| Inter, JetBrains Mono | `--font-inter`, `--font-jetbrains` | Selected work only (not preloaded) |
