# Token preview

`index.html` is a single self-contained, Storybook-style docs page (tokens.css, styles, scripts and token data inlined) that previews every token in `tokens.json` and every component in `components/` (live Angular examples from `components/dist/preview.js`): sidebar tree, docs tables, toolbar (theme, zoom, viewport) and an addons panel (Details, Actions, Accessibility, Code). Shortcuts: `/` search, `S` sidebar, `A` panel, `D` panel position. Open it directly in a browser, or host it anywhere as a static file.

- Regenerate: `node preview/build-preview.mjs` (also runs at the end of `node scripts/build.mjs`).
- Edit the site itself in `preview/src/preview.css` and `preview/src/preview.js`, and the page content in `build-preview.mjs`. Never edit `index.html` by hand.
- The site's own UI uses semantic tokens only, so it re-themes with the tokens.

- Component pages come from `components/metadata/*.json` via `preview/components-pages.mjs`. Run `npm run build` in `components/` first; without it the preview shows tokens only.
