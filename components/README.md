# Components (Angular, Spartan-style)

Layout (App shell, Page header), Actions (Button, Dropdown Menu, Popover), Forms (Field, Input, Textarea, Select, Checkbox, Radio group, Switch, Filter bar), Feedback (Alert, Toast, Dialog, Progress, Skeleton, Empty state), Navigation (Tabs, Breadcrumb, Pagination, Accordion, Sidebar nav) and Data display (Card, Badge, Avatar, Tooltip, Table, Description list, Timeline) for Claude Design System TC, built in Angular 22 with the same architecture as [Spartan UI](https://spartan.ng/components): a headless **brain** layer and a styled **helm** layer. Styles bind only to the semantic tokens in `../tokens.json`.

## Layers

| Layer | Folder | What it does | Spartan equivalent |
|---|---|---|---|
| Brain (headless) | `src/brain/` | Behaviour, keyboard, focus, ARIA. No styles. The menu is built on `@angular/cdk/menu`, as Spartan's is; Tooltip and Popover on the CDK overlay. | `@spartan-ng/brain` |
| Helm (styled) | `src/helm/` | Directives and small components (`hlmBtn`, `hlm-dropdown-menu`, `hlm-field`, `hlmInput`, `hlm-select`…) that add class names. Visuals live in one CSS file per component. | `@spartan-ng/helm` (copied into your app) |
| Styles | `src/helm/*/*.css` → `dist/components.css` | Semantic tokens only. Checked by `scripts/lint-tokens.mjs`. | Tailwind classes |

Spartan styles helm with Tailwind; here helm uses plain CSS classes on top of the token CSS variables, so the components follow `tokens.json` (and dark mode) directly, with no Tailwind config to keep in sync. Like Spartan's helm, the source is meant to be copied into your app and owned there.

## Use

```ts
// angular.json styles: ["garden-tokens/dist/tokens.css", "garden-tokens/components/dist/components.css"]
// tsconfig paths: "@ds/brain/*": ["…/components/src/brain/*"], "@ds/helm/*": ["…/components/src/helm/*"]
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';

@Component({
  imports: [HlmButtonImports, HlmDropdownMenuImports],
  template: `
    <button hlmBtn variant="secondary" [hlmDropdownMenuTrigger]="menu">Options</button>
    <ng-template #menu>
      <hlm-dropdown-menu>
        <button hlmDropdownMenuItem (triggered)="rename()">Rename</button>
        <button hlmDropdownMenuItem variant="destructive" (triggered)="remove()">Delete</button>
      </hlm-dropdown-menu>
    </ng-template>`,
})
```

Needs `@angular/core`, `@angular/common`, `@angular/platform-browser` and `@angular/cdk` 22.

## Files

| Path | What it is | Edit it? |
|---|---|---|
| `src/brain/**`, `src/helm/**` | Component source | Yes |
| `metadata/*.json` | Machine-readable spec per component: parts, inputs, outputs, variants, states, guidelines, a11y, examples, AI hints. `tokens` is filled in by the build. | Yes (except `tokens`) |
| `preview/examples/**` | Live examples. The docs show each file verbatim as its code snippet. | Yes |
| `stories/**`, `.storybook/**` | Storybook stories and config. Docs text comes from `metadata/*.json`, Foundations from `../dist/tokens.flat.json`. Run with `npm run storybook`. | Yes |
| `preview/main.ts`, `preview/playground.ts` | Mounts the examples into the static docs site; Button playground | Yes |
| `apps/user-management/` | Clickable prototype built from the components (`npm run prototype`). Its CSS is held to the same token lint. | Yes |
| `docs/*.md` | Full docs per component | No, generated |
| `COMPONENTS.md` | Short, rule-first reference for LLMs | No, generated |
| `dist/components.css` | All component CSS | No, generated |
| `dist/preview.js` | Compiled Angular bundle used by `../preview/index.html` | No, generated |

## Build

```bash
npm install
npm run build                      # token lint, CSS, ng build of the examples, docs, COMPONENTS.md
node ../preview/build-preview.mjs  # rebuild the docs site with the components
```

`npm run typecheck` runs TypeScript only. The Angular build runs with `strictTemplates`.

## Primary color

The components use `color.*.primary.*` semantic tokens, which point at Garden blue today. To rebrand, repoint those semantic tokens in `tokens.json` and rebuild. Never change component CSS for a brand color.
