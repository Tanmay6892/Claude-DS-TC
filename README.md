# Claude Design System TC

A token-first design system with an Angular component library, built so that designers, developers and AI agents all read from the same source of truth. Zendesk Garden supplies the raw palette and measurements; the naming, structure, tooling and components are this system's own.

**What's inside:** 415 design tokens (light and dark) with WCAG AA contrast checks on 110 text/background pairs, and 17 Angular 22 components in five groups, documented in a self-contained, Storybook-style preview site.

## Quick look

**Storybook** is the main way to browse the system: every token, every component with controls, light and dark themes and an accessibility checker. Run it locally (see [Run Storybook](#run-storybook)) or open the published copy on GitHub Pages once it is switched on.

For a no-install look, open [`preview/index.html`](preview/index.html) in a browser. It is one self-contained file: every token, every component with live examples, a Button playground, theme and viewport switches, and copyable code. Shortcuts: `/` search, `S` sidebar, `A` addons panel, `D` panel position.

## Repository structure

```
.
├── tokens.json              ← single source of truth (W3C DTCG format). Edit this.
├── TOKENS.md                ← generated token reference with usage rules (give it to an LLM)
├── CHANGELOG.md             ← what changed in each version
├── dist/
│   ├── tokens.css           ← generated CSS variables, light + dark, text and focus helpers
│   └── tokens.flat.json     ← generated one-record-per-token manifest (AI agents, Figma sync, docs)
├── scripts/
│   ├── validate.mjs         ← naming grammar, references, tiers, derived colors, WCAG AA contrast
│   ├── build.mjs            ← validates, then regenerates dist/, TOKENS.md and the preview
│   └── lib.mjs
├── components/              ← Angular components (Spartan-style brain/helm layers)
│   ├── src/brain/           ← headless behaviour, keyboard, focus, ARIA
│   ├── src/helm/            ← styled layer, one CSS file per component, semantic tokens only
│   ├── metadata/*.json      ← machine-readable spec per component
│   ├── docs/*.md            ← generated per-component docs
│   ├── COMPONENTS.md        ← generated rule-first reference for LLMs
│   ├── preview/examples/    ← live examples shown in the docs site (Storybook reuses them)
│   ├── .storybook/          ← Storybook config: theme toggle, a11y, docs
│   ├── stories/             ← Storybook stories: Introduction, Foundations, one file per component
│   ├── scripts/             ← component build and token lint
│   └── dist/                ← generated components.css and preview.js (used by the preview)
├── preview/
│   ├── index.html           ← generated docs site (do not edit by hand)
│   ├── build-preview.mjs    ← builds the site
│   ├── components-pages.mjs
│   └── src/                 ← the site's own CSS and JS
└── archive/v1/              ← the original three-file token set, kept for reference
```

Generated files are committed on purpose, so the preview works straight from a clone without installing anything.

## How it works

### Two token layers

**Primitives** are raw ingredients such as `color.blue.700`, `space.4` and `font.size.md`. They say what a value *is*. **Semantic** tokens such as `color.background.primary.emphasis` and `space.inset.md` say what a value is *for*. They point at primitives and carry a light and a dark value. Components only ever use semantic tokens, which is what makes dark mode, rebrands and AI-generated UI safe.

### Naming grammar

`{category}.{property}.{role}.{variant}[-{state}]`

`color.background.danger.emphasis-hover` reads as color → background → danger → emphasis → hover. Each word comes from a small fixed list (see `TOKENS.md`), so an agent can predict a token name without guessing. The CSS variable is the same path with hyphens: `--color-background-danger-emphasis-hover`.

### Provenance

Every token records where its value came from in `$extensions`: **Garden** (copied from Garden 9.16.1 source), **Garden rule** (derived with Garden's own logic, such as hover being one palette step darker in light mode) or **This system** (defined here because Garden has no equivalent).

### Components

| Group | Components |
|---|---|
| Actions | Button, Dropdown Menu |
| Forms | Field, Input, Textarea, Select, Checkbox, Radio group, Switch |
| Feedback | Alert, Toast, Dialog |
| Navigation | Tabs, Breadcrumb |
| Data display | Card, Badge, Table |

They follow [Spartan UI](https://spartan.ng/components)'s architecture: a headless **brain** layer (behaviour and accessibility, built on Angular CDK) and a styled **helm** layer. Helm uses plain CSS classes on top of the token variables instead of Tailwind, and a lint step fails the build if any component CSS uses a primitive, a raw color or a raw length. See [`components/README.md`](components/README.md).

## Run Storybook

**1. Install Node.** You need Node **22** (22.22.3 or newer; 24 and 26 also work). The exact version is pinned in [`.nvmrc`](.nvmrc). Check what you have with `node -v`. If you use [nvm](https://github.com/nvm-sh/nvm), run `nvm install` then `nvm use` in the repo folder and it picks the right one. Otherwise download the LTS installer from [nodejs.org](https://nodejs.org).

**2. Install and start.** From the repo root:

```bash
npm install          # first time only; installs everything in components/ (takes a minute or two)
npm run storybook    # starts Storybook at http://localhost:6006
```

The first start takes about a minute while it compiles. Your browser does not open by itself: go to http://localhost:6006. Leave the terminal running; press `Ctrl+C` to stop. Edit a story, a component or its CSS and the page reloads by itself.

**What you'll see:**

- **Introduction**: how this Storybook works.
- **Foundations**: every token from `tokens.json`, with previews (Color, Typography, Space and size, Shape and elevation, Motion and layers).
- **Components**: all 17 components in five groups. Each has a **Docs** page with usage guidance (when to use, do and don't, accessibility) and one story per variant or state. A **States** story shows hover, focus-visible, pressed and disabled side by side. The **Playground** story has the most controls.
- **Toolbar**: the paintbrush switches Light and Dark (it sets `data-color-scheme`, exactly as your app would).
- **Bottom panel**: **Controls** to change inputs live, **Accessibility** for axe results on the current story.

**3. Build a static copy** (optional; this is what GitHub Pages serves):

```bash
npm run build-storybook   # writes components/storybook-static/
```

To look at it, serve that folder with any static server, for example `npx http-server components/storybook-static`. Opening its `index.html` straight from disk does not work.

**Published on GitHub Pages:** `.github/workflows/storybook.yml` builds Storybook on every pull request and deploys it on every push to `main`. It needs one switch, once: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**. The site then appears at `https://<owner>.github.io/<repo>/`.

**If something goes wrong:** `Unsupported engine` or Angular complaining about Node means your Node is too old (step 1). `Port 6006 is in use` means Storybook is already running in another terminal. If an install breaks halfway, delete `components/node_modules` and run `npm install` again.

## Running the builds

You need **Node 22** (see `.nvmrc`) for the component builds. The token scripts run on any Node 18+.

**Tokens** (no packages needed):

```bash
node scripts/validate.mjs   # checks only
node scripts/build.mjs      # validate, then regenerate dist/, TOKENS.md and preview/index.html
```

If validation fails, nothing is built. To change a token, edit `tokens.json` and rebuild; never edit the generated files.

**Components** (Angular 22):

```bash
cd components
npm install
npm run build                       # token lint, CSS, Angular build of the examples, docs, COMPONENTS.md
node ../preview/build-preview.mjs   # rebuild the docs site with the components
```

`npm run typecheck` runs TypeScript only. `npm run lint:tokens` runs the token lint alone.

## Using it in a project

```html
<link rel="stylesheet" href="dist/tokens.css">
<link rel="stylesheet" href="components/dist/components.css">
<html data-color-scheme="dark"> <!-- optional; follows the OS setting if omitted -->
```

```css
.my-panel {
  background: var(--color-background-surface-default);
  padding: var(--space-inset-md);
  border-radius: var(--radius-md);
  font: var(--text-body-md);
}
```

For Angular, add both stylesheets to `angular.json` and map `@ds/brain/*` and `@ds/helm/*` in `tsconfig` paths, then import, for example, `HlmButtonImports` from `@ds/helm/button`. Like Spartan's helm, the component source is meant to be copied into your app and owned there.

## Rebranding

Components use the `color.*.primary.*` semantic tokens, which point at Garden blue today. To rebrand, repoint those semantic tokens in `tokens.json` and rebuild. Never change component CSS for a brand color.

## For AI agents

Give an agent `TOKENS.md`, `components/COMPONENTS.md` and `dist/tokens.flat.json`. They hold every token's use/avoid guidance and every component's parts, inputs, variants, states and accessibility rules in a form that is easy to follow without guessing.
