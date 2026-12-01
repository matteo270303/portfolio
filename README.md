# Portfolio

A multi-page editorial portfolio built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lenis** and **React Three Fiber** (interactive particle field on the home page). It is exported as a static site for GitHub Pages.

## Pages

| Route | Content | Source |
| --- | --- | --- |
| `/` | Particle hero, intro, featured paper, latest talk, selected projects, skills marquee | all |
| `/about/` | Bio, experience timeline, skills, hobbies | `about.json`, `timeline.json`, `skills.json`, `hobbies.json` |
| `/research/` and `/research/[slug]/` | Publications, each with abstract, status, PDF viewer, DOI and BibTeX | `papers.json` |
| `/projects/` and `/projects/[slug]/` | Filterable project grid and project pages (shows "No projects published yet" while empty) | `projects.json` |
| `/notes/` | Talks and notes filterable by field, with an inline PDF preview and slide download | `notes.json` |
| `/contact/` | Personal and university email, socials, local time | `about.json` |

Detail page slugs are derived from each title, so no extra JSON field is needed.

## Running locally

```bash
npm install
npm run dev     # http://localhost:3000
```

Requires Node.js 18+.

| Command | Description |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build + static export to `out/` |
| `npm run lint` | ESLint (Next config) |

## Project structure

```
portfolio/
├── app/                # Routes (App Router), layout, page transition template
├── components/
│   ├── hero/           # WebGL particle field
│   ├── motion/         # Reusable animation primitives (text reveal, marquee, magnetic, parallax…)
│   └── site/           # Header, footer, cursor, preloader, lists, grids, viewers
├── content/            # JSON content (edit these)
├── lib/                # Content loading, slugs, BibTeX, helpers
├── public/uploads/     # PDFs, images, papers, notes
└── types/              # Shared TypeScript types
```

## Editing content

All content lives in `/content/*.json`. Put PDFs and images in `/public/uploads/<subfolder>/` and reference them as `/uploads/...`.

- `skills.json` → `level` (1–5) orders the skills; level 5 is marked as *Core*.
- `about.json` → `avatarColors` drives the abstract portrait on the About page.
- `projects.json` → without an `image`, a typographic tile is generated. While the list is empty, the Projects page shows "No projects published yet" and the home section is hidden.
- `papers.json` → optional `status` (e.g. `"Under review"`) shows a badge; remove it once the paper is published.
- `notes.json` → `pdf` is the in-page preview; optional `slides` is the original deck offered as a download, served byte-for-byte (keeps PowerPoint animations).
- `timeline.json` → `year` is a free period (`"2022"`, `"Oct 2025 – Jun 2027"`, `"Oct 2026 – Present"`). Ongoing entries are shown under *Now* on the home page.

## Motion

Page transitions, word-by-word text reveals, scroll-linked text, smooth scrolling, a custom cursor, magnetic buttons, a velocity-driven marquee and the particle hero. Everything respects `prefers-reduced-motion`: with it enabled, the site renders without animations and the hero falls back to plain typography.

## Deploying to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It sets `NEXT_PUBLIC_BASE_PATH` automatically: empty for a `<username>.github.io` repository, `/<repo>` otherwise. `public/.nojekyll` stops GitHub Pages from filtering folders that start with `_`.

## License

MIT
