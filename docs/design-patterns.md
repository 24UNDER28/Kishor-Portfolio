# Design patterns (original implementation notes)

These notes describe general portfolio-site patterns and how this project applies them. All copy, artwork, names, prices and testimonials in this repo are original or placeholders.

## Layout
- Single-column hero with a supporting visual on wide screens; stacks on mobile.
- Featured work runs as an edge-to-edge, auto-sliding rail; three-column grids for services, testimonials and notes.
- Sections separated by full-width bands, with alternating surface tones for rhythm.
- Content width capped at 1200px with responsive gutters.

## Components
- Header: wordmark, primary nav, primary CTA, and a menu toggle below 768px.
- Project cards: image, category label, short outcome line. Placeholder status is visible.
- Service cards: short description, included items, and a starting price with a placeholder marker.
- Testimonial cards: quote, attribution, and a placeholder portrait slot.
- Note cards: cover, category and read time, excerpt.
- FAQ: accessible accordion using buttons with `aria-expanded` and `aria-controls`.
- Closing CTA band followed by a multi-column footer.

## Interaction and motion
- Sections fade and rise 16px on first view (500ms, ease-out).
- The hero name is an all-caps text marquee on a single line along the bottom
  of the hero (6rem above its bottom edge), at double the original display
  size. It loops seamlessly on a duplicated track, pauses on hover, and is
  static under reduced motion. The hero content (eyebrow, the large Cal Sans
  sub-heading, then the buttons) is anchored just above it, so the gap
  between the buttons and the marquee stays a small fixed amount at any
  height. See the hero marquee block in `app/globals.css`.
- Featured work drifts horizontally forever on a duplicated, offset-wrapped track;
  hover eases it to a stop, a drag flings and then settles back into the drift, and
  cards scale/fade toward the edges. Details in `docs/work-carousel-animation.md`.
- Card images scale to 1.03 on hover or focus.
- Buttons and accordion transitions run 200ms.
- Reduced motion removes transforms and fades, and turns the work rail into a
  static, snapped horizontal list.

## Typography and colour
- Thunder display headings over a monospace body in Light (Geist Mono). Thunder is loaded as a variable font (wght 100–900, LC contrast) via `next/font/local` and mapped to the single `--font-heading` token, so every `h1`–`h4` and `font-heading` utility follows it. Sub-headings (the `.lead` intros and the hero sub-heading line) use Cal Sans via the `--font-subheading` token.
- Tokens defined in `app/globals.css` and documented in `BRAND.md`.
