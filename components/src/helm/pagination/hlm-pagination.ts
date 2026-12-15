// Helm Pagination: a <nav> landmark with previous/next, page numbers with ellipses, an optional
// "21–40 of 312" summary and an optional page-size select.
//   <hlm-pagination [(page)]="page" [total]="312" [(pageSize)]="size" [pageSizeOptions]="[20, 50, 100]" />
//   <hlm-pagination [(page)]="page" [pageCount]="12" variant="compact" />
// State and the page list come from @ds/brain/pagination. Pages are buttons: listen to (pageChange) and
// load the data, or update the router there for URL-driven pages.
import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrnPagination } from '@ds/brain/pagination';
import { HlmIcon, phCaretLeftBold, phCaretRightBold } from '@ds/helm/icon';
import { HlmSelectImports } from '@ds/helm/select';


@Component({
  selector: 'hlm-pagination',
  exportAs: 'hlmPagination',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, HlmIcon, HlmSelectImports],
  hostDirectives: [{
    directive: BrnPagination,
    inputs: ['page', 'pageSize', 'total', 'pageCount', 'siblings', 'boundaries'],
    outputs: ['pageChange', 'pageSizeChange'],
  }],
  host: { '[class]': '"ds-pagination ds-pagination--" + size()' },
  template: `
    <nav class="ds-pagination__nav" [attr.aria-label]="ariaLabel()">
      <ul class="ds-pagination__list">
        <li>
          <button type="button" class="ds-pagination__button ds-pagination__step" [attr.aria-disabled]="_p.hasPrevious() ? null : 'true'"
            [attr.aria-label]="showLabels() ? null : previousLabel()" (click)="_p.previous()">
            <hlm-icon class="ds-pagination__chevron" [icon]="_prev" />
            @if (showLabels()) { <span>{{ previousLabel() }}</span> }
          </button>
        </li>
        @if (variant() === 'compact') {
          <li class="ds-pagination__position">{{ _position() }}</li>
        } @else {
          @for (item of _p.items(); track item) {
            <li>
              @if (item === 'ellipsis-start' || item === 'ellipsis-end') {
                <span class="ds-pagination__ellipsis" aria-hidden="true">…</span>
              } @else {
                <button type="button" class="ds-pagination__button ds-pagination__page"
                  [attr.aria-current]="item === _p.current() ? 'page' : null" [attr.aria-label]="pageLabel().replace('{n}', '' + item)"
                  (click)="_p.goTo(item)">{{ item }}</button>
              }
            </li>
          }
        }
        <li>
          <button type="button" class="ds-pagination__button ds-pagination__step" [attr.aria-disabled]="_p.hasNext() ? null : 'true'"
            [attr.aria-label]="showLabels() ? null : nextLabel()" (click)="_p.next()">
            @if (showLabels()) { <span>{{ nextLabel() }}</span> }
            <hlm-icon class="ds-pagination__chevron" [icon]="_next" />
          </button>
        </li>
      </ul>
    </nav>
    @if (_summary(); as s) {
      <p class="ds-pagination__summary" aria-live="polite" aria-atomic="true">{{ s }}</p>
    }
    @if (pageSizeOptions().length) {
      <div class="ds-pagination__size">
        <span class="ds-pagination__size-label" aria-hidden="true">{{ pageSizeLabel() }}</span>
        <hlm-select size="sm" [aria-label]="pageSizeLabel()" [ngModel]="_p.pageSize()" (ngModelChange)="_p.setPageSize($event)">
          @for (o of pageSizeOptions(); track o) { <hlm-option [value]="o">{{ o }}</hlm-option> }
        </hlm-select>
      </div>
    }
  `,
})
export class HlmPagination {
  protected readonly _prev = phCaretLeftBold;
  protected readonly _next = phCaretRightBold;
  /** pages: numbers with ellipses (default). compact: "Page 3 of 12" between previous and next, for narrow spaces. */
  readonly variant = input<'pages' | 'compact'>('pages');
  /** Button height: sm 32px (tables, cards), md 40px. */
  readonly size = input<'sm' | 'md'>('md');
  /** Show "Previous" and "Next" next to the chevrons. Off: icon-only with the same accessible names. */
  readonly showLabels = input(true, { transform: booleanAttribute });
  /** Show "21–40 of 312" (needs total). Announced politely when the page changes. */
  readonly showSummary = input(false, { transform: booleanAttribute });
  /** Page sizes for the "Rows per page" select. Empty hides it. */
  readonly pageSizeOptions = input<number[]>([]);
  /** Name of the nav landmark. Make it specific when there are several on a page: "Tickets pages". */
  readonly ariaLabel = input('Pagination', { alias: 'aria-label' });
  readonly previousLabel = input('Previous');
  readonly nextLabel = input('Next');
  /** Accessible name of a page button. {n} is replaced by the number. */
  readonly pageLabel = input('Page {n}');
  readonly pageSizeLabel = input('Rows per page');
  /** Compact text. {page} and {count} are replaced. */
  readonly positionLabel = input('Page {page} of {count}');
  /** Summary text. {first}, {last} and {total} are replaced. */
  readonly summaryLabel = input('{first}–{last} of {total}');

  protected readonly _p = inject(BrnPagination);
  protected readonly _position = computed(() => this.positionLabel().replace('{page}', `${this._p.current()}`).replace('{count}', `${Math.max(1, this._p.pageCount())}`));
  protected readonly _summary = computed(() => {
    const total = this._p.total();
    if (!this.showSummary() || total === undefined) return '';
    const f = new Intl.NumberFormat();
    return this.summaryLabel().replace('{first}', f.format(this._p.firstItem())).replace('{last}', f.format(this._p.lastItem())).replace('{total}', f.format(total));
  });
}
