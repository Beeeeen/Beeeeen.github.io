# beeeeen.github.io

My personal site, live at **<https://beeeeen.github.io>**.

A static site built with [Astro](https://astro.build). It ships plain HTML and CSS with
**zero runtime JavaScript**, and deploys to GitHub Pages automatically on every push to
`master`.

---

## Development

```bash
npm install     # install dependencies
npm run dev     # dev server → http://localhost:4321
npm run build   # type-check, then build to dist/
npm run preview # serve the built dist/ locally
```

`npm run build` runs `astro check` first, so a type or template error fails the build
rather than shipping.

## Structure

```
src/
├── data/
│   ├── site.ts          # name, role, links — edit here to change identity
│   ├── focus.ts         # the "what I work on" capability areas
│   └── projects.ts      # public project showcase (currently empty, by design)
├── layouts/
│   └── BaseLayout.astro # <head>, SEO meta, Open Graph, JSON-LD, theme script
├── components/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── ProjectCard.astro
│   ├── StatusBadge.astro
│   └── ThemeToggle.astro
├── pages/
│   ├── index.astro              # home
│   ├── projects/[slug].astro    # generated per entry in projects.ts
│   └── 404.astro
├── styles/
│   └── global.css       # design tokens (light + dark), reset, shared components
└── utils/
    └── text.ts

public/                  # copied verbatim to the site root
design/                  # source SVG and script for the Open Graph card
```

## Why the project list is empty

[`src/data/projects.ts`](src/data/projects.ts) exports an empty array, and the site
renders correctly that way — the Work section shows a short note instead of a card grid,
and no project pages are generated.

This is deliberate. The work is in private repositories, and a public page is the wrong
place for private material. An entry gets added only when all three hold:

1. **The repository is public.** A card that links nowhere is fine. A card that links to
   a 404 is worse than no card.
2. **Nothing in the copy is confidential** — no internal metrics, no revenue or strategy
   detail, no unreleased product name, no client material.
3. **The name is cleared,** if it is a product. Publishing a name before the domain,
   package registries, GitHub org, and trademark classes are checked hands it to whoever
   is watching.

## Adding a project

Add one object to `projects.ts`. Its card, its page at `/projects/<slug>/`, and its
sitemap entry all appear — no other file needs touching.

```ts
{
  slug: 'my-project',          // → /projects/my-project/
  name: 'My Project',
  tagline: 'One line on what it is',
  summary: 'Two or three sentences, shown on the card and as the page lede.',
  body: ['First paragraph.', 'Second paragraph. **Bold** is supported.'],
  metrics: [{ value: '42', label: 'Some number' }],
  stack: ['TypeScript', 'Go'],
  status: 'building',          // live | building | paused | archived
  period: '2026',
  repo: 'https://github.com/...',
  demo: { url: '...', label: 'See it running' },  // optional
  featured: true,
}
```

## Analytics

Off by default. `analytics.goatcounter` in [`src/data/site.ts`](src/data/site.ts)
is an empty string, and while it stays empty **no script tag is emitted at all**
— the build ships no JavaScript.

To turn it on, create a free site at <https://www.goatcounter.com> (free for
personal use) and put the subdomain code in that field. It costs 3.4 KB, sets no
cookies, and honours Do Not Track, so it needs no consent banner.

Google Analytics was considered and rejected on measurement: `gtag.js` is 149 KB
gzipped, against 7 KB for this entire page. It would be the single largest thing
on the site by a wide margin.

## Custom domain

See [`docs/custom-domain.md`](docs/custom-domain.md) — the `CNAME` file, the
three places the origin is hard-coded, the DNS records, and enabling HTTPS.

## Regenerating the Open Graph card

The share image is committed, so neither a normal build nor CI needs `sharp`. Only rerun
this after changing the design:

```bash
npm install --no-save sharp
node design/make-og.mjs
```

## Deployment

Pushing to `master` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
install → `npm run build` → upload `dist/` → deploy to Pages.

The repository's **Settings → Pages → Build and deployment → Source** must be set to
**GitHub Actions**. It already is; this note is here so it does not get switched back to
"Deploy from a branch", which would serve the source tree instead of the built site.
