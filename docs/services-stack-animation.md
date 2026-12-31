# The Services deck: reference analysis and motion spec

Reference: <https://stackedcard.framer.website/> — implemented here in
`components/Services.tsx` + `lib/servicesStack.ts` + the `.services-stack`
block in `app/globals.css`, and used by both Services sections
(`app/page.tsx`, `app/services/page.tsx`, which both render `ServicesList`).

## 1. What the reference page actually is

The live page (`stack-showcase`) is a single showcase loop of **four project
cards** — "Identity that Earns a Second Look", "Sites that Carry the Whole
Story", "Packaging with Shelf Presence", "Motion that Makes it feel Alive" —
each a title, a line of copy, a "View project" link and a large image. There
is no page chrome: the card deck *is* the page.

It is the Framer Marketplace **"Stacked Card"** pattern (SegmentUI). That
component's documented controls name the exact mechanics:

| Control | Meaning in the reference |
| --- | --- |
| Scale Step (0–0.2) | how much each card behind the front one shrinks |
| Spacing (0–100px) | vertical distance between the stacked cards |
| Drop Offset (0–300px) | how far a card moves when it is dropped |
| Animation Speed (100–2000ms) | transition duration of a shuffle |
| Pause Duration | dwell on the front card between auto-advances |
| Auto Animate / Swipe / Tap | auto-play plus gesture navigation |

## 2. The motion, beat by beat

Unlike the Selected-work section (a continuous horizontal *rail*), this is a
**deck with a horizontal drop-off**:

1. **Dwell.** One card sits in front, centred, at full size. The cards
   behind it peek out below, each shrunk by one scale step and pushed down
   by one spacing step — an even paper cascade.
2. **Drop.** On every beat the front card slides **horizontally off to the
   left**, picking up a slight rotation as it goes and fading out over the
   second half of its travel, past the edge of the deck.
3. **Scale-up.** Simultaneously every card behind moves one step up the
   cascade: the new front card grows from its shrunk pose to full size,
   the card behind it grows a step, and so on — all on one shared ease, so
   the whole deck breathes as one movement.
4. **Recycle.** The dropped card reappears at the **back** of the deck.
   Because it lands hidden behind the opaque front cards (only its bottom
   peek strip is visible), it can snap there with a zero-length transition
   and the snap is never seen. The deck therefore loops forever with three
   cards and no clones.

```
        front          drop →             next front
      ┌────────┐    ╭────────╮        ┌────────┐
      │ card A │    │ card B │        │ card B │
      └────────┘    └────────┘        └────────┘
      ┌────────┐  A ══slides══▶  left, rotates −4°, fades
      │ card B │  B ══scales══▶  0.94 → 1.00
      └────────┘  C ══scales══▶  0.88 → 0.94
      ┌────────┐  A (recycled, already faded out) → back at 0.88
      │ card C │
      └────────┘
```

Framer ships this as a compiled bundle, so its internal millisecond values
cannot be read out of the page. The constants below reproduce the observable
mechanics — cascade steps, horizontal drop with rotation/fade, dwell — and
each is a named constant in `lib/servicesStack.ts`, so the feel can be tuned
against the reference by eye in one place.

## 3. Values used here

| Constant (`STACK_MOTION`) | Value | Role |
| --- | --- | --- |
| `dwellMs` | 3200ms | rest on the front card before auto-drop |
| `transitionSeconds` | 0.72s | every shuffle, all cards on one ease |
| ease | `cubic-bezier(0.22, 1, 0.36, 1)` | the site's standard ease-out (same as `Reveal`) |
| `scaleStep` | 0.06 per depth | front 1.00 → 0.94 → 0.88 |
| `spacing` | 20px per depth | front y 0 → 20 → 40px |
| `opacityStep` | 0.04 per depth | back of deck recedes slightly |
| `exitRotateDeg` | −4° | rotation while dropping left |
| `exitTravel` | 1.18 × card width | ends fully clear of the deck, faded |
| `swipeThresholdPx` / `swipeVelocity` | 64px / 500px·s⁻¹ | drag → step, else snap back |

Total cycle ≈ 3.9s (3.2s dwell + 0.72s shuffle) per service.

## 4. Implementation notes

- `order` (front → back service indexes) is the only deck state. Normal
  cards animate to `stackPose(depth)` from `lib/servicesStack.ts`, which is
  pure and unit-tested (`tests/services-stack.test.ts`).
- The **exiting** card is special-cased during its beat: keyframes carry it
  from its current x (0, or wherever a drag released it) to
  `−1.18 × width`, rotating 0 → −4°, opacity `[1, 1, 0]` so it stays solid
  while crossing the deck and fades once clear. On completion it snaps —
  transition duration 0 — to its recycled back-of-deck pose.
- **Previous** is the mirror beat: the back card slides in from the left
  (x −1.18 × width, rotate −4° → 0, fading in) while the old front card
  settles one step back up the cascade.
- All cards live in one grid cell (`[grid-area:1/1]`), so the deck height
  is the tallest service and every card stretches to it. Z-index follows
  depth; the card in transit rides on top.
- Auto-play runs only while the deck is idle, on screen
  (`IntersectionObserver`, threshold 0.25), not hovered, not focused, not
  being dragged, and motion is allowed. The next beat is armed only after
  the current shuffle completes, so beats can never overlap.
- The three services need no duplication: the deck itself is the loop.

## 5. Interaction and accessibility

- **Drag** the front card horizontally (touch keeps vertical page scroll);
  past 64px or a 500px/s flick it steps the deck, otherwise it elastically
  snaps back. Drop after a drag continues from the card's release point.
- **Prev / next buttons, dot/progress indicator and 01 / 03 counter** below the
  deck; dots jump by the shorter way round. The deck itself takes arrow
  keys (←/→ step, Home/End jump to first/last) when focused.
- Cards behind the front one are `aria-hidden` + `inert`; a visually-hidden
  `role="status"` line announces manual steps ("Now showing: …") — auto-play
  beats stay silent, and the line re-syncs when the deck or its controls
  receive focus (which also pauses auto-play).
- **Reduced motion:** no auto-play and no slide/scale — stepping swaps the
  front card instantly. Nothing auto-advances.
