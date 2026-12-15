# Filter bar

GENERATED from `metadata/filter-bar.json` and `preview/examples/filter-bar/` by `scripts/build.mjs`. Edit those, not this file.

**Category:** Forms · **Status:** beta · **Version:** 0.1.0

The toolbar above a list or table: a search field, filter buttons that open checkbox menus, a live result summary with Clear filters, and a selection bar for bulk actions.

```ts
import { HlmFilterBarImports } from '@ds/helm/filter-bar';   // imports: [HlmFilterBarImports]
```

## Anatomy

| Part | What it is | Key tokens |
|---|---|---|
| Search | Small input with a leading icon and a clear button, up to 320px. | `size.search.width`, `size.control.sm`, `icon-size.md` |
| Filter trigger | Dashed button, solid with a count chip once a value is chosen. | `color.border.primary.emphasis`, `color.background.primary.emphasis`, `size.badge.sm` |
| Summary | Live result count. | `text.body.sm`, `color.foreground.neutral.subtle` |
| Selection bar | Tinted bar shown while rows are selected. | `color.background.primary.subtle`, `color.border.primary.subtle`, `radius.md` |

## Architecture

Angular 22 (standalone). Two layers, the same split as Spartan UI:

- **Brain (headless):** `src/brain/filter-bar/ (BrnFilterSearch: query model, Escape clears, "/" focuses)`. Keyboard, focus, ARIA and state. No styles.
- **Helm (styled):** `src/helm/filter-bar/` + `src/helm/filter-bar/filter-bar.css`. Class names and semantic tokens only.

Selector: `hlm-filter-bar and parts`

## API (inputs and outputs)

### hlm-filter-bar

role="search". Name it with aria-label. Wraps on narrow screens. Renders `hlm-filter-bar`.

_No props beyond standard HTML attributes._

### hlm-filter-search

Search field. Renders `hlm-filter-search`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `query / (queryChange)` | `string` | '' | Two-way: [(query)]. |
| `label` | `string` | required | Accessible name. |
| `placeholder` | `string` | 'Search' | Example of what to type. |
| `clearLabel` | `string` | 'Clear search' | Name of the clear button. |
| `shortcut` | `string` | '/' | Page key that focuses the field. '' turns it off. |

### button[hlmFilterTrigger]

On a <button hlmBtn> with [hlmDropdownMenuTrigger]. Project a caret icon after the label. Renders `button`.

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number` | 0 | Values chosen. Shown as a chip and read as part of the name: "Role 2". |

### hlm-filter-bar-end

End slot: summary and Clear filters. Renders `hlm-filter-bar-end`.

_No props beyond standard HTML attributes._

### [hlmFilterBarSummary]

role="status" result count. Renders `span`.

_No props beyond standard HTML attributes._

### hlm-filter-bar-selection

Shown in place of the bar while rows are selected. Name it with aria-label. Renders `hlm-filter-bar-selection`.

_No props beyond standard HTML attributes._

## Variants

| Variant | When to use | Tokens |
|---|---|---|
| `filter` | Default: search, filters and summary. | gap: space.inline.sm |
| `selection` | While rows are selected: count, bulk actions, Clear selection. | background: color.background.primary.subtle |

## States

| State | Behaviour and tokens |
|---|---|
| filter active | Trigger border solid primary, count chip in primary emphasis. |
| query | Clear button appears in the search field. |
| mobile | Search takes the full row; the end slot moves to its own row. |

## Usage guidelines

**When to use**

- Above any list or table that people search or narrow down.

**When not to use**

- A global site search: use a search page.
- Fewer than ten items: show them all.

**Do**

- Filter as people type; no Apply button.
- Use checkbox items so several values can be chosen.
- Always offer Clear filters when anything is applied.
- Reset pagination to page 1 when filters change.

**Don't**

- Don't hide the summary; it is how screen reader users learn the result changed.
- Don't put bulk actions in the filter bar; swap to the selection bar.

## Content guidelines

- Search label: Search people. Placeholder: what can be searched (name, email or title).
- Summary: 12 of 42 people.
- Filter labels are the field name: Role, Status, Team.

## Accessibility

search landmark; the summary is a status live region.

| Keys | Action |
|---|---|
| / | Focuses the search from anywhere outside a text field. |
| Escape | In the search: clears the query. |
| Enter / Space | On a filter: opens its menu (then Dropdown Menu keys). |

- The count chip is CSS generated text, so it is part of the button name.
- The clear button has its own name and returns focus to the field.

## Examples

### Search and filters

Search, a checkbox filter and a live summary.

```ts
import { Component, computed, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmDropdownMenuImports } from '@ds/helm/dropdown-menu';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';
import { HlmIcon, phCaretDownBold } from '@ds/helm/icon';

const PEOPLE = [
  { name: 'Asha Rao', role: 'Admin' }, { name: 'Ravi Menon', role: 'Member' }, { name: 'Mei Tan', role: 'Viewer' },
  { name: 'Sara Lindqvist', role: 'Member' }, { name: 'Daniel Okafor', role: 'Manager' },
];
const ROLES = ['Admin', 'Manager', 'Member', 'Viewer'];

