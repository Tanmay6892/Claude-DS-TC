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
