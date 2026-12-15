# Zendesk Garden foundation tokens

All values come from the published Garden theming package, `@zendeskgarden/react-theming@9.16.1` (Apache-2.0), which is the build of `packages/theming` in github.com/zendeskgarden/react-components. Nothing here is invented. Each JSON group has a `$extensions.source` naming the exact file. The 204 palette hexes were checked automatically against the source file, and all of them match.

## Files

- `tokens/primitives.json`: raw values. Color palette (17 hues × 12 steps, plus white/black), opacity, space, font family/size/line-height/weight, icon sizes, border radius/width/style, shadow ring widths, breakpoints.
- `tokens/semantic.light.json` and `tokens/semantic.dark.json`: role-based colors that point to primitives, plus one elevation shadow.
- `tokens.css`: all of the above as CSS custom properties. Light is the default. Put `data-color-scheme="dark"` on `<html>` (or any container) to switch to dark.

JSON uses the W3C Design Tokens format (`$value`, `$type`, `{alias}` references), so Style Dictionary, Tokens Studio and similar tools can read it.

## Primitives vs semantics

Primitives are the paint swatches: `color.blue.700 = #1f73b7`. They describe what a value is, not where it goes. Semantics name the job: `color.foreground.primary` says "primary text/link color" and points to `{color.blue.700}` in light mode and `{color.blue.600}` in dark mode. Components should only use semantic tokens. That way dark mode, or a rebrand, is a change to the semantic files, and no component code has to change.

Garden picks semantic colors through hue roles. The JSON resolves these roles directly to palette hues: primary is blue, success is green, warning is yellow, danger is red, neutral is grey, and chrome is kale. To rebrand, swap the hue a role points to (for example, primary to royal) and re-point the semantic aliases.

## How to use the CSS

```css
.card   { background: var(--color-background-raised); border: var(--border-sm) var(--color-border-default); border-radius: var(--border-radius-md); padding: var(--space-md); }
.body   { font: var(--font-weight-regular) var(--font-size-md)/var(--line-height-md) var(--font-family-system); color: var(--color-foreground-default); }
.menu   { box-shadow: var(--shadow-elevation-menu); }
```

## Things to know

- The semantic names are Garden's own: `default`, `subtle`, `emphasis`, `raised`, `recessed`, and `onEmphasis`. For example, the main surface is `color.background.default`, not `background.primary`.
- The space scale is not linear. It goes 4, 8, 12, 20, 32, 40, 48, and `md` is 20px.
- Some colors are translucent. `background.disabled` and the three `shadow.*` colors are a palette color at an opacity step. The JSON stores the resolved `rgba()` and notes where it came from.
- The hue is spelled `fuschia` in Garden's source, and that spelling is kept here.
- Product brand colors (support, chat, and so on) are left out. Garden removes them from its own default theme too.

## Not verified, or not in the source

- **Font size to line height pairing.** The sizes and line heights share key names (md is 14px and 20px, lg is 18px and 24px), and that suggests they pair up. But the pairing lives in Garden's typography package, which I did not read.
- **Elevation shadows.** Garden doesn't define a ready-made shadow scale. It only provides shadow colors (small, medium, large) and a function. The single composite here, `shadow.elevation.menu`, is copied from `utils/menuStyles.js`: `0 20px 24px` in light and `0 16px 20px` in dark. Which components use the small and large shadow colors, and with what offsets, was not checked.
- **Focus rings.** The `shadow.width` xs, sm and md values are spread-only rings, `0 0 0 Npx <color>`. The exact focus ring recipe, which uses blue at 600 or 700 with an inner spacer, is in `utils/getFocusBoxShadow.js` and is not tokenised yet.
- **The live docs site.** The garden.zendesk.com pages render through JavaScript, so I could not cross-check against them.
