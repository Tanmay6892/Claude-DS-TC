// Helm Table: styles on semantic <table> markup (like Spartan's helm table), plus sortable headers.
//   <div hlmTableContainer aria-label="Tickets">            scrolls on small screens, keyboard-scrollable
//     <table hlmTable [(sort)]="sort" stickyHeader>
//       <caption hlmCaption>Open tickets</caption>
//       <thead hlmThead><tr hlmTr><th hlmTh sortKey="subject">Subject</th>…</tr></thead>
//       <tbody hlmTbody>@for (t of rows(); track t.id) { <tr hlmTr [selected]="…"><td hlmTd>…</td></tr> }</tbody>
//     </table>
//   </div>
import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { BrnTableSort } from '@ds/brain/table';
import { HlmIcon, phArrowDownBold, phArrowUpBold, phCaretUpDownBold } from '@ds/helm/icon';

export type TableSize = 'sm' | 'md' | 'lg';
export type CellAlign = 'start' | 'center' | 'end';

/** Scroll container. With overflow it is a named, focusable region so keyboard users can scroll it. */
@Directive({
  selector: '[hlmTableContainer]',
  host: { class: 'ds-table-container', role: 'region', tabindex: '0', '[attr.aria-label]': 'ariaLabel()' },
})
export class HlmTableContainer {
  /** Name of the region, usually the table's title. Required when the table can scroll. */
  readonly ariaLabel = input<string | null>(null, { alias: 'aria-label' });
}

@Directive({
  selector: 'table[hlmTable]',
  exportAs: 'hlmTable',
  hostDirectives: [{ directive: BrnTableSort, inputs: ['sort'], outputs: ['sortChange'] }],
  host: { '[class]': '_classes()' },
})
export class HlmTable {
  /** Row height: 32, 40 or 64px (size.table.row.*). */
  readonly size = input<TableSize>('md');
  /** Keep the header visible while the container scrolls. */
  readonly stickyHeader = input(false, { transform: booleanAttribute });
  /** Highlight rows on hover (for tables where rows are acted on). */
  readonly hoverable = input(true, { transform: booleanAttribute });
  protected readonly _classes = computed(() => ['ds-table', `ds-table--${this.size()}`, this.stickyHeader() && 'ds-table--sticky', this.hoverable() && 'ds-table--hoverable'].filter(Boolean).join(' '));
}

/** Caption names the table. Add class="ds-visually-hidden" when a visible heading already does. */
@Directive({ selector: 'caption[hlmCaption]', host: { class: 'ds-table__caption' } })
export class HlmCaption {}
@Directive({ selector: 'thead[hlmThead]', host: { class: 'ds-table__head' } })
export class HlmThead {}
@Directive({ selector: 'tbody[hlmTbody]', host: { class: 'ds-table__body' } })
export class HlmTbody {}
@Directive({ selector: 'tfoot[hlmTfoot]', host: { class: 'ds-table__foot' } })
export class HlmTfoot {}

@Directive({ selector: 'tr[hlmTr]', host: { class: 'ds-table__row', '[attr.data-selected]': 'selected() ? "" : null' } })
export class HlmTr {
  /** Selected look. Pair it with a checkbox in the row; the checkbox carries the state for assistive tech. */
  readonly selected = input(false, { transform: booleanAttribute });
}

/** Header cell. With sortKey it becomes a sortable column: a button inside, aria-sort on the cell. */
@Component({
  selector: 'th[hlmTh]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HlmIcon, NgTemplateOutlet],
  host: {
    class: 'ds-table__th',
    '[attr.scope]': 'scope()',
    '[attr.aria-sort]': '_ariaSort()',
    '[attr.data-align]': 'align()',
    '[attr.data-shrink]': 'shrink() ? "" : null',
  },
  template: `
    <ng-template #label><ng-content /></ng-template>
    @if (sortKey() && _sort) {
      <button type="button" class="ds-table__sort" (click)="_sort.toggle(sortKey()!)">
        <span><ng-container [ngTemplateOutlet]="label" /></span>
        <hlm-icon class="ds-table__sort-icon" [attr.data-active]="_dir() ? '' : null" [icon]="_dir() === 'ascending' ? _up : _dir() === 'descending' ? _down : _both" />
      </button>
    } @else {
      <ng-container [ngTemplateOutlet]="label" />
    }
  `,
})
export class HlmTh {
  protected readonly _up = phArrowUpBold;
  protected readonly _down = phArrowDownBold;
  protected readonly _both = phCaretUpDownBold;
  /** Makes the column sortable by this key. */
  readonly sortKey = input<string | null>(null);
  readonly align = input<CellAlign>('start');
  /** Shrink to content (checkbox and action columns). */
  readonly shrink = input(false, { transform: booleanAttribute });
  readonly scope = input<'col' | 'row' | 'colgroup' | 'rowgroup'>('col');
  protected readonly _sort = inject(BrnTableSort, { optional: true });
  protected readonly _dir = computed(() => { const k = this.sortKey(); return k && this._sort ? this._sort.directionFor(k) : null; });
  // aria-sort only on the sorted column ("none" on every sortable column is noisy in screen readers).
  protected readonly _ariaSort = computed(() => this._dir());
}

@Directive({
  selector: 'td[hlmTd]',
  host: { class: 'ds-table__td', '[attr.data-align]': 'align()', '[attr.data-shrink]': 'shrink() ? "" : null' },
})
export class HlmTd {
  /** end for numbers, so digits line up. */
  readonly align = input<CellAlign>('start');
  readonly shrink = input(false, { transform: booleanAttribute });
}

/** Empty state: one cell spanning the table, with a message and an optional action. */
@Directive({ selector: 'td[hlmTableEmpty]', host: { class: 'ds-table__empty' } })
export class HlmTableEmpty {}
