# Pagination

GENERATED from `metadata/pagination.json` and `preview/examples/pagination/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Navigation · **Status:** beta · **Version:** 0.1.0

Moves through a long list one page at a time: previous and next, page numbers with ellipses, and optionally a range summary and a page-size select. A nav landmark with aria-current on the current page.

```ts
import { HlmPaginationImports } from '@ds/helm/pagination';   // imports: [HlmPaginationImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Nav | nav landmark with a list of buttons. | `space.inline.xs` |
| Previous / Next | Chevron and label; aria-disabled at the ends so focus isn't lost. | `color.foreground.neutral.default`, `color.foreground.neutral.disabled`, `icon-size.md` |
| Page button | 32 or 40px square; the current page is tinted. | `size.control.sm`, `size.control.md`, `color.background.neutral.ghost-hover`, `color.background.primary.subtle`, `color.foreground.primary.emphasis`, `color.border.primary.subtle` |
| Ellipsis | Marks skipped pages. Hidden from assistive tech. | `color.foreground.neutral.subtle` |
| Summary and page size | 21–40 of 312 (polite live region) and a Rows per page select. | `color.foreground.neutral.subtle`, `text.body.md` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/pagination/brn-pagination.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/pagination/` + `src/helm/pagination/pagination.css`. Class names and semantic tokens only.

Selector: `hlm-pagination`

## API (inputs and outputs)

### hlm-pagination

The whole control. Renders `nav + list of buttons (hosts BrnPagination)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `page / (pageChange)` | `number` | 1 | Current page, 1-based. Two-way: [(page)]. |
| `total` | `number` | — | Total items. With pageSize, gives the page count. |
| `pageSize / (pageSizeChange)` | `number` | 10 | Items per page. Two-way: [(pageSize)]. |
| `pageCount` | `number` | — | Number of pages. Overrides total / pageSize. |
| `siblings` | `number` | 1 | Pages shown on each side of the current one. |
| `boundaries` | `number` | 1 | Pages always shown at the start and end. |
| `variant` | `'pages' \| 'compact'` | 'pages' | pages: numbers with ellipses. compact: 'Page 3 of 12' between previous and next. |
| `size` | `'sm' \| 'md'` | 'md' | Button height: 32px or 40px. |
| `showLabels` | `boolean` | true | Previous/Next text next to the chevrons. Off: icon-only, same accessible names. |
| `showSummary` | `boolean` | false | Show '21–40 of 312' (needs total), announced politely on change. |
| `pageSizeOptions` | `number[]` | [] | Options for a Rows per page select. Empty hides it. |
| `aria-label` | `string` | 'Pagination' | Name of the nav landmark. Make it specific when there are several. |
| `previousLabel` | `string` | 'Previous' | Text and accessible name of the previous button. |
| `nextLabel` | `string` | 'Next' | Text and accessible name of the next button. |
| `pageLabel` | `string` | 'Page {n}' | Accessible name of a page button. |
| `pageSizeLabel` | `string` | 'Rows per page' | Label of the page-size select. |
| `positionLabel` | `string` | 'Page {page} of {count}' | Compact text. |
| `summaryLabel` | `string` | '{first}–{last} of {total}' | Summary text. |

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `pages` | Default. Tables and result lists where people jump to a page. | current: color.background.primary.subtle + color.foreground.primary.emphasis |
| `compact` | Narrow spaces: cards, side panels, phones. | text: color.foreground.neutral.default |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.control.sm (32px) | text.label.sm | icon-size.md | Under tables and in cards. |
| `md` | size.control.md (40px) | text.label.md | icon-size.md | Default: page-level lists. |

## States

| State | Behaviour and tokens |
|---|---|
| rest | Transparent buttons with neutral text. |
| hover | color.background.neutral.ghost-hover. |
| focus-visible | Focus ring (focus.ring.*), 1px spacer and 3px ring. |
| active | color.background.neutral.ghost-active while pressed. |
| current | aria-current="page": primary.subtle fill, primary.emphasis text, primary.subtle border. |
| disabled | Previous on page 1 and Next on the last page: aria-disabled, neutral.disabled text. Still focusable so focus isn't dropped. |

## Usage guidelines

**When to use**

- Lists and tables with more than one page of results.
- When people need to return to a known position (page 7).
- When the total is known and stable.

**When not to use**

