// Brain (headless) Pagination: page state and the list of items to render. No styles.
// The helm layer renders a <nav> landmark with buttons; aria-current="page" marks the current page.
//   paginationRange({ page: 7, pageCount: 20, siblings: 1, boundaries: 1 })
//   → [1, 'ellipsis', 6, 7, 8, 'ellipsis', 20]
// The list always has the same length for a given pageCount (when it is long enough), so the
// buttons don't jump around as the page changes.
import { Directive, computed, input, model, numberAttribute } from '@angular/core';

export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end';

const range = (from: number, to: number) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

/** Page numbers (1-based) and ellipses to show. */
export function paginationRange(o: { page: number; pageCount: number; siblings?: number; boundaries?: number }): PaginationItem[] {
  const { pageCount, siblings = 1, boundaries = 1 } = o;
  if (pageCount < 1) return [];
  const page = Math.min(Math.max(1, o.page), pageCount);
  // first and last boundaries, the current page with its siblings, and two ellipses
  const slots = boundaries * 2 + siblings * 2 + 3;
  if (pageCount <= slots) return range(1, pageCount);
  const start = range(1, boundaries);
  const end = range(pageCount - boundaries + 1, pageCount);
  const lo = Math.max(Math.min(page - siblings, pageCount - boundaries - siblings * 2 - 1), boundaries + 2);
  const hi = Math.min(Math.max(page + siblings, boundaries + siblings * 2 + 2), pageCount - boundaries - 1);
  return [
    ...start,
    ...(lo > boundaries + 2 ? ['ellipsis-start' as const] : lo === boundaries + 2 ? [boundaries + 1] : []),
    ...range(lo, hi),
    ...(hi < pageCount - boundaries - 1 ? ['ellipsis-end' as const] : hi === pageCount - boundaries - 1 ? [pageCount - boundaries] : []),
    ...end,
  ];
}

@Directive({ selector: '[brnPagination]', exportAs: 'brnPagination' })
export class BrnPagination {
  /** Current page, 1-based. Two-way: [(page)]. */
  readonly page = model(1);
  /** Number of items per page. Two-way: [(pageSize)]. Used with total. */
  readonly pageSize = model(10);
  /** Total number of items. Gives pageCount when pageCount isn't set. */
  readonly total = input<number | undefined, unknown>(undefined, { transform: (v: unknown) => (v == null || v === '' ? undefined : numberAttribute(v)) });
  /** Number of pages. Overrides total / pageSize. */
  readonly pageCountInput = input<number | undefined, unknown>(undefined, { alias: 'pageCount', transform: (v: unknown) => (v == null || v === '' ? undefined : numberAttribute(v)) });
  /** Pages shown on each side of the current page. */
  readonly siblings = input(1, { transform: numberAttribute });
  /** Pages always shown at the start and the end. */
  readonly boundaries = input(1, { transform: numberAttribute });

  readonly pageCount = computed(() => {
    const explicit = this.pageCountInput();
    if (explicit !== undefined) return Math.max(0, Math.floor(explicit));
    const total = this.total() ?? 0;
    return Math.max(0, Math.ceil(total / Math.max(1, this.pageSize())));
  });
  /** The page, clamped to 1…pageCount. */
  readonly current = computed(() => Math.min(Math.max(1, this.page()), Math.max(1, this.pageCount())));
  readonly items = computed(() => paginationRange({ page: this.current(), pageCount: this.pageCount(), siblings: this.siblings(), boundaries: this.boundaries() }));
  readonly hasPrevious = computed(() => this.current() > 1);
  readonly hasNext = computed(() => this.current() < this.pageCount());
  /** First and last item numbers on the current page (1-based), for "21–40 of 312". */
  readonly firstItem = computed(() => ((this.total() ?? 0) === 0 ? 0 : (this.current() - 1) * this.pageSize() + 1));
  readonly lastItem = computed(() => Math.min(this.current() * this.pageSize(), this.total() ?? 0));

  goTo(p: number) {
    const next = Math.min(Math.max(1, p), Math.max(1, this.pageCount()));
    if (next !== this.page()) this.page.set(next);
  }
  previous() { this.goTo(this.current() - 1); }
  next() { this.goTo(this.current() + 1); }
  /** Change the page size and keep the first visible item on screen. */
  setPageSize(size: number) {
    const first = (this.current() - 1) * this.pageSize();
    this.pageSize.set(size);
    this.page.set(Math.floor(first / Math.max(1, size)) + 1);
  }
}
