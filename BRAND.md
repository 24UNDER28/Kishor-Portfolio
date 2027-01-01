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

- Headings: **Thunder** (variable 100–900, self-hosted from
  `Fonts/Thunder-VF.ttf` via `next/font/local` in `app/layout.tsx`, exposed
  as `--font-thunder`). Only the weight axis is loaded; the contrast axis
  stays at its LC default. Thunder's spacing is already tight, so headings
  carry no negative letter-spacing.
- Sub-headings: **Cal Sans** (variable 400–700, full build incl. optical
  sizing, self-hosted via `@fontsource-variable/cal-sans`). Applies to the
  supporting line under a heading: the `.lead` intro paragraphs and the
  `.subheading` hero line.
- Body, descriptions and UI: **Geist Mono Light** (variable 100–900, self-hosted via
  `@fontsource-variable/geist-mono`). `body` sets `font-weight: 300`; labels,
  eyebrows and buttons opt up to 500–600.
- All three are global tokens — `--font-heading`, `--font-subheading` and
  `--font-body` in `app/globals.css` (`@theme inline` also exposes the
  `font-heading` / `font-subheading` utilities). Set typefaces there,
  never per component; `h1`–`h4` inherit the heading token.
- Eyebrows: 12px, uppercase, 0.14em tracking, accent colour.

## Spacing and layout

- 8px scale (`--space-1` … `--space-15`); section padding 80 / 96 / 120px by breakpoint,
  rising to 128 / 144 / 160px at 1536 / 1920 / 2560px.
- Container: fluid with a stepped `max-width` — 1200px base, 1344px ≥1536px,
  1440px ≥1920px, 1680px ≥2560px, 1920px ≥3840px; gutters 16px on the narrowest
  phones (clamp) easing to 24px, then 32 / 40 / 48 / 64 / 96px by breakpoint.
- Card radius 20px, pill controls, 48px minimum touch target.

## Responsive rules

Breakpoints are CSS px of viewport **width** (Tailwind defaults plus custom
`xs` / `3xl` / `4xl` / `5xl` in `app/globals.css`). Screen diagonal in inches
does not map 1:1 to CSS px — a 5in phone reports ≈320–430 CSS px, a 100in 4K
TV reports 1920 CSS px at 200% browser scaling or 3840 CSS px at 100% — so
covering every width covers every size:

| Range | Width | Typical device |
| --- | --- | --- |
| xs | ≥480px | large phones, landscape phones |
| sm–md | 640–1023px | tablets (portrait) |
| lg–xl | 1024–1535px | tablets (landscape), laptops |
| 2xl | ≥1536px | desktop monitors |
| 3xl–4xl | ≥1920 / ≥2560px | Full-HD / QHD & ultrawide monitors, TVs |
| 5xl | ≥3840px | 4K monitors & TVs (100in class) |

- **Page hero:** the first section of every page uses `.page-hero` —
  `min-height: 100vh` with `100svh` where supported (mobile browser chrome),
  content vertically centred. It is a minimum, so stacked phone layouts and
  the contact form grow past 100vh instead of clipping. On pages whose opener
  also contains a long list (work, services, notes index), only the
  introductory block is the hero; the list follows in a normal section.
- Display type is fluid (`clamp()` in `globals.css`) and steps up again at
  1920px / 2560px / 3840px for distance viewing; the container steps with it.
- Navigation switches to the full menu at `lg` (1024px); below that the
  hamburger menu is used, so tablet portrait never squeezes the header.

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
