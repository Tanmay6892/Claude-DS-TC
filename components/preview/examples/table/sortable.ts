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
