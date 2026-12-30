# Kishor Shahi Thakuri — Portfolio

A premium, featherweight portfolio built with Next.js 16, TypeScript and
Tailwind CSS v4. Smooth Lenis scrolling, one orchestrated GSAP entrance,
Framer Motion micro-springs — and a strict performance budget, because
“premium” you can *measure* beats premium you can only screenshot.

**Brand system:** see [`BRAND.md`](./BRAND.md) · **Content:** edit [`lib/data.ts`](./lib/data.ts)

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also runs type checks)
npm run lint
```

## What “$10,000 worth” means here, concretely

| Claim | How it's earned |
|---|---|
| Loads featherweight | Server-rendered static page; zero stock photos (all artwork is inline SVG); self-hosted variable fonts (latin subsets only); ScrollTrigger code-split and imported after first paint; `LazyMotion` + `domAnimation` for Framer Motion; `optimizePackageImports` for lucide/framer-motion. |
| Butter-smooth scroll | Lenis driven by GSAP's ticker (single rAF loop, lag smoothing off), `lerp 0.09`, native touch scrolling left alone. |
| Premium motion | One choreographed hero entrance (masked lines, Expo ease), restrained scroll reveals, ±4% parallax, spring-physics magnetic CTAs and menu. Nothing animates without answering the user. |
| Real brand system | Documented colour/type/space/motion tokens (`BRAND.md` + `globals.css`) — one cobalt accent, fluid type scale, sentence-case voice. |
| Responsive, mandatory | Fluid `clamp()` type, grids that reflow at sm/lg, 44px targets, mobile menu — verified down to 360px. |
| Accessible | Skip link, landmarks, visible focus, Escape-closable menu, aria-live feedback, full `prefers-reduced-motion` support (motion engines switch off entirely), visible text without JS. |
| SEO-ready | Metadata API, Open Graph image (`app/opengraph-image.tsx`), `sitemap.ts`, `robots.ts`, semantic headings. |

### Performance, measured (production build)

Measured from the build output — script tags actually referenced by the
prerendered HTML, gzip-compressed; re-measure after dependency changes and
keep the hero stats in `lib/data.ts` honest:

| Asset | Size (gzipped where noted) |
|---|---|
| Initial JavaScript (all script tags in the HTML) | **≈253 KB** — Next/React runtime, GSAP core, Lenis, Framer Motion (lazy features), app code |
| CSS (whole design system) | ≈9 KB |
| Fonts (latin subsets actually downloaded: Bricolage 45 KB + Inter 48 KB + JetBrains Mono 39 KB) | ≈132 KB |
| Images / video | **0 bytes** — every visual is inline SVG |
| ScrollTrigger | code-split into a deferred chunk (≈17 KB), loaded after first paint; never blocks the hero |

253 KB of JavaScript is not magic-small — most of it is the React/Next
runtime baseline — but it is measured, budgeted, and carries the entire
interaction model. The alternative most portfolios ship (hero video, stock
photography, three animation libraries loaded eagerly, template CSS) is
several megabytes before the first scroll.

## Tooling map — what each installed tool actually does

Runtime (ships to visitors):

- **Next.js 16 / React 19 / TypeScript** — App Router, static rendering.
- **Lenis** — smooth scrolling (owned solely by `components/Providers.tsx`).
- **GSAP core + ScrollTrigger** — hero timeline synchronised with Lenis;
  ScrollTrigger lazily imported for below-fold reveals/parallax.
- **Framer Motion** — component springs only (menu, magnetic pull, copy
  feedback), via `LazyMotion`/`domAnimation` to trim the bundle.
- **Tailwind CSS v4 + shadcn/ui conventions** (`components.json`) — styling
  tokens mapped to the brand palette.
- **Lucide** — icons, tree-shaken.

Build-time / workflow (zero bytes shipped — this is the point):

- **Graphify** (`npm run graphify`) — code knowledge graph. Per `AGENTS.md`,
  query it before searching the codebase.
- **Omniroute** (`npm run omniroute`) — local AI routing for the workflow.
- **21st Dev** (`npm run 21st`, `@21st` registry in `components.json`) —
  component sourcing when a section needs a richer pattern than CSS alone.
- **Agent Skills** (`npm run skills`) — installed skills incl.
  `frontend-design`, whose anti-template rules shaped this design.
- **Ponytail** — keep-it-simple discipline: smallest dependency that does
  the job, deleted demo scaffolding, no speculative abstractions.

Deliberately **not** shipped: `react-motion` — its peer range (React ≤16)
conflicts with React 19, and Framer Motion covers the same spring physics
with a maintained release line. Installing a library is not a requirement
to load it on every page.

## Project structure

```
app/                  layout (fonts, metadata, providers), page, globals (tokens),
                      icon.svg, opengraph-image, sitemap, robots
components/
  Providers.tsx       Lenis + GSAP ticker + hero timeline + lazy ScrollTrigger
  Header.tsx          fixed header, scroll blur, mobile menu (Framer Motion)
  Hero.tsx            masked-line headline, stats, contour panel
  Marquee.tsx         CSS capability strip
  Work.tsx            project index (editorial offset grid)
  ProjectVisual.tsx   generative SVG cover art (no images to download)
  TopoLines.tsx       signature topographic motif
  About.tsx           principles list
  Capabilities.tsx    stack table + toolchain note
  Process.tsx         4-step process + testimonial
  Contact.tsx         copy-email + mailto inquiry form (nothing stored server-side)
  Footer.tsx          clock, nav, back-to-top
  Magnetic.tsx        pointer-fine magnetic CTA wrapper
  LiveClock.tsx       Kathmandu time (Asia/Kathmandu)
lib/data.ts           ALL editable content — projects, links, copy
BRAND.md              colour / type / motion / voice guidelines
```

## Make it yours (5-minute checklist)

1. `lib/data.ts` — real email, domain (`site.url`), project titles/links,
   testimonial name, social URLs (marked with `TODO` comments).
2. Deploy to Vercel; set your production domain in `site.url` so OG/sitemap
   URLs resolve correctly.
3. Optional: replace the SVG project covers with real screenshots by
   swapping `components/ProjectVisual.tsx` internals (keep the 4:3 frame).

## Notes

- The contact form intentionally has no backend: submitting composes a
  pre-filled email in the visitor's own mail app. No data is collected or
  stored by this site — swap in a form service only if you need one.
- Reduced-motion visitors get native scrolling and a fully static page;
  the design must (and does) work with JavaScript disabled.
