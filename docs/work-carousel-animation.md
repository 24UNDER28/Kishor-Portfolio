# The Selected-work rail: reference analysis and motion spec

Reference: <https://teamcardcarousel.framer.website/> — implemented here in
`components/WorkCarousel.tsx` + the `.work-carousel` block in `app/globals.css`,
and used by the Selected work section of `app/page.tsx`.

## 1. What the reference page actually is

Read from the live page markup (not from eye-witness notes):

| Observation | Value |
| --- | --- |
| Content | Six team members, no header, no hero, no footer chrome — the rail *is* the page |
| Cards in the document | **18** = 6 people × **3 identical sets** |
| Loop technique | Duplication, not a position reset: sets 2 and 3 exist only to fill the gap left by the ones scrolling out |
| Card anatomy | `NN / 06` index label → tall portrait (≈ 3:4–4:5) → role, name, one-line bio → `City, CC` · `Since YYYY` → three social links with `↗` |
| Width | Edge-to-edge: cards bleed past both viewport edges and are clipped, not inset to a container |

The duplication is the important structural fact. A rail that "jumps back" can
never be seamless; a rail that repeats the list and wraps its scroll offset can,
because at the wrap point the pixels are identical.

Everything else below is **behaviour**, which the reference executes in a
compiled client bundle. The model is reconstructed from the structure above plus
the documented behaviour of that family of Framer carousels (infinite rail,
momentum, wheel, optional drift, edge fade, cards that scale/fade away from
centre). Each number is a named constant in the component, so matching it by eye
to the reference is a three-line change — see §4.

## 2. The motion model

One scalar `offset` (px) and one scalar `velocity` (px/s). The track is a single
`translate3d(-offset)` away from them, so the browser only composites.

```
                         pointer drag / arrow key / wheel
                                     │
   ┌──────────────┐   hover, focus   ▼        ┌─────────────────┐
   │  DRIFT       │  ──  offscreen ──▶ ───────▶│  MOMENTUM       │
   │ v → +38 px/s │◀── back in view ───        │ v → 0 (τ = 0.22 │
   └──────────────┘   (τ = 0.65 s)            │ s), offset free │
          │                                   └─────────────────┘
          │  glide to a target (focus a card, ← →)
          ▼
   ┌────────────────────────┐
   │  GLIDE (τ = 0.17 s)    │ ── target reached ──▶ back to DRIFT
   └────────────────────────┘
```

Per frame:

1. `velocity += (desired − velocity) · (1 − e^(−dt/τ))` — exponential easing, so
   every state change is a curve, never a snap.
2. `offset += velocity · dt`.
3. `offset` is wrapped into the width of **one copy** of the list. This is the
   seamless part; nothing fades or resets at the wrap.
4. Track `transform` and per-card `scale`/`opacity` are written directly to the
   DOM (no React state, no re-render).

`desired` is `+38px/s` when the rail is visible and not being read, `0` while
hovering or holding a focused card, and a released flick is exempted from the
hover pause for 900 ms so momentum is never clipped by the cursor.

## 3. Spec as implemented

| Property | Value | Where |
| --- | --- | --- |
| Auto-slide speed | `38 px/s` (one 428 px slot ≈ every 11.3 s) | `DRIFT_SPEED` |
| Resume after a flick | `τ = 0.65 s` | `RESUME_TAU` |
| Ease to stop on hover/focus | `τ = 0.22 s` | `PAUSE_TAU` |
| Glide to a target | `τ = 0.17 s` | `GLIDE_TAU` |
| Fling clamp | `±4200 px/s`, sampled over the last 120 ms of the drag | `MAX_VELOCITY` |
| Card width | `clamp(272px, 30vw, 396px)` (≈ 3 up on desktop, 1.1 on mobile) | `--work-card-w` |
| Gap | `24px` → `32px` from 768 px | `--work-gap` |
| Copies rendered | `max(3, ceil(viewport / copy) + 2)`; 1 under reduced motion | `measure()` |
| Centre emphasis | `scale 1 → 0.945`, `opacity 1 → 0.62` over `1.4` card widths | `EDGE_SCALE`, `EDGE_OPACITY`, `FALLOFF` |
| Edge dissolve | `clamp(24px, 6vw, 96px)` mask at each end | `--work-edge` |
| Drag → click guard | > 6 px of movement cancels the card link | `onClickCapture` |

Interaction surface, chosen to match the reference and stay out of the way:

- **Drag / swipe** with pointer capture and fling momentum. `touch-action: pan-y`
  means vertical page scrolling still works on touch.
- **Wheel:** horizontal intent (`|deltaX| > |deltaY|`) is taken over; vertical
  scrolling is never hijacked.
- **Hover** eases the drift to a halt so a card can be read.
- **Focus** a card (or `←`/`→` on the rail) glides that card to the centre.
- **Off-screen** the rail stops entirely (IntersectionObserver) — no wasted
  frames below the fold.
- **Reduced motion:** no drift, no scale, no mask. It degrades to a plain
  horizontally scrollable list with `scroll-snap-align: center`, and only one
  copy of the list is rendered.

Accessibility notes worth keeping:

- The duplicated copies 2 and 3 are `aria-hidden` **and** `inert`, so screen
  readers and the tab order only ever see the four real projects. Copy 1 is the
  canonical one.
- The rail is a `role="group"` with `aria-roledescription="carousel"` and is
  focusable, so the arrow keys work without a pointer.
- Card links still resolve to `/work#<id>`; the "View all work" link above the
  rail remains the guaranteed, motion-free path to the content.

## 4. Matching it by eye

Only three constants set the feel:

```ts
const DRIFT_SPEED = 38;  // faster = more "ticker", slower = more editorial
const RESUME_TAU = 0.65; // longer = lazier settle back into auto-slide
const PAUSE_TAU = 0.22;  // shorter = more abrupt stop on hover
```

If the reference reads faster or slower than this, change `DRIFT_SPEED` first —
it dominates the perceived character. `EDGE_SCALE` / `EDGE_OPACITY` control how
much the cards dim toward the edges; set `EDGE_SCALE = 1` and
`EDGE_OPACITY = 1` for a flat, non-focus rail.

## 5. Performance

- No layout reads in the loop: geometry (`cardWidth`, `step`, `copy width`,
  viewport width) is measured only in `measure()`, driven by `ResizeObserver`
  and `document.fonts.ready`. `offsetWidth` is used rather than
  `getBoundingClientRect()` so the emphasis scale cannot feed back into the
  measurement.
- The loop writes `transform`/`opacity` only, on a `will-change`-hinted track
  and items. `dt` is clamped to 50 ms so a backgrounded tab cannot teleport the
  rail.
- Only the visible rail animates; the rest of the page keeps its static,
  first-view reveals.
