# Design patterns (original implementation notes)

These notes describe general portfolio-site patterns and how this project applies them. All copy, artwork, names, prices and testimonials in this repo are original or placeholders.

## Layout
- Single-column hero with a supporting visual on wide screens; stacks on mobile.
- Two-column card grid for featured work; three-column grids for services, testimonials and notes.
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
- Card images scale to 1.03 on hover or focus.
- Buttons and accordion transitions run 200ms.
- Reduced motion removes transforms and fades.

## Typography and colour
- Serif display headings (Fraunces) over a neutral sans body (Inter).
- Tokens defined in `app/globals.css` and documented in `BRAND.md`.
