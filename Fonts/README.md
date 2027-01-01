# Fonts

Custom fonts for this site go here.

## Thunder (uploaded 2027-01-01)

The uploads contained only the kit's per-style `.css` and specimen
`.html` files (a second upload on the same day added the fuller
`.eot`/`.woff`/`.ttf` variants of those stylesheets and one extra
style, `Thunder-BoldHCItalic`), which have been copied into this
folder. The actual font binaries were missing from both uploads —
each `.css` file points to font files with the same base name
(`.woff2`, `.woff`, `.ttf` and/or `.otf`). Note: chat attachments
may be dropping binary font files, so uploading via the GitHub web
UI into this folder (branch `arena/de865e42-kishor-portfolio`) or
as a single `.zip` in chat is more reliable.

Still needed in this folder (the `.woff2` set is enough for the web):

- `Thunder-BoldHC.woff2`
- `Thunder-BoldHCItalic.woff2`
- `Thunder-ExtraBoldHC.woff2`
- `Thunder-ExtraBoldHCItalic.woff2`
- `Thunder-ExtraBoldLC.woff2`
- `Thunder-ExtraBoldLCItalic.woff2`
- `Thunder-BlackHC.woff2`
- `Thunder-BlackHCItalic.woff2`
- `Thunder-BlackLC.woff2`
- `Thunder-BlackLCItalic.woff2`

Once those files are present, `thunder.css` in this folder is a
consolidated stylesheet with one `@font-face` rule per style/weight,
ready to be imported by the site. It is deliberately not imported
yet — the site currently uses Funnel Sans (headings) and Geist Mono
(body) via Fontsource in `app/layout.tsx`.

Use only fonts you hold a licence for.
