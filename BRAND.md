# Brand Guidelines — Kishor Shahi Thakuri · v2 "Cinematic"

> v1 (light editorial) was replaced after review: it read as a $100 template.
> v2 is animation-led dark cinema — directed scroll, spring physics, massive
> type — while keeping the performance discipline. Tokens: `app/globals.css`.

## Identity in one line

A film set, not a brochure: deep night canvas, electric cobalt light,
amber sparks, and typography that moves like it means it.

## Colour

| Token | Hex | Role |
|---|---|---|
| Night | `#070A13` | Page canvas |
| Night-2 / Night-3 | `#0C1220` / `#121A2E` | Raised panels, marquee strip, stacking cards |
| Paper | `#EEF1F8` | Primary text on night (~15:1) |
| Muted | `#9AA6BD` | Secondary text on night (~7:1) |
| Cobalt | `#4D6BFF` | Electric accent — large type, glows, bars (≥3:1 on night: display only) |
| Cobalt deep | `#2B44D6` | Button fills (white on it ≈ 7.2:1) |
| Cobalt bright | `#8FA2FF` | Accent text/links on night (≥4.5:1) |
| Amber | `#FFB224` | Signal sparks: availability, metrics, progress, focus ring |
| Success | `#2FCE8F` | Availability dot (header) |

Rules: cobalt is the light source (glows, gradients on fills), amber is punctuation — never a background field. No rainbow gradients; one gradient family (cobalt→amber) reserved for progress/timeline lines.

## Typography

Self-hosted via Fontsource — no CDN, browsers fetch only needed subsets.

| Family | Role |
|---|---|
| Bricolage Grotesque Variable 800 | Massive uppercase display (`CREATIVE / DEVELOPER`), numbers, panel titles |
| Inter Variable | Body/UI copy |
| Instrument Serif italic | The human counterpoint — one italic phrase per headline (`& animator`, `something loud.`, `bars`…) |
| JetBrains Mono | Data only: coordinates, counters labels, index numbers, email |

Display treatments: filled paper, outlined (`-webkit-text-stroke`, `.text-outline` / `.text-outline-cobalt`), and serif-italic cobalt phrases — always in that hierarchy, never mixed randomly.

## Motion system (the core of v2)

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

Topographic contours (Kathmandu, 1,400 m) in paper/cobalt on night, dashed
route to summit, giant outlined `K` watermark in hero. The cobalt dot after
the `K` monogram is the logotype's full stop.

## Accessibility floor

Skip link · landmarks/labelled navs · amber focus ring · keyboard-operable
accordion & menu (Escape closes) · aria-live form/copy feedback · ≥44px
targets · DOM reading order preserved inside the pinned gallery · touch
devices get the vertical gallery (no pin, no cursor) · reduced-motion &
no-JS fallbacks verified in CSS (`<noscript>` style in layout).

## Voice

Short, declarative, a little cocky: “Work that moved numbers, not just
pixels.” CTAs say what happens (“Request case study”, “Send inquiry”).
No arrow-glyphs as text, no exclamation marks.
