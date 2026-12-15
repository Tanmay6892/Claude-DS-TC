// Brain (headless) table sorting. No styles, no data handling of its own: it keeps which column is
// sorted and in which direction, and gives sortable headers aria-sort. You sort the rows (sortRows
// helps), so it works the same for client data and for server-side sorting.
import { Directive, model } from '@angular/core';

export type SortDirection = 'ascending' | 'descending';
export interface TableSort { key: string; direction: SortDirection; }

@Directive({ selector: 'table[brnTableSort]', exportAs: 'brnTableSort' })
export class BrnTableSort {
  /** Current sort, or null. Two-way: [(sort)]. */
  readonly sort = model<TableSort | null>(null);
  directionFor(key: string): SortDirection | null {
    const s = this.sort();
    return s && s.key === key ? s.direction : null;
  }
  /** ascending → descending → unsorted, starting fresh when another column is chosen. */
  toggle(key: string) {
    const d = this.directionFor(key);
    this.sort.set(d === null ? { key, direction: 'ascending' } : d === 'ascending' ? { key, direction: 'descending' } : null);
  }
}

/** Sorts a copy of rows by the current sort. Strings compare with Intl.Collator (numeric aware). */
export function sortRows<T>(rows: readonly T[], sort: TableSort | null, accessor: (row: T, key: string) => unknown = (r, k) => (r as Record<string, unknown>)[k]): T[] {
  if (!sort) return [...rows];
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
  const dir = sort.direction === 'ascending' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = accessor(a, sort.key), y = accessor(b, sort.key);
    if (x == null && y == null) return 0;
    if (x == null) return 1;
    if (y == null) return -1;
    const c = typeof x === 'number' && typeof y === 'number' ? x - y : x instanceof Date && y instanceof Date ? x.getTime() - y.getTime() : collator.compare(String(x), String(y));
    return c * dir;
  });
}
