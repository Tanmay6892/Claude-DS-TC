# Table

GENERATED from `metadata/table.json` and `preview/examples/table/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Data display · **Status:** beta · **Version:** 0.1.0

Rows and columns of data on real table markup. Sortable headers with aria-sort, row selection with checkboxes, an empty state, three densities, sticky header and a keyboard-scrollable container for overflow.

```ts
import { HlmTableImports, sortRows } from '@ds/helm/table';   // imports: [HlmTableImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Container | Bordered, scrolls on overflow, focusable named region. | `color.border.neutral.subtle`, `radius.md`, `focus.ring.*` |
| Header row | th cells on a subtle tint, label text; sticky option. | `color.background.surface.subtle`, `text.label.sm`, `color.foreground.neutral.subtle`, `z-index.raised` |
| Sort button | Inside sortable headers; arrow shows the direction. | `icon-size.sm`, `color.foreground.primary.default` |
| Row | Height from size.table.row.*, hairline divider, hover and selected fills. | `size.table.row.*`, `color.background.neutral.ghost-hover`, `color.background.primary.subtle` |
| Empty cell | Spans all columns with a message and an action. | `color.foreground.neutral.subtle` |

## Architecture

Angular 22 (standalone, signals). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/table/brn-table.ts`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/table/` + `src/helm/table/table.css`. Class names and semantic tokens only.

Selector: `table[hlmTable] and parts, [hlmTableContainer]`

## API (inputs and outputs)

### [hlmTableContainer]

Wrap every table. Scrolls in both directions. Renders `div[role=region][tabindex=0]`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `aria-label` | `string` | null | Name of the region. Needed whenever the table can scroll. |

### table[hlmTable]

The table. Renders `table (hosts BrnTableSort)`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `size` | `'sm' \| 'md' \| 'lg'` | 'md' | Row height 32, 40 or 64px (Garden). |
| `stickyHeader` | `boolean` | false | Header stays visible while the container scrolls. |
| `hoverable` | `boolean` | true | Row hover fill. |
| `sort / (sortChange)` | `TableSort \| null, two-way [(sort)]` | null | { key, direction } of the sorted column. You sort the rows (sortRows) or ask the server. |

### th[hlmTh]

Header cell. Renders `th`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `sortKey` | `string` | null | Makes it sortable: a button inside, aria-sort when sorted. Cycles ascending, descending, off. |
| `align` | `'start' \| 'center' \| 'end'` | 'start' | end for numbers and dates. |
| `shrink` | `boolean` | false | Width to content (checkbox and action columns). |
| `scope` | `'col' \| 'row' \| …` | 'col' | Use row on row headers. |

### td[hlmTd]

Data cell. Renders `td`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `align` | `'start' \| 'center' \| 'end'` | 'start' | Match the header. |
| `shrink` | `boolean` | false | Width to content. |

### tr[hlmTr]

Row. Renders `tr`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `selected` | `boolean` | false | Selected fill. The row checkbox carries the state for assistive tech. |

### caption[hlmCaption], thead[hlmThead], tbody[hlmTbody], tfoot[hlmTfoot], td[hlmTableEmpty]

Caption names the table (can be visually hidden). hlmTableEmpty is a colspan cell for empty states. Renders `native elements`.

_No props beyond standard HTML attributes._

### sortRows(rows, sort, accessor?)

Returns a sorted copy. Strings use a numeric-aware collator; numbers and dates compare by value; empty values go last. Renders `function`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `default` | One look; density changes, not style. | header: color.background.surface.subtle; divider: color.border.neutral.subtle; selected: color.background.primary.subtle |

## Sizes

| Size | Height | Text | Icon | Use |
|---|---|---|---|---|
| `sm` | size.table.row.sm (32px) | text.body.sm | icon-size.sm | Dense, scan-heavy data. |
| `md` | size.table.row.md (40px) | text.body.md | icon-size.sm | Default. |
| `lg` | size.table.row.lg (64px) | text.body.md | icon-size.sm | Rows with avatars or two lines. |

## States

