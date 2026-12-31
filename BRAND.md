# Brand — Kishor Shahi

Growth Marketing Specialist. Warm editorial paper, deep forest accent, calm and measured.

## Colour tokens (`app/globals.css`)

| Token | Hex | Use | Contrast on background |
| --- | --- | --- | --- |
| `--background` | `#FAF7F2` | Page background | — |
| `--foreground` | `#17211C` | Text, headings | ≈15:1 |
| `--accent` | `#1F6F50` | Links, eyebrows, primary buttons | ≈5.7:1 (white on accent ≈6.1:1) |
| `--muted` | `#6B746F` | Secondary text | ≈4.5:1 |
| `--border` | `#E5DFD5` | Hairlines, card borders | decorative |
| `--surface` | `#FFFDF9` | Cards, alternate sections | — |
| `--accent-soft` | `#E7F0EA` | Tints, image placeholders | — |
| `--accent-hover` | `#18573E` | Primary button hover | — |
| `--error` | `#A32C2C` | Validation and error states | ≈7:1 |

## Typography

- Headings: **Funnel Sans** (variable 300–800, self-hosted via `@fontsource-variable/funnel-sans`).
- Body, descriptions and UI: **Geist Mono Light** (variable 100–900, self-hosted via
  `@fontsource-variable/geist-mono`). `body` sets `font-weight: 300`; labels,
  eyebrows and buttons opt up to 500–600.
- Both are global tokens — `--font-heading` and `--font-body` in `app/globals.css`
  (`@theme inline` also exposes the `font-heading` utility). Set typefaces there,
  never per component; `h1`–`h4` inherit the heading token.
- Eyebrows: 12px, uppercase, 0.14em tracking, accent colour.

## Spacing and layout

- 8px scale (`--space-1` … `--space-15`); section padding 80 / 96 / 120px by breakpoint.
- Container: `max-width: 1200px`, 24px gutters on mobile, 32–40px wider.
- Card radius 20px, pill controls, 48px minimum touch target.

## Motion

- Sections: fade + rise 16px, 500ms, ease-out, once on first view (`components/Reveal.tsx`).
- Card images: scale to 1.03 on hover/focus.
- Buttons, links and accordion: 200ms transitions.
- Selected work: an infinite auto-sliding rail that drifts at 38px/s, eases to a
  stop on hover, takes drag/fling momentum, and dissolves at the edges
  (`components/WorkCarousel.tsx`, spec in `docs/work-carousel-animation.md`).
- `prefers-reduced-motion`: transforms and fades are removed; durations
  collapse, and the work rail becomes a static, snapped horizontal list.

## Imagery

Original abstract paper-art illustrations in `public/images/` (WebP). They contain no text, numbers, logos or people. Alt text describes the composition, not any claim about results.

## Content rules

- Never invent testimonials, clients, results, prices or contact details.
- Anything not yet verified is marked as a placeholder in `lib/data.ts` and shown with a visible "Placeholder" label.
