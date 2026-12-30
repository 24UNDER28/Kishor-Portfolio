# Brand Guidelines — Kishor Shahi Thakuri · v3 "Daylight"

> v1 (light editorial) read as a $100 template, so v2 went dark cinema. v3 keeps
> v2's animation-led direction but moves the canvas to **pure white**: ink type,
> cobalt light, amber punctuation. Tokens: `app/globals.css`.

## Identity in one line

A printed monograph that moves: pure-white paper, ink typography, cobalt
light, amber sparks — and choreography that means it.

## Colour

| Token | Hex | Role |
|---|---|---|
| Canvas | `#FFFFFF` | Page canvas — pure white, no tint, no dark mode |
| Surface / Surface-2 | `#F7F8FB` / `#EEF1F7` | Raised panels, marquee strip, mockup chrome |
| Ink | `#0B1120` | Primary text on white (~18:1) |
| Ink muted | `#5B6478` | Secondary text on white (~5.9:1) |
| Line | `rgba(11,17,32,0.13)` | Hairlines, dividers, borders |
| Cobalt | `#4D6BFF` | Electric accent — large type, marks, progress fills (4.3:1, display only) |
| Cobalt deep | `#2B44D6` | Accent text/links and button fills (white on it ≈ 7.2:1; on white ≈ 7.2:1) |
| Cobalt soft | `#EEF1FF` | Tinted panels (principle card, testimonial wash) |
| Amber | `#FFB224` | Signal sparks: dots, metrics, progress, fills |
| Amber ink | `#9A5B00` | Amber as *text* on white (≥5.3:1) — focus ring too |
| Success | `#0E8F5F` | Availability dot (header) |

Rules: cobalt is the light source (fills, gradients, glows), amber is
punctuation — never a background field. Bright amber is never text on white;
use `amber-ink`. One gradient family (cobalt→amber) reserved for progress and
timeline lines. Deeper tints stay in large-type and non-text roles; body copy
never drops below 4.5:1.

## Typography

Self-hosted via Fontsource — no CDN, browsers fetch only needed subsets.

| Family | Role |
|---|---|
| Bricolage Grotesque Variable 800 | Massive uppercase display (`CREATIVE / DEVELOPER`), numbers, panel titles |
| Inter Variable | Body/UI copy |
| Instrument Serif italic | The human counterpoint — one italic phrase per headline (`& animator`, `something loud.`, `bars`…) |
| JetBrains Mono | Data only: coordinates, counter labels, index numbers, email |

Display treatments: filled ink, outlined (`-webkit-text-stroke`, `.text-outline`
/ `.text-outline-cobalt`), and serif-italic cobalt-deep phrases — always in that
hierarchy, never mixed randomly.

## Motion system (unchanged from v2 — the core of the brand)

One owner per system; all orchestrated in `components/Providers.tsx`.

| System | Technique | Where |
|---|---|---|
| Preloader | GSAP counter 000→100 + bar, curtain lift cues hero | `Preloader.tsx` |
| Lenis | Smooth scroll, shared rAF with GSAP ticker, stopped during preload | `Providers.tsx` |
| GSAP hero | Masked lines rise with rotation, staggered fades | Hero |
| **ScrollTrigger pin** | **Pinned horizontal work gallery** + `containerAnimation` inner parallax + progress rail | `#work` (desktop ≥1024px) |
| ScrollTrigger scrub | Word-fill statement, footer name crawl, section-title drift, process line draw, parallax layers | About / Process / Footer |
| ScrollTrigger once | Line reveals, group staggers, counters | Throughout |
| Velocity marquee | Infinite loop whose speed reads scroll velocity | `Marquee.tsx` |
| Framer Motion springs | Custom cursor ring + VIEW/SEND label disc, magnetic CTAs (spring pull), mobile menu, accordion (height spring + rotating plus), copy check swap | `Cursor/Magnetic/Header/Capabilities/Contact` |
| **react-motion** | Mount-once spring ornaments (wobbly/gentle presets): cobalt orb, amber orb, outline ring | `SpringOrbs.tsx` (client-only lazy chunk, error-bounded) |
| CSS | Rotating badge, pulse dot, hover underlines, image zoom | Hero/Header |

react-motion caveat (documented, not hidden): its destination updates rely on
`componentWillReceiveProps`, removed in React 19 — so it is used only for
mount-once entrance springs. Continuous springs use Framer Motion, the
maintained successor of the same spring model.

Laws: pin only the work gallery; scrub for reading (text fill, crawls),
once-only for entrances; reduced-motion disables *everything* (native
scroll, no pin — gallery becomes a vertical stack, preloader/cursor hidden
by CSS, content visible without JS).

## Signature motif

Topographic contours (Kathmandu, 1,400 m) drawn as ink hairlines on white, a
cobalt-dashed route to the summit, giant outlined `K` watermark in hero. The
cobalt dot after the `K` monogram is the logotype's full stop. Project covers
are generative SVG "paper mockups" — white panels, ink chrome, cobalt data,
amber sparks — never stock imagery.

## Accessibility floor

Skip link · landmarks/labelled navs · amber-ink focus ring · keyboard-operable
accordion & menu (Escape closes) · aria-live form/copy feedback · ≥44px
targets · DOM reading order preserved inside the pinned gallery · touch
devices get the vertical gallery (no pin, no cursor) · reduced-motion &
no-JS fallbacks verified in CSS (`<noscript>` style in layout). Contrast is
checked against white: body ≥4.5:1, hairlines and decorative strokes are
never the only carrier of meaning.

## Voice

Short, declarative, a little cocky: “Work that moved numbers, not just
pixels.” CTAs say what happens (“Request case study”, “Send inquiry”).
No arrow-glyphs as text, no exclamation marks.
