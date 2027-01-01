# Fonts

Custom fonts for this site go here.

## Thunder (uploaded 2027-01-01)

The site's global heading typeface is **Thunder**, loaded from
`Thunder-VF.ttf` in this folder via `next/font/local` in
`app/layout.tsx` (exposed as `--font-thunder`, consumed by the
`--font-heading` token in `app/globals.css`). It is a variable font
with axes `wght` 100–900, `CNTR` 0–100 (contrast: 0 = LC, 100 = HC)
and `ital` 0–14; only the weight axis is loaded, so headings render
at the LC default — the HC hairlines nearly vanish at Black weights
and at small heading sizes.

The remaining files here are the static kit that was uploaded
alongside the variable font: per-style `.otf` binaries (Medium,
SemiBold, Bold, ExtraBold and Black in HC and/or LC, some italic),
the kit's per-style `.css`/specimen `.html` files, and
`thunder.css`, a consolidated stylesheet for the static styles.
`thunder.css` is **not** imported by the site (it references
`.woff2`/`.woff`/`.ttf` statics that were never uploaded), and the
static `.otf` files are available if a specific weight/contrast is
ever needed directly.

Use only fonts you hold a licence for.