- Feeds and activity streams: use load more or infinite scroll.
- Fewer than two pages: hide it.
- Steps of a process: use a stepper or progress.

**Do**

- Put it directly below the list it controls.
- Name the landmark after the list: Tickets pages.
- Keep the page in the URL for page-level lists, so back and share work.

**Don't**

- Move focus to the top of the list on every page change; the summary is announced instead.
- Show more than seven page slots.
- Hide previous/next at the ends; they are aria-disabled so the layout stays put.

## Content guidelines

- Previous and Next, not arrows alone, unless space is tight (then showLabels=false).
- Summary: 21–40 of 312, with thousands separators from the locale.
- Rows per page, not Page size.

## Accessibility

nav landmark named by aria-label, containing a list. The current page button has aria-current='page'. Page buttons are named 'Page 7'.

| Keys | Action |
|---|---|
| Tab / Shift+Tab | Move between previous, page buttons, next and the page-size select. |
| Enter / Space | Go to that page. |

- Previous/Next use aria-disabled at the ends, so pressing Next on the last page doesn't drop focus to the body.
- Ellipses are aria-hidden; the page numbers around them carry the meaning.
- The summary is a polite live region, so the new range is announced after a click while focus stays on the button.
- The current page's text on primary.subtle passes AA in both modes.

## Examples

### With summary and page size

312 items, 10 per page, summary and a Rows per page select.

```ts
import { Component, signal } from '@angular/core';
import { HlmPaginationImports } from '@ds/helm/pagination';

// Total and page size give the page count. The summary is announced politely when the page changes,
// because focus stays on the button you pressed. Changing the page size keeps the first row in view.
@Component({
  selector: 'pagination-basic-example',
  imports: [HlmPaginationImports],
  template: `
    <hlm-pagination aria-label="Tickets pages" [(page)]="page" [(pageSize)]="pageSize" [total]="312" showSummary [pageSizeOptions]="[10, 25, 50]" />
    <p class="text-caption-md" style="margin: var(--space-stack-sm) 0 0">Page {{ page() }}, {{ pageSize() }} per page</p>
  `,
})
export class PaginationBasicExample {
  protected readonly page = signal(7);
  protected readonly pageSize = signal(10);
}
```

### Compact and small

Page 3 of 12 for narrow spaces, icon-only steps, and the small size.

```ts
import { Component, signal } from '@angular/core';
import { HlmPaginationImports } from '@ds/helm/pagination';

// For narrow spaces (cards, side panels, phones): compact shows "Page 3 of 12" between previous and next,
// and showLabels=false makes those icon-only with the same accessible names. size="sm" fits tables.
@Component({
  selector: 'pagination-compact-example',
  imports: [HlmPaginationImports],
  styles: `.col { display: grid; gap: var(--space-stack-md); justify-items: start; }`,
  template: `
    <div class="col">
      <hlm-pagination aria-label="Comments pages" variant="compact" [(page)]="page" [pageCount]="12" />
      <hlm-pagination aria-label="Attachments pages" variant="compact" size="sm" [showLabels]="false" [(page)]="page" [pageCount]="12" />
      <hlm-pagination aria-label="Macros pages" size="sm" [(page)]="page" [pageCount]="12" [showLabels]="false" />
    </div>
  `,
})
export class PaginationCompactExample {
  protected readonly page = signal(3);
}
```

## Tokens used

Collected from `src/helm/pagination/pagination.css` by the token lint (27 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.neutral.ghost-active` · `color.background.neutral.ghost-hover` · `color.background.primary.subtle` · `color.border.primary.emphasis` · `color.border.primary.subtle` · `color.foreground.neutral.default` · `color.foreground.neutral.disabled` · `color.foreground.neutral.subtle` · `color.foreground.primary.emphasis` · `focus.ring.offset` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.md` · `motion.duration.100` · `motion.easing.standard` · `radius.md` · `size.control.md` · `size.control.sm` · `space.inline.lg` · `space.inline.sm` · `space.inline.xs` · `space.inset.sm` · `text.body.md` · `text.label.md` · `text.label.sm`

## Notes for AI agents

- <hlm-pagination aria-label="Tickets pages" [(page)]="page" [total]="total" [(pageSize)]="size" />.
- Load data in (pageChange); for routed lists, update the query string there.
- showSummary needs total.
- variant="compact" below about 480px wide.
- Hide the component when pageCount is 1 or less.
