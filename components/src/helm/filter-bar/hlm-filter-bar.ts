// Helm Filter bar: the toolbar above a list or table. A search field, filter triggers (each opens a
// Dropdown Menu of checkbox items), a result summary with Clear filters, and a selection mode for bulk
// actions. The search behaviour (Escape clears, "/" focuses) is in @ds/brain/filter-bar.
//   <hlm-filter-bar aria-label="Filter users">
//     <hlm-filter-search label="Search users" placeholder="Search by name or email" [(query)]="query" />
//     <button hlmBtn variant="secondary" size="sm" hlmFilterTrigger [count]="roles().size" [hlmDropdownMenuTrigger]="roleMenu">
//       Role <hlm-icon [icon]="phCaretDownBold" />
//     </button>
//     <hlm-filter-bar-end>
//       <span hlmFilterBarSummary>12 users</span>
//       <button hlmBtn variant="ghost" size="sm" (click)="clear()">Clear filters</button>
//     </hlm-filter-bar-end>
//   </hlm-filter-bar>
//   @if (selected().size) { <hlm-filter-bar-selection>…</hlm-filter-bar-selection> }  (in place of the bar)
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, input, model, numberAttribute, viewChild } from '@angular/core';
import { BrnFilterSearch } from '@ds/brain/filter-bar';
import { HlmButton } from '@ds/helm/button';
import { HlmIcon, phMagnifyingGlass, phXBold } from '@ds/helm/icon';
import { HlmInput } from '@ds/helm/input';

/** The bar. A search landmark named by aria-label. Wraps onto more lines on narrow screens. */
@Directive({ selector: 'hlm-filter-bar', host: { class: 'ds-filter-bar', role: 'search' } })
export class HlmFilterBar {}

/** Search field with a leading icon and a clear button. */
@Component({
  selector: 'hlm-filter-search',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BrnFilterSearch, HlmInput, HlmButton, HlmIcon],
  host: { class: 'ds-filter-search' },
  template: `
    <hlm-icon class="ds-filter-search__icon" [icon]="_search" />
    <input hlmInput size="sm" class="ds-filter-search__input" brnFilterSearch [(query)]="query" [shortcut]="shortcut()"
      [attr.aria-label]="label()" [placeholder]="placeholder()" />
    @if (query()) {
      <button hlmBtn variant="ghost" size="sm" iconOnly class="ds-filter-search__clear" [attr.aria-label]="clearLabel()" (click)="_brn().clear()">
        <hlm-icon [icon]="_x" />
      </button>
    }
  `,
})
export class HlmFilterSearch {
  protected readonly _search = phMagnifyingGlass;
  protected readonly _x = phXBold;
  /** The search text. Two-way: [(query)]. */
  readonly query = model('');
  /** Accessible name, required: Search users. */
  readonly label = input.required<string>();
  readonly placeholder = input('Search');
  readonly clearLabel = input('Clear search');
  /** Page shortcut that focuses the field. '' turns it off. */
  readonly shortcut = input('/');
  protected readonly _brn = viewChild.required(BrnFilterSearch);
  /** Clear and focus the field. */
  clear() { this._brn().clear(); }
}

/**
 * A filter button. Put it on <button hlmBtn> together with a Dropdown Menu trigger. Dashed while no value
 * is chosen; solid with a count chip (CSS generated text, so it is part of the accessible name: "Role 2")
 * once there is one. Project a caret icon after the label.
 */
@Directive({
  selector: 'button[hlmFilterTrigger]',
  host: { class: 'ds-filter-trigger', '[attr.data-active]': 'count() > 0 ? "" : null', '[attr.data-count]': 'count() > 0 ? count() : null' },
})
export class HlmFilterTrigger {
  /** Number of values chosen in this filter. 0 shows the inactive look. */
  readonly count = input(0, { transform: numberAttribute });
}

/** End of the bar: result summary and Clear filters. */
@Directive({ selector: 'hlm-filter-bar-end', host: { class: 'ds-filter-bar__end' } })
export class HlmFilterBarEnd {}

/** Polite live text with the result count, so changes to filters are announced. */
@Directive({ selector: '[hlmFilterBarSummary]', host: { class: 'ds-filter-bar__summary', role: 'status' } })
export class HlmFilterBarSummary {}

/** Shown in place of the bar while rows are selected: count, bulk actions, clear selection. */
@Directive({ selector: 'hlm-filter-bar-selection', host: { class: 'ds-filter-bar ds-filter-bar--selection', role: 'region' } })
export class HlmFilterBarSelection {}
