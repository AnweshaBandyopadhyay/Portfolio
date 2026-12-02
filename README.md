# Portfolio

Personal portfolio built with [Next.js](https://nextjs.org) (App Router) and Tailwind CSS v4.

## Requirements

Node.js 20.9+. Use `npm` (the project uses `package-lock.json`).

Tailwind is pinned to `~4.1.18` on purpose: Tailwind 4.2+ depends on an ESM-only
package that fails to build on Node versions below 20.19. Once you're on Node 22+,
you can upgrade with `npm install -D tailwindcss@latest @tailwindcss/postcss@latest`.

## Scripts

```bash
npm run dev     # start the dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Structure

- `src/app/` – `layout.jsx` (HTML shell + metadata), `page.jsx` (home page), `globals.css` (Tailwind import; there is no `tailwind.config.js` in v4)
- `src/Components/` – `NavBar` (fixed bottom bar), `Doodles` (hand-drawn SVG icons), `Reveal` (scroll-in animation)
- `src/Sections/` – page sections (Hero, About, Projects, Experience, Skills, Contacts)
- `src/assets/` – images, rendered with `next/image`
- `public/` – static files served from `/`, including `resume.pdf`

## Design

Warm "storybook" look: paper background with grain, Anton display type, IBM Plex Mono labels,
Caveat handwriting notes and DM Sans body text (loaded with `next/font`). Colors live in the
`@theme` block in `globals.css` (`paper`, `ink`, `ember`, `sky`, `lilac`, ...), so they can be
used as Tailwind classes like `bg-paper` or `text-ember`.
