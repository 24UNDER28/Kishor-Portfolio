# Services sticky card stack

`components/Services.tsx` renders the services used by both the home page and
`/services`. The cards fill the available container width instead of using a
narrow carousel, and the interaction is driven by normal page scrolling.

## Layout and stacking

- Every card is full width. On large screens its content uses two columns:
  the service description on the left and the inclusions and price on the
  right.
- `.services-stack__card` uses `position: sticky`. The first card sticks below
  the site's 80px header, and each following card has a 16px larger top offset.
  This leaves a narrow strip of each earlier card visible as the next card
  overlaps it.
- Later cards have higher z-index values, so they settle over earlier cards.
  The cards remain in their original document order; there is no auto-play,
  drag state, duplicate content, or carousel control to manage.
- A small amount of bottom padding gives the final card room to settle before
  the following section arrives.
- Card height is doubled from its natural content height. The tallest card
  measured ~345px on desktop (two columns), ~370px at 1920px+, ~520px on
  tablets and ~540px on phones (stacked columns); those values live in the
  `--services-card-h` custom property in `globals.css`, and the card minimum
  is `min(2 × --services-card-h, 100svh − sticky top − 24px)`. The viewport
  cap stops a stuck card from hiding its price below the fold on short
  viewports; content taller than the minimum (very narrow phones) exceeds
  it as before. The extra height is distributed rather than left empty:
  the inner grid fills the card (`flex-1` plus a `1fr` row) and the price
  block is pinned to the bottom with `mt-auto`. Reduced-motion cards are a
  static list and keep the full uncapped double height.

## Scroll-linked motion

`useScroll` tracks the stack from its start reaching the viewport start to its
end reaching the viewport start. Each card receives that shared progress and
`stackCardPose` in `lib/servicesStack.ts` converts it into a small scale and
opacity change.

A card begins at full size and opacity. As later cards arrive, it recedes by
one step for each card behind the front card. At the end of a three-card stack:

| Card | Scale | Opacity |
| --- | --- | --- |
| First | 0.93 | 0.92 |
| Second | 0.965 | 0.96 |
| Last | 1 | 1 |

The last card stays full size because it is the card currently being read.
All pose values are clamped, so scrolling outside the stack cannot create
invalid transforms. The pure calculations are covered by
`tests/services-stack.test.ts`.

## Reduced motion and accessibility

With `prefers-reduced-motion: reduce`, the cards become a normal static list:
sticky positioning, transforms, opacity changes, and extra stack padding are
removed. Without reduced motion, the same content remains in normal DOM order
and all service details remain available to screen readers. There are no
hidden carousel slides or automatic announcements.