| State | Behaviour and tokens |
|---|---|
| row hover | Neutral ghost fill (turn off with hoverable=false for read-only tables). |
| row selected | Primary subtle fill; neutral text passes AA on it. |
| sorted column | aria-sort ascending/descending on the th, primary arrow. |
| sort hover / focus | Ghost fill on the sort button; focus ring. |
| empty | One spanning cell with the reason and an action. |
| sticky / overflow | Header pinned while the container scrolls; container focusable to scroll by keyboard. |

## Usage guidelines

**When to use**

- Comparing many items across the same attributes.
- Scanning, sorting and acting on records in bulk.

**When not to use**

- A few items with different shapes: use cards or a list.
- Layout: never use tables to position things.
- Spreadsheet-style editing with cell navigation: that is a grid (role=grid), not this component.

**Do**

- Give every table a caption (visually hidden if a heading already names it).
- Align numbers and dates to the end, text to the start, and match the header.
- Sort meaningful values (priority by severity, dates as dates), and set a sensible default sort.
- Show an empty state that says why and offers a way out.
- Put bulk actions above the table and announce the selection count.

**Don't**

- Make whole rows clickable without a real link or button in the row.
- Truncate the only identifying column.
- Use zebra stripes and dividers together.
- Hide columns on small screens without a way to see them; let the container scroll.

## Content guidelines

- Headers: short nouns, sentence case, units in the header (Size, MB).
- Empty states: No tickets from "Asha". Clear filter.
- Dates: relative for recent (2 h ago) or one consistent absolute format.

## Accessibility

Native table semantics (table, caption, th scope, td). Not an ARIA grid: Tab moves between interactive elements in cells.

| Keys | Action |
|---|---|
| Tab | Moves to the scroll container (when it is focusable), then sort buttons, checkboxes and links in order. |
| Arrow keys (container focused) | Scroll the table. |
| Enter / Space on a sort button | Cycles the column: ascending, descending, unsorted. |
| Space on a checkbox | Selects the row; the header checkbox selects all (indeterminate when partial). |

- aria-sort is set only on the sorted column, as in the APG sortable table example.
- Row checkboxes are named with the row ("Select ticket 4521, Export button…").
- The selection count is announced from a role=status element.
- The scroll container is a named region with tabindex=0 (WCAG 2.1.1 for scrollable content).
- Sticky headers keep column names visible; captions keep the table named for screen readers.

## Examples

### Basic

Caption, aligned numbers and status badges.

```ts
import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmTableImports } from '@ds/helm/table';
import { STATUS_BADGE, TICKETS } from './data';

// Native table markup: caption, th with scope, numbers aligned to the end. The container scrolls
// sideways on narrow screens and is a named region so keyboard users can scroll it.
@Component({
  selector: 'table-basic-example',
  imports: [HlmTableImports, HlmBadgeImports, DatePipe],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    <div hlmTableContainer aria-label="Recent tickets">
      <table hlmTable>
        <caption hlmCaption>Recent tickets</caption>
        <thead hlmThead>
          <tr hlmTr><th hlmTh shrink>ID</th><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Status</th><th hlmTh align="end">Replies</th><th hlmTh align="end">Updated</th></tr>
        </thead>
        <tbody hlmTbody>
          @for (t of tickets.slice(0, 5); track t.id) {
            <tr hlmTr>
              <td hlmTd shrink>#{{ t.id }}</td>
              <td hlmTd>{{ t.subject }}</td>
              <td hlmTd>{{ t.requester }}</td>
              <td hlmTd><span hlmBadge size="sm" [variant]="badge[t.status]">{{ t.status }}</span></td>
              <td hlmTd align="end">{{ t.replies }}</td>
              <td hlmTd align="end">{{ t.updated | date: 'd MMM, HH:mm' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableBasicExample {
  protected readonly tickets = TICKETS;
  protected readonly badge = STATUS_BADGE;
}
```

### Sorting and selection

Sortable columns with aria-sort, row selection with select-all and bulk actions.