// Search, one filter (a Dropdown Menu of checkbox items) and a live result summary with Clear filters.
// Escape clears the search; "/" focuses it from anywhere on the page.
@Component({
  selector: 'filter-bar-basic-example',
  imports: [HlmFilterBarImports, HlmButtonImports, HlmDropdownMenuImports, HlmIcon],
  styles: `:host { display: grid; gap: var(--space-stack-md); width: 100%; } ul { margin: 0; padding-inline-start: var(--space-inset-lg); }`,
  template: `
    <hlm-filter-bar aria-label="Filter people">
      <hlm-filter-search label="Search people" placeholder="Search by name" [(query)]="query" />
      <button hlmBtn variant="secondary" size="sm" hlmFilterTrigger [count]="roles().size" [hlmDropdownMenuTrigger]="menu">
        Role <hlm-icon [icon]="caret" />
      </button>
      <ng-template #menu>
        <hlm-dropdown-menu>
          <hlm-dropdown-menu-group>
            <hlm-dropdown-menu-label inset>Role</hlm-dropdown-menu-label>
            @for (r of allRoles; track r) {
              <button hlmDropdownMenuCheckbox [checked]="roles().has(r)" (triggered)="toggle(r)"><hlm-dropdown-menu-checkbox-indicator /> {{ r }}</button>
            }
          </hlm-dropdown-menu-group>
        </hlm-dropdown-menu>
      </ng-template>
      <hlm-filter-bar-end>
        <span hlmFilterBarSummary>{{ rows().length }} of {{ people.length }} people</span>
        @if (query() || roles().size) { <button hlmBtn variant="ghost" size="sm" (click)="clear()">Clear filters</button> }
      </hlm-filter-bar-end>
    </hlm-filter-bar>
    <ul>@for (p of rows(); track p.name) { <li>{{ p.name }}, {{ p.role }}</li> } @empty { <li>No one matches.</li> }</ul>
  `,
})
export class FilterBarBasicExample {
  protected readonly caret = phCaretDownBold;
  protected readonly people = PEOPLE;
  protected readonly allRoles = ROLES;
  protected readonly query = signal('');
  protected readonly roles = signal(new Set<string>());
  protected readonly rows = computed(() => PEOPLE.filter((p) =>
    p.name.toLowerCase().includes(this.query().toLowerCase()) && (!this.roles().size || this.roles().has(p.role))));
  protected toggle(r: string) { this.roles.update((s) => { const n = new Set(s); n.has(r) ? n.delete(r) : n.add(r); return n; }); }
  protected clear() { this.query.set(''); this.roles.set(new Set()); }
}
```

### Selection bar

Bulk actions while rows are selected.

```ts
import { Component, signal } from '@angular/core';
import { HlmButtonImports } from '@ds/helm/button';
import { HlmFilterBarImports } from '@ds/helm/filter-bar';

// While rows are selected, show the selection bar in place of the filter bar: how many, the bulk actions,
// and Clear selection. The count is a live region, so changes are announced.
@Component({
  selector: 'filter-bar-selection-example',
  imports: [HlmFilterBarImports, HlmButtonImports],
  styles: `:host { display: block; width: 100%; }`,
  template: `
    @if (count()) {
      <hlm-filter-bar-selection aria-label="Bulk actions">
        <span role="status">{{ count() }} selected</span>
        <button hlmBtn variant="secondary" size="sm">Change role</button>
        <button hlmBtn variant="secondary" size="sm">Deactivate</button>
        <hlm-filter-bar-end><button hlmBtn variant="ghost" size="sm" (click)="count.set(0)">Clear selection</button></hlm-filter-bar-end>
      </hlm-filter-bar-selection>
    } @else {
      <button hlmBtn variant="secondary" (click)="count.set(3)">Select 3 rows</button>
    }
  `,
})
export class FilterBarSelectionExample {
  protected readonly count = signal(3);
}
```

## Tokens used

Collected from `src/helm/filter-bar/filter-bar.css` by the token lint (23 tokens, all semantic or from categories without a semantic layer):

`border-width.sm` · `color.background.primary.emphasis` · `color.background.primary.subtle` · `color.border.primary.emphasis` · `color.border.primary.subtle` · `color.foreground.neutral.default` · `color.foreground.neutral.on-emphasis` · `color.foreground.neutral.subtle` · `icon-size.md` · `radius.full` · `radius.md` · `size.badge.sm` · `size.control.md` · `size.control.sm` · `size.search.width` · `space.inline.sm` · `space.inset.md` · `space.inset.sm` · `space.inset.xs` · `space.stack.sm` · `text.body.sm` · `text.caption.md` · `text.label.sm`

## Notes for AI agents

- <hlm-filter-bar aria-label="Filter people"><hlm-filter-search label="Search people" [(query)]="q" />…</hlm-filter-bar>.
- Filter: <button hlmBtn variant="secondary" size="sm" hlmFilterTrigger [count]="roles().size" [hlmDropdownMenuTrigger]="menu">Role <hlm-icon [icon]="phCaretDownBold" /></button> with hlmDropdownMenuCheckbox items.
- @if (selected().size) { <hlm-filter-bar-selection aria-label="Bulk actions">…</hlm-filter-bar-selection> } @else { <hlm-filter-bar>… }.
