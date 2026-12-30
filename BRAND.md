# Brand Guidelines — Kishor Shahi Thakuri

The system behind the site. Tokens live in `app/globals.css`; content lives in `lib/data.ts`.
If a new screen disagrees with this document, the screen is wrong.

## Identity in one line

Premium is restraint: cool paper, deep ink, one cobalt accent, topography from Kathmandu —
executed precisely, never decorated randomly.

## Colour

| Token | Hex | Role | Usage rule |
|---|---|---|---|
| Paper | `#F5F6F8` | Page background | Default surface. Never warm/cream. |
| Surface | `#FFFFFF` | Panels, header, chips | On Paper only. |
| Ink | `#0D1526` | Primary text, CTA fill, dark panel | Deep ink-navy, never pure black. |
| Ink-2 | `#1B2740` | Secondary strong text | Project bodies, titles. |
| Muted | `#556175` | Body secondary text | ≥ 4.6:1 on Paper. Line length ≤ ~62ch. |
| Line | `#DFE3EC` | Hairlines, borders | Separation, not boxes around everything. |
| Cobalt | `#1F3AE0` | The single brand accent | Links, metrics, primary hover, route line. |
| Cobalt deep | `#162BAB` | Cobalt hover/pressed | Buttons on dark. |
| Cobalt tint | `#E8EBFF` | Soft fills | Icon wells, quote panel, hover wash. |
| Success | `#137A55` | Availability dot only | Functional, never decorative. |

Rules: one accent. No gradients as decoration (flat colour + 1px lines read
more premium). The ink Contact panel is the one deliberate inversion —
everything else stays light.

Contrast (verified): Ink on Paper ≈ 15.9:1 · Muted on Paper ≈ 5.9:1 ·
White on Cobalt ≈ 7.6:1 · White on Ink ≈ 16.7:1.

## Typography

Self-hosted variable fonts via Fontsource (npm) — no third-party CDN, no
layout shift, browsers fetch only the latin subset each family needs.

| Family | Token | Roles |
|---|---|---|
| Bricolage Grotesque Variable (200–800) | `--font-display` | Headlines, numbers, monogram. Tight, characterful — the voice. |
| Inter Variable (100–900) | `--font-sans` | Body & UI. Quiet, legible at 15–16px. |
| JetBrains Mono Variable | `--font-mono` | **Data only**: coordinates, time, metrics, email. Never labels-for-decoration. |

Scale (fluid, clamped — no breakpoint jumps):

| Class | Size | Leading | Tracking | Weight |
|---|---|---|---|---|
| `.type-display-1` | `clamp(2.6rem, 6.2vw + .5rem, 5.25rem)` | 0.98 | −0.032em | 700 |
| `.type-display-2` | `clamp(1.9rem, 3.4vw + .5rem, 3rem)` | 1.04 | −0.026em | 700 |
| `.type-lead` | `clamp(1.06rem, .6vw + 1rem, 1.25rem)` | 1.65 | 0 | 400 |
| body | 1rem (15px in dense rows) | 1.65–1.75 | 0 | 400 |
| `.type-data` | 0.75rem mono | — | +0.04em | 400 |

Rules: sentence case everywhere (no tracked-out all-caps eyebrows); no
single-word italic/colour accents in headlines; body copy ≤ 62ch.

## Space, shape, layout

- 4pt spacing scale; section rhythm `py-20 lg:py-28` — deliberate, not airy voids.
- Container `max-w-7xl` (80rem) with `px-5 sm:px-8 lg:px-10` gutters.
- Anchors offset by the 4.5rem fixed header (`scroll-padding-top` + Lenis offset).
- Radii by hierarchy: pills for actions/chips, `rounded-[1.5rem]`–`[2rem]` for
  major panels, `xl` for wells. Never one radius everywhere.
- Borders over shadows: flat panels, 1px `Line`. Soft drop shadows are banned
  except the browser default — they are the fastest way to look templated.

## Signature motif

Topographic contour lines (Kathmandu, 1,400 m) with a dashed cobalt route to a
summit dot — hero panel, trek project, quote panel. Pure inline SVG, recolours
via `currentColor`. The cobalt dot after the `K` monogram is the logotype's
full stop.

## Motion

| Token | Value | Used for |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.22, 1, 0.36, 1)` | GSAP reveals, hovers, image zoom |
| GSAP hero | Expo, 1.05s, 0.09 stagger | The single orchestrated load moment |
| Scroll reveals | y 24–28px + fade, 0.8–0.9s, once | Below-fold sections (ScrollTrigger, lazy) |
| Parallax | ±4% max, scrubbed | Hero contour panel only |
| Framer springs | stiffness 180–500 / damping 16–32 | Magnetic CTA, menu, copy check |
| Marquee | 32s linear, pause on hover | Capability strip (CSS only) |

Laws: one load sequence + scroll reveals + pointer-answer only. Nothing
animates without a reason. `prefers-reduced-motion` disables Lenis, GSAP,
springs and the marquee entirely — content is always visible without JS
(inital states are set by GSAP `from()`, never by CSS).

## Voice

Plain, specific, confident. CTAs say what happens (“Request the case study”,
“Send inquiry”). No “Submit”, no arrows-as-text, no exclamation marks.
Numbers are shown where they were measured; placeholders are marked TODO in
`lib/data.ts`, never dressed up as facts.

## Accessibility floor (non-negotiable)

Skip link · semantic landmarks (`header/main/footer`, `nav` labels) ·
focus-visible cobalt ring · keyboard-operable menu with Escape to close ·
aria-live copy feedback · 44px+ touch targets · reduced-motion respected.
