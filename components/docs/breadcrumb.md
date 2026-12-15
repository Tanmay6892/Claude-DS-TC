# Breadcrumb

GENERATED from `metadata/breadcrumb.json` and `preview/examples/breadcrumb/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Navigation · **Status:** beta · **Version:** 0.1.0

Shows where the current page sits in the hierarchy and links to its ancestors. A nav landmark with an ordered list and aria-current on the last item; deep trails collapse their middle into a menu.

```ts
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';   // imports: [HlmBreadcrumbImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Nav | nav landmark named "Breadcrumb". |  |
| Link | Ancestor page. Truncates past 24 characters with an ellipsis (full text stays in the link). | `color.foreground.primary.default`, `color.foreground.primary.default-hover`, `text.body.md` |
| Separator | Chevron, aria-hidden. | `color.foreground.neutral.subtle`, `icon-size.sm` |
| Current page | Plain text with aria-current="page". | `color.foreground.neutral.default` |
| Overflow menu | Ghost icon button with a dropdown of the hidden ancestors. | `size.control.sm` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `none (helm only, like Spartan); the collapse menu reuses the Dropdown Menu brain`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/breadcrumb/` + `src/helm/breadcrumb/breadcrumb.css`. Class names and semantic tokens only.

Selector: `nav[hlmBreadcrumb] and parts, hlm-breadcrumb-trail`

## API (inputs and outputs)

### nav[hlmBreadcrumb]

Landmark. Renders `nav`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `aria-label` | `string` | 'Breadcrumb' | Change only if a page has two trails. |

### ol[hlmBreadcrumbList], li[hlmBreadcrumbItem]

The ordered list and its items. Renders `ol, li`.

_No props beyond standard HTML attributes._

### a[hlmBreadcrumbLink]

Link to an ancestor. Works with href or routerLink. Renders `a`.

_No props beyond standard HTML attributes._

### [hlmBreadcrumbPage]

Current page, aria-current="page". Renders `span`.

_No props beyond standard HTML attributes._

### li[hlmBreadcrumbSeparator]

Chevron; project your own icon to change it. Renders `li (aria-hidden)`.

_No props beyond standard HTML attributes._

### hlm-breadcrumb-trail

Renders a list of items and collapses the middle past maxVisible. Renders `nav > ol`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `{ label: string; href?: string }[]` | required | Ancestors first, current page last. |
| `maxVisible` | `number` | 4 | Items before collapsing: first, a menu, then the last ones. Minimum 3. |
| `moreLabel` | `string` | 'Show more pages' | Name of the menu button; the hidden count is added. |
| `ariaLabel` | `string` | 'Breadcrumb' | Landmark name. |
| `(navigate)` | `output: { item, event }` | — | Fires when a link or menu item is chosen. In an SPA call event.preventDefault() and route. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look. | link: color.foreground.primary.default; current: color.foreground.neutral.default; separator: color.foreground.neutral.subtle |

## States

| State | Behaviour and tokens |
|---|---|
| link | Primary text, no underline. |
| hover | primary.default-hover and underline. |
| focus-visible | Underline plus the focus ring. |
| current | Neutral text, not a link, aria-current="page". |
| collapsed | The middle items move into a menu; its button announces how many are hidden. |

## Usage guidelines

**When to use**

- Hierarchies three or more levels deep, where people arrive from search or links and need to go up.
- Admin and settings areas, knowledge bases, nested records.

**When not to use**

- Flat sites or one-level apps.
- Showing history: breadcrumbs show hierarchy, not the path the user took.
- Steps of a process: use a stepper.

**Do**

- Start at a meaningful root, end with the current page.
- Use the same names as the page titles they lead to.
- Collapse the middle, not the start or the end, when space is tight.

**Don't**

- Link the current page.
- Use breadcrumbs as the only navigation.
- Put more than one trail on a page.

## Content guidelines

- Page names exactly as their titles, sentence case.
- Shorten very long titles to their first words; the full title is on the page.

## Accessibility

navigation landmark named Breadcrumb, an ordered list, aria-current="page" on the last item.

| Keys | Action |
|---|---|
| Tab | Moves through the links and the overflow button. The current page is not focusable. |
| Enter | Follows a link or opens the overflow menu (then Dropdown Menu keys). |

- Separators are aria-hidden; the list conveys order and count.
- Truncated labels keep their full text in the accessibility tree.
- The overflow button is named with the number of hidden pages.

## Examples

### Parts

nav, list, links and the current page.

```ts
import { Component } from '@angular/core';
import { HlmBreadcrumbImports } from '@ds/helm/breadcrumb';

// The parts: a nav landmark, an ordered list, links for ancestors, and the current page as plain
// text with aria-current="page". Separators are hidden from screen readers.
@Component({
  selector: 'breadcrumb-basic-example',
  imports: [HlmBreadcrumbImports],
  template: `
    <nav hlmBreadcrumb>
      <ol hlmBreadcrumbList>
        <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#breadcrumb">Support</a></li>
        <li hlmBreadcrumbSeparator></li>
        <li hlmBreadcrumbItem><a hlmBreadcrumbLink href="#breadcrumb">Views</a></li>
        <li hlmBreadcrumbSeparator></li>
        <li hlmBreadcrumbItem><span hlmBreadcrumbPage>Urgent – unassigned</span></li>
      </ol>
    </nav>
  `,
})
export class BreadcrumbBasicExample {}
```

### Collapsed trail

Six levels shown as four; the middle opens from a menu.

```ts
import { Component } from '@angular/core';
import { HlmBreadcrumbImports, type BreadcrumbItem } from '@ds/helm/breadcrumb';

// Deep trails collapse the middle into a menu: the first item, "…", then the last ones. The menu is a
// Dropdown Menu, so it has the same keyboard support. Long labels truncate with an ellipsis.
@Component({
  selector: 'breadcrumb-collapsed-example',
  imports: [HlmBreadcrumbImports],
  template: `<hlm-breadcrumb-trail [items]="items" [maxVisible]="4" />`,
})
export class BreadcrumbCollapsedExample {
  protected readonly items: BreadcrumbItem[] = [
    { label: 'Admin center', href: '#breadcrumb' },
    { label: 'Objects and rules', href: '#breadcrumb' },
    { label: 'Business rules', href: '#breadcrumb' },
    { label: 'Triggers', href: '#breadcrumb' },
    { label: 'Notify requester and CCs of comment update', href: '#breadcrumb' },
    { label: 'Edit trigger' },
  ];
}
```

## Tokens used

Collected from `src/helm/breadcrumb/breadcrumb.css` by the token lint (13 tokens, all semantic or from categories without a semantic layer):

`color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `color.foreground.primary.default-hover` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.sm` · `radius.sm` · `space.inline.xs` · `space.inset.xs` · `text.body.md`

## Notes for AI agents

- Use <hlm-breadcrumb-trail [items]="…" /> for data-driven trails; the parts for hand-written ones.
- Last item is the current page: no href, rendered with aria-current.
- One trail per page, at the top of the content, above the page title.
- In an SPA, handle (navigate) and call event.preventDefault().