```ts
import { Component, computed, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { HlmBadgeImports } from '@ds/helm/badge';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmCheckboxImports } from '@ds/helm/checkbox';
import { HlmTableImports, sortRows, type TableSort } from '@ds/helm/table';
import { STATUS_BADGE, TICKETS, type Ticket } from './data';

// Sortable headers are buttons; the sorted column gets aria-sort. Selection uses real checkboxes
// (the header one is indeterminate for a partial selection) and a bulk-action bar that says how many
// are selected in a live region.
@Component({
  selector: 'table-sortable-example',
  imports: [HlmTableImports, HlmBadgeImports, HlmButtonImports, HlmCheckboxImports, DatePipe],
  styles: `:host { display: grid; gap: var(--space-stack-sm); width: 100%; }
    .bulk-bar { display: flex; align-items: center; gap: var(--space-inline-sm); min-height: var(--size-control-sm); }`,
  template: `
    <div class="bulk-bar">
      <span class="text-label-sm" role="status">{{ selected().size ? selected().size + ' selected' : '' }}</span>
      @if (selected().size) {
        <button hlmBtn size="sm" variant="secondary" (click)="solve()">Mark solved</button>
        <button hlmBtn size="sm" variant="ghost" (click)="clear()">Clear selection</button>
      }
    </div>
    <div hlmTableContainer aria-label="Tickets">
      <table hlmTable [(sort)]="sort">
        <caption hlmCaption class="ds-visually-hidden">Tickets, sortable by column</caption>
        <thead hlmThead>
          <tr hlmTr>
            <th hlmTh shrink><input type="checkbox" hlmCheckbox aria-label="Select all tickets" [checked]="allSelected()" [indeterminate]="someSelected()" (change)="toggleAll()" /></th>
            <th hlmTh sortKey="subject">Subject</th>
            <th hlmTh sortKey="requester">Requester</th>
            <th hlmTh sortKey="priority">Priority</th>
            <th hlmTh>Status</th>
            <th hlmTh sortKey="updated" align="end">Updated</th>
          </tr>
        </thead>
        <tbody hlmTbody>
          @for (t of rows(); track t.id) {
            <tr hlmTr [selected]="selected().has(t.id)">
              <td hlmTd shrink><input type="checkbox" hlmCheckbox [attr.aria-label]="'Select ticket ' + t.id + ', ' + t.subject" [checked]="selected().has(t.id)" (change)="toggle(t.id)" /></td>
              <td hlmTd>{{ t.subject }}</td>
              <td hlmTd>{{ t.requester }}</td>
              <td hlmTd>{{ t.priority }}</td>
              <td hlmTd><span hlmBadge size="sm" [variant]="badge[t.status]">{{ t.status }}</span></td>
              <td hlmTd align="end">{{ t.updated | date: 'd MMM, HH:mm' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableSortableExample {
  protected readonly badge = STATUS_BADGE;
  protected readonly data = signal<Ticket[]>(TICKETS.map((t) => ({ ...t })));
  protected readonly sort = signal<TableSort | null>({ key: 'updated', direction: 'descending' });
  protected readonly selected = signal(new Set<number>());
  
  // Priority sorts by severity, not alphabetically.
  private readonly rank = { Low: 0, Normal: 1, High: 2, Urgent: 3 };
  protected readonly rows = computed(() => sortRows(this.data(), this.sort(), (r, k) => (k === 'priority' ? this.rank[r.priority] : r[k as keyof Ticket])));
  protected readonly allSelected = computed(() => this.selected().size === this.data().length);
  protected readonly someSelected = computed(() => this.selected().size > 0 && !this.allSelected());
  protected toggle(id: number) { this.selected.update((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; }); }
  protected toggleAll() { this.selected.set(this.allSelected() ? new Set() : new Set(this.data().map((t) => t.id))); }
  protected clear() { this.selected.set(new Set()); }
  protected solve() {
    const ids = this.selected();
    this.data.update((list) => list.map((t) => (ids.has(t.id) ? { ...t, status: 'Solved' as const } : t)));
    this.selected.set(new Set());
  }
}
```

### Empty state

A filter with no results.

```ts
import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmInputImports } from '@ds/helm/input';
import { HlmTableImports } from '@ds/helm/table';
import { TICKETS } from './data';

// Empty state inside the table: one cell spanning every column, saying why it's empty and what to do.
// Keep the header so people still see what the table would show.
@Component({
  selector: 'table-empty-example',
  imports: [HlmTableImports, HlmButtonImports, HlmInputImports],
  styles: `:host { display: grid; gap: var(--space-stack-sm); width: 100%; } input { max-width: 280px; } p { margin: 0 0 var(--space-stack-sm); }`,
  template: `
    <input hlmInput type="search" size="sm" aria-label="Filter by requester" placeholder="Filter by requester" [value]="q()" (input)="q.set($any($event.target).value)" />
    <div hlmTableContainer aria-label="Filtered tickets">
      <table hlmTable size="sm">
        <caption hlmCaption class="ds-visually-hidden">Tickets filtered by requester</caption>
        <thead hlmThead><tr hlmTr><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Status</th></tr></thead>
        <tbody hlmTbody>
          @for (t of rows(); track t.id) {
            <tr hlmTr><td hlmTd>{{ t.subject }}</td><td hlmTd>{{ t.requester }}</td><td hlmTd>{{ t.status }}</td></tr>
          } @empty {
            <tr hlmTr>
              <td hlmTableEmpty colspan="3">
                <p>No tickets from "{{ q() }}".</p>
                <button hlmBtn size="sm" variant="secondary" (click)="q.set('')">Clear filter</button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableEmptyExample {
  protected readonly q = signal('zzz');
  protected readonly rows = computed(() => TICKETS.filter((t) => t.requester.toLowerCase().includes(this.q().toLowerCase())).slice(0, 4));
}
```

### Sticky header and overflow

Compact rows in a fixed-height, scrollable container.

```ts
import { Component } from '@angular/core';
import { HlmTableImports } from '@ds/helm/table';
import { TICKETS } from './data';

// Sticky header in a fixed-height container, compact rows, and more columns than fit: the
// container scrolls both ways and the header stays on top. Focus the container to scroll with keys.
@Component({
  selector: 'table-sticky-example',
  imports: [HlmTableImports],
  styles: `:host { display: block; width: 100%; } [hlmTableContainer] { max-height: 240px; } table { min-width: 1200px; }`,
  template: `
    <div hlmTableContainer aria-label="All tickets (scrollable)">
      <table hlmTable size="sm" stickyHeader>
        <caption hlmCaption class="ds-visually-hidden">All tickets</caption>
        <thead hlmThead><tr hlmTr><th hlmTh shrink>ID</th><th hlmTh>Subject</th><th hlmTh>Requester</th><th hlmTh>Priority</th><th hlmTh>Status</th><th hlmTh align="end">Replies</th></tr></thead>
        <tbody hlmTbody>
          @for (t of rows; track $index) {
            <tr hlmTr><td hlmTd shrink>#{{ t.id }}</td><td hlmTd>{{ t.subject }}</td><td hlmTd>{{ t.requester }}</td><td hlmTd>{{ t.priority }}</td><td hlmTd>{{ t.status }}</td><td hlmTd align="end">{{ t.replies }}</td></tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class TableStickyExample {
  protected readonly rows = [...TICKETS, ...TICKETS.map((t) => ({ ...t, id: t.id + 100 })), ...TICKETS.map((t) => ({ ...t, id: t.id + 200 }))];
}
```

## Tokens used

Collected from `src/helm/table/table.css` by the token lint (29 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.neutral.ghost-hover` · `color.background.primary.subtle` · `color.background.surface.default` · `color.background.surface.subtle` · `color.border.neutral.subtle` · `color.border.primary.emphasis` · `color.foreground.neutral.default` · `color.foreground.neutral.subtle` · `color.foreground.primary.default` · `focus.ring.spacer-color` · `focus.ring.spacer-width` · `focus.ring.width` · `icon-size.sm` · `radius.md` · `radius.sm` · `size.table.row.lg` · `size.table.row.md` · `size.table.row.sm` · `space.inline.xs` · `space.inset.lg` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `text.body.md` · `text.body.sm` · `text.label.md` · `text.label.sm` · `z-index.raised`

## Notes for AI agents

- Wrap in <div hlmTableContainer aria-label="…">, then <table hlmTable> with <caption hlmCaption>.
- Sortable column: <th hlmTh sortKey="updated">; bind [(sort)] on the table and render sortRows(data, sort()).
- Numbers and dates: align="end" on th and td.
- Selection: a hlmCheckbox per row with a descriptive aria-label, [selected] on the tr, indeterminate header checkbox.
- Empty: @empty { <tr hlmTr><td hlmTableEmpty [attr.colspan]="n">…</td></tr> }.
- Never make the tr clickable; put a link in the first cell.
