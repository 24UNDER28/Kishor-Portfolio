# Kishor Shahi Thakuri — Portfolio (v3 "Daylight")

A pure-white, animation-led portfolio: preloader curtain, massive kinetic type,
a **pinned horizontal-scroll work gallery**, velocity-reactive marquee,
scrub-driven text effects and spring-physics interactions throughout —
on Next.js 16 + TypeScript + Tailwind v4, with a measured performance budget.

**Brand system:** [`BRAND.md`](./BRAND.md) · **Content:** [`lib/data.ts`](./lib/data.ts)

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build + type checks
npm run lint
```

## Animation inventory — every installed tool, actually used

| Tool | Where it runs | Technique |
|---|---|---|
| **GSAP core** | Hero entrance, preloader counter/curtain, counters | Masked line reveals with rotation, counter tween, curtain timeline that cues the hero |
| **GSAP ScrollTrigger** | Work gallery, About, Process, Footer, marquee, progress | **Pinned horizontal scroll** with `containerAnimation` inner parallax + progress rail; word-fill scrub; sticky-card scale-down; process line draw; footer name crawl; section-title drift; parallax layers; scroll progress bar |
| **Lenis** | Whole page | Smooth wheel scroll sharing GSAP's rAF ticker; stopped during preload; anchor handling with header offset |
| **Framer Motion** ("React Motion" springs) | Cursor, header, buttons, accordion, contact | `useSpring` cursor trail that grows into a VIEW/SEND disc; magnetic CTAs; spring mobile menu; height-spring accordion with staggered chips; animated copy/check swap |
| **react-motion** | Hero ornaments | Mount-once springs (`wobbly`/`gentle` presets): cobalt orb, amber orb, rotating outline ring. Client-only lazy chunk (5.4 KB gz) behind an error boundary. *Limitation, documented in `SpringOrbs.tsx`: its prop-update lifecycle was removed in React 19, so continuous springs use Framer Motion — the maintained successor to the same spring model.* |
| **CSS** | Hero badge, header, links | Slow-rotating circular text, pulse availability dot, underline sweeps, panel zooms |

Build-time only (zero bytes shipped): **Omniroute, Graphify** (`npm run graphify`,
query before searching per `AGENTS.md`), **21st Dev** (`npm run 21st`),
**Agent Skills** (`frontend-design`, `graphify`), **Ponytail** (deleting demo
scaffolding, smallest-tool discipline).

Reduced motion: Lenis/GSAP/Framer springs don't run, preloader + cursor are
CSS-hidden, and the horizontal gallery degrades to a vertical stack.
No-JS: same stack fallback via `<noscript>` styles in the layout.

## Performance, measured (production build)

Measured from script tags in the prerendered HTML, gzip:

| Asset | Size |
|---|---|
| Initial JavaScript | **≈257 KB gz** (Next/React runtime, GSAP core, Lenis, Framer Motion, app) |
| Deferred chunks (not in initial) | ScrollTrigger ≈17 KB · react-motion ≈5 KB |
| CSS | ≈11 KB gz |
| Fonts (latin, as downloaded) | Bricolage 45 + Inter 49 + JetBrains Mono 39 + Instrument Serif italic 22 KB |
| Images / video | **0 bytes** — all artwork is layered inline SVG |

Re-measure after dependency changes (`ls .next/static/chunks`, script tags in
`.next/server/app/index.html`) and keep the hero counters in `lib/data.ts` honest.

## Structure

```
app/            layout (fonts incl. Instrument Serif, metadata, Grain, fallbacks),
                page, globals (v2 tokens/utilities), icon, OG image, sitemap, robots
components/
  Providers     preloader timeline, Lenis↔GSAP ticker, hero cue, ALL ScrollTrigger
                choreography incl. pinned horizontal gallery (matchMedia ≥1024px)
  Preloader     counter + progress bar + curtain (GSAP-driven)
  Cursor        FM spring ring → VIEW/SEND label disc (fine pointers only)
  SpringOrbs    react-motion mount-once spring ornaments (+ Orbs lazy wrapper)
  Header        blur bar, GSAP progress hairline, spring mobile menu, magnetic CTA
  Hero          CREATIVE / DEVELOPER massive type, serif-italic accent,
                mouse-parallax layers, rotating badge, animated counters
  Marquee       velocity-reactive GSAP loop, tilted outlined/filled rows
  Work          pinned horizontal panels + containerAnimation parallax (mobile: stack)
  ProjectVisual layered gradient SVG covers (4 scenes)
  About         word-fill scrub statement + sticky stacking rule cards
  Capabilities  spring accordion (staggered chips, ScrollTrigger refresh)
  Process       scrub-drawn timeline + serif testimonial
  Contact       giant type, underline form, magnetic amber submit, copy-email
  Footer        live Kathmandu clock + giant scrub-crawling name
  Magnetic / LiveClock / Year / TopoLines   small shared utilities
lib/data.ts     ALL editable content — search TODO for your real values
BRAND.md        v2 colour/type/motion/voice guidelines
```

## Make it yours

1. `lib/data.ts` — real email/domain, project links (leave `href` unset for
   the built-in "Request case study" mailto), testimonial, socials.
2. Deploy (Vercel works out of the box); keep `site.url` accurate for OG/sitemap.
3. Swap SVG covers in `ProjectVisual.tsx` for screenshots anytime (4:3 frame kept).

## Notes

- The contact form has no backend by design: it composes a pre-filled email
  in the visitor's mail app. Nothing is collected or stored.
- The pinned gallery is desktop-only; touch/reduced-motion/no-JS visitors
  get the same projects as a clean vertical stack, in the same DOM order.
