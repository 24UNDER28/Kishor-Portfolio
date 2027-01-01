# Brand — Kishor Shahi

Growth Marketing Specialist. Pure white canvas, brick-red accent, a six-colour palette (brick, near-black, greige, plum-brown, teal, cobalt). Calm, precise and measured.

## Colour guidelines (`app/globals.css`)

Global palette, set by the brand owner and applied as the single colour
system for the site. Pure white is the page background.

| Palette colour | Hex | Role |
| --- | --- | --- |
| Brick red | `#B82118` | Primary accent: links, eyebrows, primary buttons, active nav, closing CTA |
| Near-black | `#111113` | Body text and headings |
| Greige | `#CBBFBC` | Hairlines and card borders (decorative) |
| Plum-brown | `#6A4845` | Secondary text, input borders |
| Teal | `#6B9DA3` | Secondary accent: hero glow, icon and decorative accents (not for text on white) |
| Cobalt blue | `#3A5B9D` | Secondary accent: decorative accents; text-safe on white (≈6.6:1) |

### Semantic tokens

| Token | Hex | Use | Contrast on background |
| --- | --- | --- | --- |
| `--background` | `#FFFFFF` | Page background (mandated pure white) | — |
| `--foreground` | `#111113` | Text, headings | ≈18.9:1 |
| `--accent` | `#B82118` | Links, eyebrows, primary buttons | ≈6.4:1 (white on accent ≈6.4:1) |
| `--accent-hover` | `#8F1A13` | Primary button hover, darker brick | ≈9:1 |
| `--accent-soft` | `#F6E4E2` | Tints, image placeholders, selected states | — |
| `--muted` | `#6A4845` | Secondary text; input borders | ≈8:1 |
| `--border` | `#CBBFBC` | Hairlines, card borders | decorative only (≈1.8:1) |
| `--surface` | `#F7F4F2` | Cards, alternate sections (greige tint) | — |
| `--error` | `#B82118` | Validation and error states | ≈6.4:1 |
| `--palette-teal` / `--palette-cobalt` | `#6B9DA3` / `#3A5B9D` | Raw palette values; also exposed as `teal` / `cobalt` Tailwind colours (e.g. `bg-cobalt`) | see palette table above |

### Rules

- Never put body copy in greige (`--border`) or teal; they fail text contrast on white.
- Use the brick accent sparingly: one primary action per view, plus links and eyebrows.
- Teal and cobalt are supporting colours. Keep them decorative, never competing with brick.
- Components use the semantic tokens only. Change colour here, not per component.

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
- Eyebrows: 12px, uppercase, 0.14em tracking, accent colour (brick red).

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
